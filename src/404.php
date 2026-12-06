<?php
declare(strict_types=1);
require __DIR__ . '/includes/content.php';
http_response_code(404);
render_header('not_found');
?>
<main id="main" class="page-width auth-page"><h1><?= escape($text['not_found']) ?></h1><a class="text-link" href="/index.php?lang=<?= escape($language) ?>#intro"><?= escape($text['return_sections']) ?></a></main>
<?php render_footer();
