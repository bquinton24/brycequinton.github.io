// Verifies every internal link, image and asset referenced in the built site exists in dist/.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const dist = resolve('dist');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(dist);

const bad = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#|javascript:)/.test(url) || url.startsWith('//')) continue;
    const clean = decodeURI(url.split('#')[0].split('?')[0]);
    if (!clean) continue;
    const target = clean.startsWith('/') ? join(dist, clean) : join(dirname(file), clean);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) bad.push(`${file.replace(dist, '')} → ${url}`);
  }
}
if (bad.length) { console.error(`Broken links (${bad.length}):\n` + bad.join('\n')); process.exit(1); }
console.log(`✓ ${files.length} pages checked, no broken internal links.`);
