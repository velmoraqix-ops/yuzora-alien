import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(dist);

const routeOf = (file) => {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === '404.html') return '/404';
  return '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
};
const routes = new Set(htmlFiles.map(routeOf));
const read = (p) => fs.readFileSync(path.join(dist, p), 'utf8');

// Pages
assert.equal(htmlFiles.length, 37, `expected 37 HTML pages, got ${htmlFiles.length}`);
for (const p of ['', 'tentang', 'edukasi', 'roadmap', 'komunitas', 'faq', 'disclaimer', '404']) {
  assert.ok(routes.has('/' + p), 'missing route /' + p);
}

// Internal links resolve
let checked = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const target = m[1].split(/[?#]/)[0].replace(/\/$/, '') || '/';
    checked++;
    assert.ok(routes.has(target), `broken internal link ${target} in ${routeOf(file)}`);
  }
}

// Roadmap: 6 phases, real 2027 content, no Coming Soon placeholder
const roadmap = read('roadmap/index.html');
for (const text of ['ROADMAP 2027', 'PHASE 1', 'PHASE 2', 'PHASE 3', 'PHASE 4', 'PHASE 5', 'PHASE 6',
  'FOUNDATION', 'INTRODUCTION', 'COMMUNITY', 'DEVELOPMENT', 'EXPANSION', 'FUTURE ECOSYSTEM',
  'THE JOURNEY STARTS IN 2027.', 'rencana awal dan dapat berkembang']) {
  assert.ok(roadmap.includes(text), 'missing roadmap content: ' + text);
}
assert.equal((roadmap.match(/class="phase"|class="phase phase-right"/g) || []).length, 6, 'roadmap should render 6 phase cards');
assert.ok(!/badge-soon|COMING SOON/i.test(roadmap), 'roadmap still has Coming Soon');

// Social links: official Instagram + TikTok present and clickable
const community = read('komunitas/index.html');
for (const url of [
  'https://www.instagram.com/yuzoraaliens?hvrq=MWF6MmVvdXRyM3V4bA%3D%3D&amp;utm_source=qr',
  'https://www.tiktok.com/@yuzoraaliens.idn',
]) {
  assert.ok(community.includes(`href="${url}"`), 'missing social URL in community: ' + url);
}
assert.ok(community.includes('@yuzoraaliens'), 'missing instagram username');
assert.ok(community.includes('@yuzoraaliens.idn'), 'missing tiktok username');
assert.ok(community.includes('Follow on Instagram'), 'missing Follow on Instagram CTA');
assert.ok(community.includes('Follow on TikTok'), 'missing Follow on TikTok CTA');
assert.ok((community.match(/target="_blank"/g) || []).length >= 4, 'social links should open in new tab');
assert.ok((community.match(/Segera Hadir/g) || []).length === 4, 'expected only 4 fallback Segera Hadir badges in footer');

// Footer/Home also contain official links
const home = read('index.html');
assert.ok(home.includes('https://www.tiktok.com/@yuzoraaliens.idn'), 'home missing tiktok link');
assert.ok(home.includes('instagram.com/yuzoraaliens'), 'home missing instagram link');
assert.ok(home.includes('Lihat Roadmap'), 'home missing roadmap CTA');
assert.ok(!home.includes('COMING SOON'), 'home still has Coming Soon');

// FAQ: 15 items
const faq = read('faq/index.html');
assert.equal((faq.match(/<details class="faq-item"/g) || []).length, 15, 'expected 15 FAQ items');

// Disclaimer: 5 sections + required statements
const disclaimer = read('disclaimer/index.html');
for (const text of ['Tujuan Edukasi dan Informasi Umum', 'Bukan Nasihat Finansial atau Hukum', 'Risiko Aset Digital', 'Tanggung Jawab Pengunjung', 'Perubahan Informasi']) {
  assert.ok(disclaimer.includes(text), 'missing disclaimer section: ' + text);
}

// SEO: no fake domain/canonical
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(!html.includes('rel="canonical"'), 'unexpected canonical in ' + routeOf(file));
  assert.ok(html.includes('property="og:title"'), 'missing OG title in ' + routeOf(file));
  assert.ok(html.includes('application/ld+json'), 'missing JSON-LD in ' + routeOf(file));
}

// Articles
const articles = htmlFiles.filter((f) => routeOf(f).startsWith('/edukasi/'));
assert.equal(articles.length, 29, `expected 29 article pages, got ${articles.length}`);
for (const file of articles) {
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(html.includes('"@type":"Article"'), 'missing Article schema in ' + routeOf(file));
  assert.ok(html.includes('Key Takeaways'), 'missing Key Takeaways in ' + routeOf(file));
  assert.ok(html.includes('Referensi'), 'missing Referensi in ' + routeOf(file));
}

// Sitemap + robots
const sitemap = read('sitemap.xml');
assert.equal((sitemap.match(/<loc>/g) || []).length, 36, 'expected 36 sitemap loc entries');
assert.ok(!/https?:\/\/(?!www\.sitemaps\.org)/.test(sitemap), 'fake absolute URL in sitemap');
assert.ok(read('robots.txt').includes('User-agent: *'));

console.log(`QA OK: ${htmlFiles.length} pages, ${checked} internal links, ${articles.length} articles, 15 FAQ, roadmap 6 phases, IG+TikTok live, sitemap+robots.`);
