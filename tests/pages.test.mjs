import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = join(root, 'scripts', 'check.mjs');

function run(args) {
  return spawnSync(process.execPath, [check, ...args], { cwd: root, encoding: 'utf8' });
}

function page(lines) {
  const file = join(mkdtempSync(join(tmpdir(), 'nabu-page-')), 'page.md');
  writeFileSync(file, lines.join('\n') + '\n');
  return file;
}

const labeled = [
  '---',
  'kind: reference',
  'target: Example',
  'status: draft',
  'sources:',
  '  - id: src-1',
  '    kind: code',
  '    ref: "example @ abcdef0"',
  'last_verified: 2026-01-01',
  'sensitivity: normal',
  '---',
  '',
  '# Example',
  '',
  '## Purpose',
  '',
  'The service writes invoices to the ledger. `[extracted]`',
  '',
  '## Unknowns',
  '',
  '- None that block a box or an arrow.',
];

test('fails a page whose required claim has no evidence label', () => {
  const result = run(['tests/fixtures/unlabeled-claim.md']);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.match(output, /page\.unlabeled-claim/);
  assert.doesNotMatch(output, /writes invoices/);
});

test('fails a page with no Unknowns section', () => {
  const result = run(['tests/fixtures/missing-unknowns.md']);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.match(output, /page\.missing-unknowns/);
});

test('fails an Interactions relation outside the closed list', () => {
  const result = run(['tests/fixtures/bad-relation.md']);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.match(output, /page\.bad-relation/);
  assert.doesNotMatch(output, /invokes/);
});

test('fails a last_verified value that is not a date', () => {
  const result = run(['tests/fixtures/bad-date.md']);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.match(output, /page\.bad-date/);
});

test('fails a page over 150 lines and accepts the 150-line twin', () => {
  const filler = 'Filler line with no required heading.';
  const body = [...labeled];
  while (body.length < 150) body.push(filler);
  const ok = run([page(body.slice(0, 150))]);
  assert.equal(ok.status, 0, ok.stdout + ok.stderr);

  const over = run([page([...body.slice(0, 150), filler])]);
  const output = over.stdout + over.stderr;
  assert.equal(over.status, 1, output);
  assert.match(output, /page\.line-cap/);
});
