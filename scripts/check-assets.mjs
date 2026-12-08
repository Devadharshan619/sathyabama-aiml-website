// Verifies that every "/assets/..." or "/fonts/..." path referenced in src/ and index.html exists in public/.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const files = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jsx?|css)$/.test(f)) files.push(p);
  }
};
walk(join(root, 'src'));
files.push(join(root, 'index.html'), join(root, 'public', 'fonts', 'fonts.css'));

const missing = [];
let count = 0;
for (const file of files) {
  // Ignore comment lines (they contain example paths for future photos).
  const text = readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((l) => !/^\s*(\*|\/\/|\/\*)/.test(l))
    .join('\n');
  for (const m of text.matchAll(/["'(](\/(?:assets|fonts)\/[^"')\s]+)/g)) {
    count++;
    const rel = decodeURIComponent(m[1]);
    if (!existsSync(join(root, 'public', rel))) missing.push(`${rel}  (in ${file.replace(root, '')})`);
  }
}
console.log(`Checked ${count} asset references in ${files.length} files.`);
if (missing.length) {
  console.error(`Missing ${missing.length}:\n` + missing.join('\n'));
  process.exit(1);
}
console.log('All referenced assets exist.');
