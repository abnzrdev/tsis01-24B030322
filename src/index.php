<?php
declare(strict_types=1);
require __DIR__ . '/includes/content.php';
render_header();
?>
<main id="main" class="page-width">
    <section id="intro" data-section="intro" class="hero" aria-labelledby="identity">
        <div class="hero-copy"><div class="hero-top">
    <p class="eyebrow"><?= escape($text['intro_heading']) ?></p>
    <button type="button" class="skip-intro" data-skip-intro hidden><?= escape($text['skip_intro']) ?></button>
  </div><h1 id="identity" tabindex="-1"><?= escape($text['name']) ?><span class="accent-dot" aria-hidden="true">.</span></h1><p class="hero-statement"><?= escape($text['hero_line']) ?></p><p class="intro-copy">
    <span class="intro-static"><?= escape($text['intro']) ?></span>
    <span class="intro-visual" data-typewriter data-state="complete" aria-hidden="true"><?= escape($text['intro']) ?></span>
  </p><div class="hero-actions"><a class="button" href="#projects"><?= escape($text['view_projects']) ?> <span aria-hidden="true">↗</span></a><a class="text-link" href="/login.php?lang=<?= escape($language) ?>"><?= escape($text['reviewer_link']) ?> <span aria-hidden="true">→</span></a></div></div>
        <aside class="focus-note"><img class="hero-portrait" src="/assets/images/portrait.png" alt="<?= escape($text['name']) ?>" width="460" height="460"><p class="eyebrow"><?= escape($text['focus_label']) ?></p><p><?= escape($text['focus']) ?></p><span class="note-rule" aria-hidden="true"></span></aside>
    </section>
    <nav class="section-index" aria-label="<?= escape($text['sections_navigation']) ?>"><?php foreach (['intro' => 'intro_nav', 'education' => 'education_heading', 'subjects' => 'subjects_heading', 'activities' => 'activities_heading', 'projects' => 'projects_heading', 'plans' => 'plans_heading', 'contact' => 'contact_heading', 'privacy' => 'privacy_heading'] as $id => $label): ?><a href="#<?= escape($id) ?>"><?= escape($text[$label]) ?></a><?php endforeach; ?></nav>
    <section id="projects" data-section="projects" class="section projects" aria-labelledby="projects-title"><div class="section-heading"><span class="section-number" aria-hidden="true">01</span><h2 id="projects-title"><?= escape($text['projects_heading']) ?></h2></div>
        <?php foreach ($profile['projects'] as $project): $key = $project['id']; $url = https_url($project['url']); ?>
        <article class="project-row"><h3><a href="<?= escape($url) ?>"><?= escape($project['label']) ?><span aria-hidden="true"> ↗</span></a></h3><div><p><?= escape($text[$key . '_description']) ?></p><p class="project-context"><?= escape($text[$key . '_context']) ?></p><?php if (isset($project['image'])): $image = $project['image']; ?><img class="project-image" src="/assets/images/<?= escape($image['file']) ?>" alt="<?= escape($text[$key . '_alt']) ?>" width="<?= (int) $image['width'] ?>" height="<?= (int) $image['height'] ?>"><?php endif; ?></div><div class="project-links"><a class="project-source" href="<?= escape($url) ?>"><?= escape($text[$key === 'smartmotion' ? 'project_award' : (in_array($key, ['barii', 'limmud', 'zealrn', 'patch75'], true) ? 'project_code' : 'project_source')]) ?> <span aria-hidden="true">↗</span></a><?php if (isset($project['website'])): ?><a class="project-source" href="<?= escape(https_url($project['website'])) ?>"><?= escape($text['project_website']) ?> <span aria-hidden="true">↗</span></a><?php endif; ?></div></article>
        <?php endforeach; ?>
    </section>
    <div class="study-grid">
        <section id="education" data-section="education" class="section" aria-labelledby="education-title"><div class="section-heading"><span class="section-number" aria-hidden="true">02</span><h2 id="education-title"><?= escape($text['education_heading']) ?></h2></div><p><?= escape($text['education']) ?></p></section>
        <section id="subjects" data-section="subjects" class="section" aria-labelledby="subjects-title"><div class="section-heading"><span class="section-number" aria-hidden="true">03</span><h2 id="subjects-title"><?= escape($text['subjects_heading']) ?></h2></div><ul class="subject-list">
    <?php foreach ($text['subject_items'] as $index => $subject): $course = $text['course_details'][$index]; ?>
    <li><details class="course">
        <summary><?= escape($subject) ?></summary>
        <div class="course-details">
            <p><?= escape($course['summary']) ?></p>
            <p class="course-label"><?= escape($text['course_concepts']) ?></p>
            <ul><?php foreach ($course['concepts'] as $concept): ?><li><?= escape($concept) ?></li><?php endforeach; ?></ul>
            <p class="course-label"><?= escape($text['course_relevance']) ?></p>
            <p><?= escape($course['relevance']) ?></p>
        </div>
    </details></li>
    <?php endforeach; ?>
</ul>
<dialog class="course-dialog" id="course-dialog" aria-labelledby="course-dialog-title">
    <div class="course-dialog-header">
        <h2 id="course-dialog-title"></h2>
        <button class="button" type="button" data-close-course autofocus><?= escape($text['course_close']) ?></button>
    </div>
    <div class="course-dialog-content" tabindex="0" role="region" aria-labelledby="course-dialog-title"></div>
</dialog></section>
    </div>
    <div class="study-grid">
        <section id="activities" data-section="activities" class="section" aria-labelledby="activities-title"><div class="section-heading"><span class="section-number" aria-hidden="true">04</span><h2 id="activities-title"><?= escape($text['activities_heading']) ?></h2></div><p><?= escape($text['activities']) ?></p></section>
        <section id="plans" data-section="plans" class="section" aria-labelledby="plans-title"><div class="section-heading"><span class="section-number" aria-hidden="true">05</span><h2 id="plans-title"><?= escape($text['plans_heading']) ?></h2></div><p class="plans-copy"><?= escape($text['plans']) ?></p></section>
    </div>
    <section id="contact" data-section="contact" class="section contact-section" aria-labelledby="contact-title"><div><p class="eyebrow"><?= escape($text['contact']) ?></p><h2 id="contact-title"><?= escape($text['contact_heading']) ?><span class="accent-dot" aria-hidden="true">.</span></h2></div><div class="contact-links"><?php foreach ($profile['contacts'] as $contact): ?><a href="<?= escape(https_url($contact['url'])) ?>"><?= escape($contact['label']) ?> <span aria-hidden="true">↗</span></a><?php endforeach; ?></div></section>
    <section id="privacy" data-section="privacy" class="section privacy-section" aria-labelledby="privacy-title"><h2 id="privacy-title"><?= escape($text['privacy_heading']) ?></h2><p><?= escape($text['privacy']) ?></p></section>
</main>
<?php render_footer();
