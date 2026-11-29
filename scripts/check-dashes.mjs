import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const skip = new Set(['node_modules', 'dist', '.astro', '.git', 'coverage']);
const extensions = new Set(['.md', '.ts', '.mjs', '.js', '.astro', '.css', '.json', '.yml', '.html']);
const forbidden = [String.fromCharCode(0x2014), String.fromCharCode(0x2013)];
const findings = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (extensions.has(path.extname(entry.name))) {
      const text = fs.readFileSync(full, 'utf8');
      text.split('\n').forEach((line, index) => {
        if (forbidden.some((dash) => line.includes(dash))) {
          findings.push(`${path.relative(root, full)}:${index + 1}`);
        }
      });
    }
  }
}

walk(root);

if (findings.length) {
  console.error(`Found ${findings.length} em or en dash occurrences:`);
  console.error(findings.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log('Dash check clean.');
