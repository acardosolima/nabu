import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { findMermaidErrors } from '../scripts/lib/mermaid.mjs';

function page(content) {
  const file = join(mkdtempSync(join(tmpdir(), 'nabu-mermaid-')), 'page.md');
  writeFileSync(file, content);
  return file;
}

test('accepts a valid mermaid block', async () => {
  const file = page('```mermaid\nflowchart LR\n  A[From] -->|calls| B[To]\n```\n');
  assert.deepEqual(await findMermaidErrors([file]), []);
});

test('reports an invalid mermaid block with the line where the block starts', async () => {
  const file = page('# T\n\n```mermaid\nflowchart LR\n  A[From -->|calls B\n```\n');
  const errors = await findMermaidErrors([file]);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].file, file);
  assert.equal(errors[0].line, 3);
  assert.match(errors[0].message, /Parse error/);
});

test('ignores non-mermaid code blocks', async () => {
  const file = page('```text\nnot [ a diagram\n```\n');
  assert.deepEqual(await findMermaidErrors([file]), []);
});
