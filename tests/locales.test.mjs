import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('four production dictionaries have identical complete nonempty typed keys', () => {
  const source = JSON.parse(readFileSync('src/content/en.json', 'utf8'));
  for (const language of ['en', 'kk', 'ru', 'am']) {
    const current = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    assert.deepEqual(Object.keys(current).sort(), Object.keys(source).sort());
    function validate(value, expected) {
      assert.equal(typeof value, typeof expected);
      if (Array.isArray(expected)) {
        assert.ok(Array.isArray(value));
        assert.equal(value.length, expected.length);
        assert.ok(value.length > 0);
        value.forEach((entry, index) => validate(entry, expected[index]));
      } else if (expected !== null && typeof expected === 'object') {
        assert.ok(value !== null && !Array.isArray(value));
        assert.deepEqual(
          Object.keys(value).sort(),
          Object.keys(expected).sort(),
        );
        for (const key of Object.keys(expected))
          validate(value[key], expected[key]);
      } else {
        assert.ok(typeof value === 'string' && value.trim());
        assert.doesNotMatch(value, /TODO|placeholder|undefined/);
        assert.doesNotMatch(value, /\?{2,}/u);
        if (language === 'am') assert.match(value, /[\u1200-\u137f]/u);
      }
    }
    validate(current, source);
    assert.equal(current.course_details.length, current.subject_items.length);
    for (const course of current.course_details) {
      assert.deepEqual(Object.keys(course).sort(), [
        'concepts',
        'relevance',
        'summary',
      ]);
      assert.equal(course.concepts.length, 3);
    }
  }
});

test('project and contact facts are independently editable data with HTTPS destinations', () => {
  const profile = JSON.parse(readFileSync('src/content/profile.json', 'utf8'));
  assert.ok(profile.handle.trim());
  assert.equal(profile.projects.length, 6);
  assert.equal(new Set(profile.projects.map((project) => project.id)).size, 6);
  for (const language of ['en', 'kk', 'ru', 'am']) {
    const text = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    for (const project of profile.projects) {
      for (const key of [
        'description',
        'context',
        ...(project.image ? ['alt'] : []),
      ]) {
        assert.ok(text[project.id + '_' + key]?.trim());
      }
      if (project.image) {
        assert.ok(
          Number.isInteger(project.image.width) && project.image.width > 0,
        );
        assert.ok(
          Number.isInteger(project.image.height) && project.image.height > 0,
        );
        assert.match(project.image.file, /^[a-z0-9-]+\.(png|webp)$/);
        assert.ok(
          readFileSync('src/assets/images/' + project.image.file).length > 0,
        );
      }
    }
  }
  for (const item of [...profile.projects, ...profile.contacts]) {
    assert.ok(item.label.trim());
    assert.equal(new URL(item.url).protocol, 'https:');
    if (item.website) assert.equal(new URL(item.website).protocol, 'https:');
  }
});
