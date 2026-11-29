import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const target = path.join(root, 'public');

const themes = {
  professional: { bg: '#f2efe9', fg: '#15171c', accent: '#2563eb' },
  creative: { bg: '#14100f', fg: '#f6efe8', accent: '#ff6b35' },
  studio: { bg: '#ffffff', fg: '#111111', accent: '#111111' },
};

for (const [persona, colors] of Object.entries(themes)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${colors.bg}"/>
    <rect x="48" y="48" width="1104" height="534" fill="none" stroke="${colors.accent}" stroke-width="6"/>
    <text x="96" y="130" fill="${colors.accent}" font-family="monospace" font-size="28" letter-spacing="4">PORTO / ${persona.toUpperCase()}</text>
    <text x="96" y="340" fill="${colors.fg}" font-family="Georgia, serif" font-size="96">${persona === 'professional' ? 'Your Name' : persona === 'creative' ? 'Creator' : 'Porto Studio'}</text>
    <rect x="96" y="470" width="280" height="8" fill="${colors.accent}"/>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(path.join(target, `og-${persona}.jpg`));
}

console.log('Generated persona OG images.');
