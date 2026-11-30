import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

const jsBudget = 600 * 1024;
const fileBudget = 2 * 1024 * 1024;
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg', '.ico', '.bmp']);

if (!fs.existsSync(dist)) {
  console.error('Run npm run build before checking the performance budget.');
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function format(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

const files = walk(dist).map((file) => ({
  name: path.relative(dist, file).replace(/\\/g, '/'),
  size: fs.statSync(file).size,
}));

const total = files.reduce((sum, file) => sum + file.size, 0);
const jsFiles = files.filter((file) => file.name.toLowerCase().endsWith('.js'));
const jsTotal = jsFiles.reduce((sum, file) => sum + file.size, 0);
const imageFiles = files.filter((file) => imageExtensions.has(path.extname(file.name).toLowerCase()));
const imageTotal = imageFiles.reduce((sum, file) => sum + file.size, 0);
const largest = [...files].sort((a, b) => b.size - a.size).slice(0, 10);

console.log('Performance budget report');
console.log(`Files scanned: ${files.length}`);
console.log(`Total dist size: ${format(total)}`);
console.log(`Total JS: ${format(jsTotal)} across ${jsFiles.length} file(s), budget ${format(jsBudget)}`);
console.log(`Total images: ${format(imageTotal)} across ${imageFiles.length} file(s)`);
console.log('');
console.log('Largest files:');
for (const file of largest) console.log(`  ${format(file.size).padStart(10)}  ${file.name}`);

const problems = [];
if (jsTotal > jsBudget) problems.push(`Total JS ${format(jsTotal)} exceeds ${format(jsBudget)}`);
for (const file of files) {
  if (file.size > fileBudget) problems.push(`${file.name} is ${format(file.size)}, over ${format(fileBudget)}`);
}

if (problems.length) {
  console.error('');
  console.error(`Performance budget exceeded (${problems.length} problem(s)):`);
  console.error(problems.join('\n'));
  process.exit(1);
}

console.log('');
console.log('Performance budget passed.');
