import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const target = path.join(root, 'public', 'og.jpg');

const accent = '#e11d48';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#09090b"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${accent}" stroke-width="8"/>
  <text x="80" y="190" fill="#ffffff" font-family="Arial, sans-serif" font-size="76" font-weight="bold">Your Name</text>
  <text x="80" y="280" fill="${accent}" font-family="Arial, sans-serif" font-size="52" font-weight="bold">Your role</text>
  <text x="80" y="360" fill="#a1a1aa" font-family="Arial, sans-serif" font-size="34">Your tagline.</text>
  <rect x="80" y="420" width="240" height="8" fill="${accent}"/>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(target);
console.log(`Wrote ${path.relative(root, target)}`);
