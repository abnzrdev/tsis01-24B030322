<?php
declare(strict_types=1);

// Match Apache's explicit files/404 behavior instead of PHP's index fallback.
$root = realpath(__DIR__ . '/../src');
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
if ($path === '/' || in_array($path, ['/index.php', '/login.php', '/reviewer.php', '/logout.php', '/404.php'], true)) return false;
$file = realpath($root . $path);
if (str_starts_with($path, '/assets/') && !preg_match('#(?:^|/)\.#', $path) && $file && is_file($file) && str_starts_with($file, $root . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR)) return false;
require $root . '/404.php';
