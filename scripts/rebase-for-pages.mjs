// Post-build step for GitHub Pages previews only.
// GitHub Pages serves this repo under /<repo>/, so root links ("/about/") must
// get that prefix. Also marks the preview "noindex" so it never competes with
// the real domain in search results.
// Usage: BASE_PATH=/chicago-demand-letter-/ node scripts/rebase-for-pages.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/+$/, '');
if (!base) {
  console.log('BASE_PATH not set; nothing to do.');
  process.exit(0);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let changed = 0;
for (const file of walk('dist')) {
  const ext = extname(file);
  if (!['.html', '.css', '.js'].includes(ext)) continue;
  let s = readFileSync(file, 'utf8');
  const before = s;
  if (ext === '.html') {
    s = s.replace(/(\s(?:href|src|action)=")\/(?!\/)/g, `$1${base}/`);
    s = s.replace('content="index, follow, max-image-preview:large"', 'content="noindex, nofollow"');
  }
  if (ext === '.css') s = s.replace(/url\(\/assets\//g, `url(${base}/assets/`);
  if (ext === '.js') s = s.replace('Ne="/".replace', `Ne="${base}/".replace`);
  if (s !== before) {
    writeFileSync(file, s);
    changed++;
  }
}
console.log(`Rebased ${changed} files for ${base}/`);
