// Offline syntax check of ```mermaid blocks, using mermaid's own parser on a jsdom window.
import { readFileSync } from 'node:fs';

let parserPromise;

async function loadParser() {
  const { JSDOM } = await import('jsdom');
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  globalThis.window ??= dom.window;
  globalThis.document ??= dom.window.document;
  const { default: mermaid } = await import('mermaid');
  return mermaid;
}

function mermaidBlocks(text) {
  const blocks = [];
  let current = null;
  text.split(/\r?\n/).forEach((line, index) => {
    if (current === null && /^\s*```mermaid\s*$/.test(line)) {
      current = { line: index + 1, source: [] };
    } else if (current !== null && /^\s*```\s*$/.test(line)) {
      blocks.push({ line: current.line, source: current.source.join('\n') });
      current = null;
    } else if (current !== null) {
      current.source.push(line);
    }
  });
  return blocks;
}

export async function findMermaidErrors(files) {
  const errors = [];
  for (const file of files) {
    const blocks = mermaidBlocks(readFileSync(file, 'utf8'));
    if (blocks.length === 0) continue;
    parserPromise ??= loadParser();
    const mermaid = await parserPromise;
    for (const block of blocks) {
      try {
        await mermaid.parse(block.source);
      } catch (error) {
        errors.push({ file, line: block.line, message: String(error.message).split('\n')[0] });
      }
    }
  }
  return errors;
}
