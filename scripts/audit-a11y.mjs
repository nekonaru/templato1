import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

if (!fs.existsSync(dist)) {
  console.error('Run npm run build first.');
  process.exit(1);
}

const problems = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) check(full);
  }
}

function check(file) {
  const html = fs.readFileSync(file, 'utf8');
  const name = path.relative(dist, file).replace(/\\/g, '/');

  if (!/<html\b[^>]*\blang="(id|en)"/.test(html)) {
    problems.push(`${name}: missing html lang`);
  }

  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
  if (!/(?:^|\/)lab\/index\.html$/.test(name)) {
    if (levels.filter((level) => level === 1).length !== 1) {
      problems.push(`${name}: expected one h1, found ${levels.filter((level) => level === 1).length}`);
    }
    let previous = 0;
    for (const level of levels) {
      if (previous && level > previous + 1) {
        problems.push(`${name}: heading jumps from h${previous} to h${level}`);
        break;
      }
      previous = level;
    }
  }

  const images = html.match(/<img\b[^>]*>/g) || [];
  images.forEach((tag) => {
    if (!/\balt="[^"]*"/.test(tag)) problems.push(`${name}: image missing alt`);
  });

  const buttons = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) || [];
  buttons.forEach((tag) => {
    const hasName = /\baria-label="[^"]+"/.test(tag) || />([^<]*\S[^<]*)</.test(tag);
    if (!hasName) problems.push(`${name}: button without accessible name`);
  });
}

walk(dist);

if (problems.length) {
  console.error(`Accessibility audit found ${problems.length} issues:`);
  console.error(problems.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log('Accessibility audit clean.');
