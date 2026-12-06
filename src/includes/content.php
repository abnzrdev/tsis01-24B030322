<?php
declare(strict_types=1);
ini_set('display_errors', '0');
ob_start();

const LANGUAGES = ['kk' => 'ҚАЗ', 'ru' => 'РУС', 'en' => 'ENG', 'am' => 'አማርኛ'];

function escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function locale(): string
{
    $candidate = $_GET['lang'] ?? $_COOKIE['portfolio_lang'] ?? 'en';
    return is_string($candidate) && array_key_exists($candidate, LANGUAGES) ? $candidate : 'en';
}

function https_url(string $value): string
{
    return filter_var($value, FILTER_VALIDATE_URL) && str_starts_with($value, 'https://') ? $value : '/';
}

$language = locale();
$text = json_decode(file_get_contents(__DIR__ . '/../content/' . $language . '.json'), true, 512, JSON_THROW_ON_ERROR);
$profile = json_decode(file_get_contents(__DIR__ . '/../content/profile.json'), true, 32, JSON_THROW_ON_ERROR);
header('Content-Type: text/html; charset=utf-8');
header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-Frame-Options: DENY');
if (isset($_GET['lang'])) {
    setcookie('portfolio_lang', $language, ['expires' => time() + 60 * 60 * 24 * 180, 'path' => '/', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off', 'httponly' => true, 'samesite' => 'Lax']);
}

function render_header(string $titleKey = 'title'): void
{
    global $language, $text, $profile;
    $page = basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
    if (!in_array($page, ['index.php', 'login.php', 'reviewer.php', '404.php'], true)) $page = 'index.php';
    ?>
<!doctype html>
<html lang="<?= escape($language) ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="<?= escape($text['description']) ?>">
    <title><?= escape($text[$titleKey]) ?></title>
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/assets/css/main.css">
    <script type="module" src="/assets/js/main.js"></script>
</head>
<body>
<a class="skip-link" href="#main"><?= escape($text['skip']) ?></a>
<header class="site-header page-width">
    <a class="wordmark" href="/index.php?lang=<?= escape($language) ?>" aria-label="<?= escape($profile['handle']) ?>"><span class="monogram" aria-hidden="true"><?= escape($profile['monogram']) ?></span> <?= escape($profile['handle']) ?></a>
    <nav class="main-nav" aria-label="<?= escape($text['navigation']) ?>">
        <a href="/index.php?lang=<?= escape($language) ?>#projects"><?= escape($text['projects_heading']) ?></a>
        <a href="/index.php?lang=<?= escape($language) ?>#education"><?= escape($text['education_heading']) ?></a>
        <a href="/index.php?lang=<?= escape($language) ?>#contact"><?= escape($text['contact_heading']) ?></a>
    </nav>
    <div class="preferences">
        <nav class="languages" aria-label="<?= escape($text['language']) ?>">
            <?php foreach (LANGUAGES as $code => $label): ?>
            <a href="/<?= escape($page) ?>?lang=<?= escape($code) ?>" data-testid="lang-<?= escape($code) ?>" lang="<?= escape($code) ?>" hreflang="<?= escape($code) ?>" <?= $code === $language ? 'aria-current="true"' : '' ?>><?= escape($label) ?></a>
            <?php endforeach; ?>
        </nav>
        <button class="theme-toggle" type="button" hidden data-theme-toggle data-light-label="<?= escape($text['light_theme']) ?>" data-dark-label="<?= escape($text['dark_theme']) ?>" aria-label="<?= escape($text['dark_theme']) ?>"><span aria-hidden="true">◐</span></button>
    </div>
</header>
<?php
}

function render_footer(): void
{
    global $text, $language, $profile;
    ?>
<footer class="site-footer page-width"><a href="/index.php?lang=<?= escape($language) ?>#intro"><?= escape($profile['handle']) ?> <span aria-hidden="true">↑</span></a><p><?= escape($text['footer']) ?></p></footer>
</body>
</html>
<?php
    // Send one complete response; Windows CLI-server lost small streamed fragments.
    $body = ob_get_clean();
    if (PHP_SAPI === 'cli-server') header('Content-Length: ' . strlen($body));
    echo $body;
}
