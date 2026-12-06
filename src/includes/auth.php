<?php
declare(strict_types=1);

header('Cache-Control: no-store, max-age=0');
header('Pragma: no-cache');

function within_directory(string $path, string $directory): bool
{
    $prefix = rtrim($directory, '/\\') . DIRECTORY_SEPARATOR;
    return str_starts_with($path . DIRECTORY_SEPARATOR, $prefix);
}

function auth_config(): ?array
{
    $directory = getenv('PORTFOLIO_PRIVATE_DIR');
    $local = __DIR__ . '/../config.local.php';
    if (!$directory && is_file($local)) $directory = require $local;
    if (!is_string($directory) || !$directory || !($directory = realpath($directory))) return null;
    try {
        $path = realpath($directory . '/config.json');
        if (!$path || !within_directory($path, $directory)) return null;
        $config = json_decode(@file_get_contents($path), true, 32, JSON_THROW_ON_ERROR);
        if (!is_array($config) || !is_string($config['username'] ?? null) || !preg_match('/^[\pL\pN._@-]{1,128}$/u', $config['username'])) return null;
        if (!is_string($config['password_hash'] ?? null) || password_get_info($config['password_hash'])['algoName'] === 'unknown') return null;
        if (!is_string($config['throttle_secret'] ?? null) || strlen($config['throttle_secret']) < 64) return null;
        $root = realpath(__DIR__ . '/..');
        if (within_directory($directory, $root) && ($config['http_denial_verified'] ?? false) !== true) return null;
        foreach (['sessions', 'state'] as $name) {
            $path = realpath($directory . '/' . $name);
            if (!$path || !is_dir($path) || !within_directory($path, $directory) || !is_writable($path)) return null;
        }
        $cases = realpath($directory . '/case-studies.json');
        if (!$cases || !within_directory($cases, $directory) || !is_file($cases)) return null;
        $config['directory'] = $directory;
        return $config;
    } catch (Throwable) {
        return null;
    }
}

function auth_start(array $config): bool
{
    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    $development = getenv('PORTFOLIO_ENV') === 'development' && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
    if (!$https && !$development) return false;
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.use_trans_sid', '0');
    session_name('portfolio_session');
    session_save_path($config['directory'] . '/sessions');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => !$development || $https, 'httponly' => true, 'samesite' => 'Lax']);
    if (!@session_start()) return false;
    if (!is_string($_SESSION['csrf'] ?? null)) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return true;
}

function csrf_valid(): bool
{
    $token = $_POST['csrf'] ?? null;
    return is_string($token) && strlen($token) === 64 && isset($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], $token);
}

function end_session(): void
{
    $_SESSION = [];
    $params = session_get_cookie_params();
    setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => $params['path'], 'secure' => $params['secure'], 'httponly' => true, 'samesite' => 'Lax']);
    session_destroy();
}

function require_authorization(): void
{
    global $language;
    $now = time();
    $authorized = ($_SESSION['authenticated'] ?? false) === true
        && is_int($_SESSION['authenticated_at'] ?? null) && is_int($_SESSION['last_seen'] ?? null)
        && $now >= $_SESSION['authenticated_at'] && $now >= $_SESSION['last_seen']
        && $now - $_SESSION['authenticated_at'] <= 3600 && $now - $_SESSION['last_seen'] <= 900;
    if (!$authorized) {
        end_session();
        header('Location: /login.php?lang=' . $language, true, 303);
        exit;
    }
    $_SESSION['last_seen'] = $now;
}

function rate_limit(array $config, bool $reset = false): ?bool
{
    $path = $config['directory'] . '/state/login.json';
    if (file_exists($path) && (!is_file($path) || !within_directory(realpath($path), $config['directory']))) return null;
    $file = @fopen($path, 'c+');
    if (!$file) return null;
    try {
        if (!flock($file, LOCK_EX)) return null;
        $source = stream_get_contents($file, 1048577);
        if (strlen($source) > 1048576) return null;
        $state = $source === '' ? [] : json_decode($source, true, 32, JSON_THROW_ON_ERROR);
        if (!is_array($state)) return null;
        $now = time();
        foreach ($state as $key => $bucket) {
            if (!is_array($bucket) || !is_int($bucket['started'] ?? null) || !is_int($bucket['attempts'] ?? null) || $bucket['started'] > $now) return null;
            if ($now - $bucket['started'] >= 900) unset($state[$key]);
        }
        $keys = ['account', 'peer:' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $config['throttle_secret'])];
        if (!$reset) foreach ($keys as $key) if (($state[$key]['attempts'] ?? 0) >= 5) return false;
        foreach ($keys as $key) {
            if ($reset) unset($state[$key]);
            else $state[$key] = ['started' => $state[$key]['started'] ?? $now, 'attempts' => ($state[$key]['attempts'] ?? 0) + 1];
        }
        $encoded = json_encode($state, JSON_THROW_ON_ERROR);
        rewind($file);
        if (!ftruncate($file, 0) || fwrite($file, $encoded) !== strlen($encoded) || !fflush($file)) return null;
        return true;
    } catch (Throwable) {
        return null;
    } finally {
        flock($file, LOCK_UN);
        fclose($file);
    }
}

function auth_message(string $key, int $status): never
{
    global $text, $language;
    http_response_code($status);
    render_header('login_title');
    ?>
<main id="main" class="page-width auth-page"><p class="eyebrow"><?= escape($text['access_notice']) ?></p><h1><?= escape($text['login_heading']) ?></h1><p class="form-message" role="alert"><?= escape($text[$key]) ?></p><a class="text-link" href="/index.php?lang=<?= escape($language) ?>#intro"><?= escape($text['return_sections']) ?></a></main>
<?php
    render_footer();
    exit;
}
