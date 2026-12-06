<?php
declare(strict_types=1);
require __DIR__ . '/includes/content.php';
require __DIR__ . '/includes/auth.php';
$config = auth_config();
if (!$config || !auth_start($config)) auth_message('auth_unavailable', 503);
require_authorization();
$csrf = $_SESSION['csrf'];
session_write_close();
try {
    $cases = json_decode(@file_get_contents($config['directory'] . '/case-studies.json'), true, 32, JSON_THROW_ON_ERROR);
    $cases = $cases[$language] ?? null;
    if (!is_array($cases) || !$cases) throw new RuntimeException('Invalid case-study data');
    foreach ($cases as $case) if (!is_array($case) || !is_string($case['title'] ?? null) || !is_string($case['body'] ?? null)) throw new RuntimeException('Invalid case-study fields');
} catch (Throwable) {
    auth_message('auth_unavailable', 503);
}
render_header('reviewer_title');
?>
<main id="main" class="page-width auth-page"><p class="eyebrow"><?= escape($text['access_notice']) ?></p><h1><?= escape($text['reviewer_heading']) ?></h1><p><?= escape($text['reviewer_intro']) ?></p>
<?php foreach ($cases as $case): ?><article class="case-study"><h2><?= escape($case['title']) ?></h2><p><?= escape($case['body']) ?></p></article><?php endforeach; ?>
<form action="/logout.php?lang=<?= escape($language) ?>" method="post"><input type="hidden" name="csrf" value="<?= escape($csrf) ?>"><button class="button" type="submit"><?= escape($text['logout_button']) ?></button></form><a class="text-link" href="/index.php?lang=<?= escape($language) ?>#intro"><?= escape($text['return_sections']) ?></a></main>
<?php render_footer();
