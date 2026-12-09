import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const base = (process.env.SITE_BASE || '/templato1').replace(/\/+$/, '');

const source = path.join(dist, 'sitemap-0.xml');
if (!fs.existsSync(source)) {
  console.log('No sitemap found, skipping.');
  process.exit(0);
}

const xml = fs.readFileSync(source, 'utf8');
const urls = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((match) => match[0]);

const groups = {
  'sitemap-professional.xml': [],
  'sitemap-creative.xml': [],
  'sitemap-studio.xml': [],
  'sitemap-en.xml': [],
};

for (const url of urls) {
  const loc = url.match(/<loc>([^<]+)<\/loc>/)?.[1] || '';
  const relative = loc.split(base)[1] || '';
  if (relative.startsWith('/en/') || loc.includes(`${base}/en/`)) groups['sitemap-en.xml'].push(url);
  else if (relative.includes('/creative/')) groups['sitemap-creative.xml'].push(url);
  else if (relative.includes('/studio/')) groups['sitemap-studio.xml'].push(url);
  else groups['sitemap-professional.xml'].push(url);
}

const header = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
for (const [file, list] of Object.entries(groups)) {
  fs.writeFileSync(path.join(dist, file), `${header}${list.join('\n')}\n</urlset>\n`);
}

const site = 'https://your-username.github.io';
const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(groups).map((file) => `  <sitemap><loc>${site}${base}/${file}</loc></sitemap>`).join('\n')}
</sitemapindex>
`;
fs.writeFileSync(path.join(dist, 'sitemap-index.xml'), index);
fs.rmSync(source, { force: true });
console.log(`Split sitemap into ${Object.keys(groups).length} files.`);
