// Offline check that relative markdown links point to existing files.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const LINK = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|#)/i;

export function findBrokenLinks(files) {
  const broken = [];
  for (const file of files) {
    let inFence = false;
    readFileSync(file, 'utf8').split(/\r?\n/).forEach((text, index) => {
      if (/^\s*(```|~~~)/.test(text)) inFence = !inFence;
      if (inFence) return;
      for (const match of text.matchAll(LINK)) {
        const target = match[1];
        if (EXTERNAL.test(target)) continue;
        let path;
        try {
          path = decodeURI(target.split('#')[0]);
        } catch {
          broken.push({ file, line: index + 1, target });
          continue;
        }
        if (!existsSync(resolve(dirname(file), path))) {
          broken.push({ file, line: index + 1, target });
        }
      }
    });
  }
  return broken;
}
