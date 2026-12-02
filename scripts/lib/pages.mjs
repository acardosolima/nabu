// Page rules for instance pages. Method files, templates and platform files are exempt.
import { readFileSync } from 'node:fs';
import { basename, sep } from 'node:path';

const KINDS = new Set(['reference', 'explanation', 'decision', 'map']);
const RELATIONS = new Set([
  'calls', 'reads', 'writes', 'triggers', 'watches', 'uses', 'produces', 'contains',
]);
const LABELS = /\[(extracted|inferred|unknown|confirmed)\]/;
const METHOD = new Set([
  'README.md', 'actions.md', 'review.md', 'CHANGELOG.md', 'spec.md', 'Plans.md',
]);
const EXEMPT_DIRS = new Set(['templates', 'platforms', '_nabu', 'node_modules', '.git']);
const CLAIM_HEADINGS = {
  reference: ['Purpose'],
  explanation: ['Purpose', 'What it does'],
  decision: ['Decision'],
  map: [],
};

function lineCount(text) {
  if (text.length === 0) return 0;
  const newlines = text.match(/\n/g)?.length ?? 0;
  return text.endsWith('\n') ? newlines : newlines + 1;
}

function exempt(file) {
  const parts = file.split(sep);
  if (parts.some((part) => EXEMPT_DIRS.has(part))) return true;
  return METHOD.has(basename(file)) && !parts.includes('pages');
}

function frontMatter(lines) {
  if (lines[0] !== '---') return null;
  const end = lines.indexOf('---', 1);
  if (end < 0) return null;
  const fields = { kind: '', lastVerified: '', kindLine: 1, dateLine: 1 };
  for (let i = 1; i < end; i += 1) {
    const match = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!match) continue;
    const value = match[2].trim().replace(/^["']|["']$/g, '');
    if (match[1] === 'kind') {
      fields.kind = value;
      fields.kindLine = i + 1;
    }
    if (match[1] === 'last_verified') {
      fields.lastVerified = value;
      fields.dateLine = i + 1;
    }
  }
  return fields;
}

function headingIndex(lines, title) {
  return lines.findIndex((line) => line.trim() === `## ${title}`);
}

function firstParagraph(lines, start) {
  let i = start + 1;
  while (i < lines.length && lines[i].trim() === '') i += 1;
  if (i >= lines.length || lines[i].startsWith('#')) return null;
  const line = i + 1;
  const text = [];
  while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('#')) {
    text.push(lines[i]);
    i += 1;
  }
  return { line, text: text.join(' ') };
}

function interactionRows(lines) {
  const rows = [];
  let inTable = false;
  lines.forEach((line, index) => {
    if (/^\|\s*From\s*\|/.test(line) && line.includes('Relation') && line.includes('Evidence')) {
      inTable = true;
      return;
    }
    if (!inTable) return;
    if (!line.startsWith('|')) {
      inTable = false;
      return;
    }
    if (/^\|\s*-+/.test(line)) return;
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 4) return;
    rows.push({ line: index + 1, relation: cells[1], evidence: cells[3] });
  });
  return rows;
}

export function findPageErrors(files) {
  const errors = [];
  for (const file of files) {
    if (exempt(file)) continue;
    const text = readFileSync(file, 'utf8');
    const lines = text.split(/\r?\n/);
    const fields = frontMatter(lines);
    if (!fields) continue;
    if (!KINDS.has(fields.kind)) {
      errors.push({ file, line: fields.kindLine, ruleId: 'page.bad-kind' });
      continue;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.lastVerified)) {
      errors.push({ file, line: fields.dateLine, ruleId: 'page.bad-date' });
    }
    if (lineCount(text) > 150) {
      errors.push({ file, line: 151, ruleId: 'page.line-cap' });
    }
    if (headingIndex(lines, 'Unknowns') < 0) {
      errors.push({ file, line: 1, ruleId: 'page.missing-unknowns' });
    }
    const headings = CLAIM_HEADINGS[fields.kind];
    const present = headings.filter((title) => headingIndex(lines, title) >= 0);
    if (headings.length > 0 && present.length === 0) {
      errors.push({ file, line: 1, ruleId: 'page.unlabeled-claim' });
    }
    for (const title of present) {
      const paragraph = firstParagraph(lines, headingIndex(lines, title));
      if (paragraph && !LABELS.test(paragraph.text)) {
        errors.push({ file, line: paragraph.line, ruleId: 'page.unlabeled-claim' });
      }
    }
    for (const row of interactionRows(lines)) {
      if (!RELATIONS.has(row.relation)) {
        errors.push({ file, line: row.line, ruleId: 'page.bad-relation' });
      }
      if (!LABELS.test(row.evidence)) {
        errors.push({ file, line: row.line, ruleId: 'page.unlabeled-claim' });
      }
    }
  }
  return errors;
}
