import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'src', 'assets', 'placeholder-portrait.png');
const target = path.join(root, 'public');

for (const size of [192, 512]) {
  await sharp(source)
    .resize(size, size, { fit: 'cover' })
    .png()
    .toFile(path.join(target, `icon-${size}.png`));
}

console.log('Generated PWA icons.');
