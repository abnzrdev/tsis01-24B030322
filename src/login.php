<?php
declare(strict_types=1);
require __DIR__ . '/includes/content.php';
require __DIR__ . '/includes/auth.php';
$config = auth_config();
if (!$config || !auth_start($config)) auth_message('auth_unavailable', 503);
$error = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_valid()) {
        $error = 'csrf_error';
        http_response_code(403);
    } else {
        $username = $_POST['username'] ?? null;
        $password = $_POST['password'] ?? null;
        if (!is_string($username) || !preg_match('/^[\pL\pN._@-]{1,128}$/u', $username) || !is_string($password) || strlen($password) < 1 || strlen($password) > 72 || str_contains($password, "\0")) {
            $error = 'required_error';
            http_response_code(400);
        } else {
            $allowed = rate_limit($config);
            if ($allowed === null) auth_message('auth_unavailable', 503);
            if (!$allowed) {
                $error = 'auth_error';
                header('Retry-After: 900');
                http_response_code(429);
            } else {
                $verified = password_verify($password, $config['password_hash']);
                if ($verified && hash_equals($config['username'], $username)) {
                    if (!rate_limit($config, true) || !session_regenerate_id(true)) auth_message('auth_unavailable', 503);
                    $_SESSION = ['authenticated' => true, 'authenticated_at' => time(), 'last_seen' => time(), 'csrf' => bin2hex(random_bytes(32))];
                    session_write_close();
                    header('Location: /reviewer.php?lang=' . $language, true, 303);
                    exit;
                }
                $error = 'auth_error';
                http_response_code(401);
            }
        }
    }
} elseif ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET, POST');
    auth_message('method_error', 405);
}
render_header('login_title');
?>
<main id="main" class="page-width auth-page"><p class="eyebrow"><?= escape($text['access_notice']) ?></p><h1><?= escape($text['login_heading']) ?></h1><p><?= escape($text['login_intro']) ?></p>
<form class="auth-form" action="/login.php?lang=<?= escape($language) ?>" method="post" novalidate>
    <input type="hidden" name="csrf" value="<?= escape($_SESSION['csrf']) ?>">
    <?php if ($error): ?><p id="form-message" class="form-message" role="alert"><?= escape($text[$error]) ?></p><?php endif; ?>
    <div class="form-field"><label for="username"><?= escape($text['username']) ?></label><input id="username" name="username" autocomplete="username" maxlength="128" required <?= $error ? 'aria-describedby="form-message" aria-invalid="true"' : '' ?>></div>
    <div class="form-field"><label for="password"><?= escape($text['password']) ?></label><input id="password" name="password" type="password" autocomplete="current-password" maxlength="72" required <?= $error ? 'aria-describedby="form-message" aria-invalid="true"' : '' ?>></div>
    <button class="button" type="submit"><?= escape($text['login_button']) ?> <span aria-hidden="true">→</span></button>
</form><a class="text-link" href="/index.php?lang=<?= escape($language) ?>#intro"><?= escape($text['return_sections']) ?></a></main>
<?php render_footer();
