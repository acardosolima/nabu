import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = join(root, 'scripts', 'check.mjs');

function run(args) {
  return spawnSync(process.execPath, [check, ...args], { cwd: root, encoding: 'utf8' });
}

test('passes on the templates', () => {
  const result = run(['templates/reference.md', 'templates/explanation.md',
    'templates/adr.md', 'templates/system.md', 'templates/glossary.md', 'templates/map.md']);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test('fails on a broken page and reports lint, link and mermaid problems', () => {
  const result = run(['tests/fixtures/broken.md']);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.match(output, /MD\d{3}/);
  assert.match(output, /broken link: missing\.md/);
  assert.match(output, /mermaid: Parse error/);
});
