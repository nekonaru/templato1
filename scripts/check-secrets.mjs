import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const skip = new Set(['node_modules', 'dist', '.astro', '.git', 'coverage']);
const patterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bsk-[A-Za-z0-9_-]{24,}\b/,
  /(?:password|secret|token)\s*[:=]\s*['"][^'"]{8,}['"]/i,
];
const findings = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else {
      const text = fs.readFileSync(full, 'utf8');
      patterns.forEach((pattern, index) => {
        if (pattern.test(text)) findings.push(`${path.relative(root, full)}: pattern ${index + 1}`);
      });
    }
  }
}

walk(root);

if (findings.length) {
  console.error(`Potential secrets found: ${findings.length}`);
  console.error(findings.slice(0, 30).join('\n'));
  process.exit(1);
}

console.log('Secret scan clean.');
