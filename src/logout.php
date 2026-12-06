<?php
declare(strict_types=1);
require __DIR__ . '/includes/content.php';
require __DIR__ . '/includes/auth.php';
$config = auth_config();
if (!$config || !auth_start($config)) auth_message('auth_unavailable', 503);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    auth_message('method_error', 405);
}
if (!csrf_valid()) auth_message('csrf_error', 403);
end_session();
header('Location: /index.php?lang=' . $language, true, 303);
exit;
