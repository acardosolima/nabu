#!/usr/bin/env node
// nabu checks: markdownlint + offline relative-link check + mermaid syntax.
// Usage: node <nabu>/scripts/check.mjs [files...]   (default: every .md under the current folder)
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findBrokenLinks } from './lib/links.mjs';
import { findMermaidErrors } from './lib/mermaid.mjs';
import { findPageErrors } from './lib/pages.mjs';

const nabuRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', '.git', '_nabu']);

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name) || relative(process.cwd(), path) === join('tests', 'fixtures')) {
        return [];
      }
      return markdownFiles(path);
    }
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

const args = process.argv.slice(2);
const files = (args.length > 0 ? args : markdownFiles(process.cwd())).map((f) => resolve(f));
let failed = false;

const lint = spawnSync(
  process.execPath,
  [
    join(nabuRoot, 'node_modules', 'markdownlint-cli2', 'markdownlint-cli2-bin.mjs'),
    '--config', join(nabuRoot, '.markdownlint-cli2.jsonc'),
    '--no-globs',
    ...files,
  ],
  { stdio: 'inherit' },
);
if (lint.status !== 0) failed = true;

for (const { file, line, target } of findBrokenLinks(files)) {
  console.log(`${relative(process.cwd(), file)}:${line} broken link: ${target}`);
  failed = true;
}

for (const { file, line, ruleId } of findPageErrors(files)) {
  console.log(`${relative(process.cwd(), file)}:${line} ${ruleId}`);
  failed = true;
}

for (const { file, line, message } of await findMermaidErrors(files)) {
  console.log(`${relative(process.cwd(), file)}:${line} mermaid: ${message}`);
  failed = true;
}

console.log(failed ? 'check: FAILED' : `check: OK (${files.length} files)`);
process.exit(failed ? 1 : 0);
