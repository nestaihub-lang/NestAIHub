import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
if (!fs.existsSync(dist)) {
  console.error('dist/ folder not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(dist);

const titles = new Set();
const duplicateTitles = [];
const missingSeo = [];
const brokenLinks = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const t = html.match(/<title>(.*?)<\/title>/);
  const d = html.match(/<meta name="description" content="(.*?)"/);
  const c = html.match(/<link rel="canonical" href="(.*?)"/);
  const h1 = html.match(/<h1[\s>]/);

  if (!t || !d || !c || !h1) {
    missingSeo.push({ rel, title: !!t, desc: !!d, canonical: !!c, h1: !!h1 });
  }
  if (t) {
    if (titles.has(t[1])) duplicateTitles.push({ title: t[1], rel });
    titles.add(t[1]);
  }

  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href === '/') continue;
    const p1 = path.join(dist, href, 'index.html');
    const p2 = path.join(dist, href);
    if (!fs.existsSync(p1) && !fs.existsSync(p2)) {
      brokenLinks.push({ from: rel, href });
    }
  }
}

console.log('HTML pages:', htmlFiles.length);
console.log('Unique titles:', titles.size);
console.log('Duplicate titles:', duplicateTitles.length, duplicateTitles);
console.log('Missing SEO tags:', missingSeo.length, missingSeo);
console.log('Broken internal links:', brokenLinks.length, brokenLinks);
console.log('Has robots.txt:', fs.existsSync(path.join(dist, 'robots.txt')));
console.log('Has sitemap-index.xml:', fs.existsSync(path.join(dist, 'sitemap-index.xml')));
console.log('Has 404.html:', fs.existsSync(path.join(dist, '404.html')));

if (duplicateTitles.length > 0 || missingSeo.length > 0 || brokenLinks.length > 0) {
  process.exit(1);
}
