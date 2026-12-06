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
    for (const [key, value] of Object.entries(current)) {
      assert.equal(typeof value, typeof source[key]);
      if (Array.isArray(value)) assert.equal(value.length, source[key].length);
      for (const item of Array.isArray(value) ? value : [value]) {
        assert.ok(typeof item === 'string' && item.trim());
        assert.doesNotMatch(item, /TODO|placeholder|undefined/);
        if (language === 'am') assert.match(item, /[\u1200-\u137f]/u);
      }
    }
  }
});

test('project and contact facts are independently editable data with HTTPS destinations', () => {
  const profile = JSON.parse(readFileSync('src/content/profile.json', 'utf8'));
  assert.ok(profile.handle.trim());
  assert.equal(profile.projects.length, 2);
  for (const item of [...profile.projects, ...profile.contacts]) {
    assert.ok(item.label.trim());
    assert.equal(new URL(item.url).protocol, 'https:');
  }
});
