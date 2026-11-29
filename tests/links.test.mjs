import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { findBrokenLinks } from '../scripts/lib/links.mjs';

function workspace(files) {
  const root = mkdtempSync(join(tmpdir(), 'nabu-links-'));
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(join(root, name, '..'), { recursive: true });
    writeFileSync(join(root, name), content);
  }
  return root;
}

test('reports a relative link whose target file does not exist', () => {
  const root = workspace({ 'a.md': 'See [b](missing.md).\n' });
  assert.deepEqual(findBrokenLinks([join(root, 'a.md')]), [
    { file: join(root, 'a.md'), line: 1, target: 'missing.md' },
  ]);
});

test('accepts relative links to existing files, ignoring the anchor', () => {
  const root = workspace({ 'a.md': 'See [b](sub/b.md#part).\n', 'sub/b.md': '# B\n' });
  assert.deepEqual(findBrokenLinks([join(root, 'a.md')]), []);
});

test('ignores external links, mail links and same-page anchors', () => {
  const root = workspace({
    'a.md': '[x](https://example.com) [y](mailto:a@b.c) [z](#top) [w](http://x.y)\n',
  });
  assert.deepEqual(findBrokenLinks([join(root, 'a.md')]), []);
});

test('ignores links inside fenced code blocks', () => {
  const root = workspace({ 'a.md': '```markdown\n[x](missing.md)\n```\n' });
  assert.deepEqual(findBrokenLinks([join(root, 'a.md')]), []);
});

test('reports a malformed percent-encoded link instead of crashing', () => {
  const root = workspace({ 'a.md': 'See [b](bad%zz.md).\n' });
  assert.deepEqual(findBrokenLinks([join(root, 'a.md')]), [
    { file: join(root, 'a.md'), line: 1, target: 'bad%zz.md' },
  ]);
});
