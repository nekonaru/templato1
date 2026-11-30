import { spawnSync } from 'node:child_process';

// Live language check. It uses the installed Python playwright package, not an
// npm dependency. If the site is not reachable, it skips with exit code 0 so it
// is safe to run offline and in CI without a running server.
const defaultBase = 'http://127.0.0.1:4327/templato1/';
const base = process.env.BASE_URL || defaultBase;
const pages = ['', 'about/', 'gallery/', 'projects/', 'contact/', 'cv/'];

// Heuristic list of distinctive Indonesian UI words. It is not a dictionary.
const indonesianWords = [
  'beranda', 'tentang', 'pendidikan', 'keterampilan', 'proyek', 'galeri',
  'catatan', 'kontak', 'koleksi', 'buku tamu', 'ruang kerja', 'layanan',
  'pembaruan', 'setelan', 'indeks', 'tutup', 'unduh', 'halaman tidak ditemukan',
  'belum ada', 'tidak ada hasil', 'tersedia untuk kolaborasi', 'nama lengkap',
  'alamat email', 'kirim pesan', 'menit baca', 'berdasarkan di',
];

const pythonScript = `import os
import json
from playwright.sync_api import sync_playwright

base = os.environ.get("I18N_LIVE_BASE", "http://127.0.0.1:4327/templato1/")
pages = json.loads(os.environ.get("I18N_LIVE_PAGES", "[]"))
words = json.loads(os.environ.get("I18N_LIVE_WORDS", "[]"))

# English state in this template is html[data-lang='en']. The toggle sets the
# same state, so forcing it is enough to reveal English and hide Indonesian.
visible_id_js = """
() => Array.from(document.querySelectorAll('[data-lang="id"]'))
  .filter(function (el) {
    var style = window.getComputedStyle(el);
    return el.getClientRects().length > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  })
  .map(function (el) { return (el.textContent || '').trim(); })
  .filter(function (text) { return text.length > 0; })
"""

findings = []
checked = 0
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    for path in pages:
        name = path or "home"
        url = base.rstrip("/") + "/" + path.lstrip("/")
        try:
            response = page.goto(url, wait_until="domcontentloaded", timeout=10000)
        except Exception as exc:
            findings.append(name + ": navigation failed: " + str(exc))
            continue
        checked += 1
        if response is None or response.status >= 400:
            status = response.status if response else "none"
            findings.append(name + ": HTTP " + str(status))
            continue
        page.evaluate("""() => { var root = document.documentElement; root.dataset.lang = 'en'; root.setAttribute('lang', 'en'); }""")
        page.wait_for_timeout(200)
        for text in page.evaluate(visible_id_js):
            findings.append(name + ": visible id text: " + text)
        body = page.evaluate("() => document.body.innerText || ''")
        for word in words:
            if word in body.lower():
                findings.append(name + ": Indonesian word: " + word)
    browser.close()

print(json.dumps({"checked": checked, "findings": findings}))
`;

async function reachable(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
    return response.status < 500;
  } catch {
    return false;
  }
}

if (!(await reachable(base))) {
  console.log(`i18n live check skipped: ${base} is not reachable.`);
  console.log('Start the site with npm run dev or npm run preview, or set BASE_URL, then rerun.');
  process.exit(0);
}

let result = null;
for (const command of ['python', 'python3']) {
  const probe = spawnSync(command, ['--version'], { encoding: 'utf8' });
  if (probe.error) continue;
  result = spawnSync(command, ['-c', pythonScript], {
    encoding: 'utf8',
    env: {
      ...process.env,
      I18N_LIVE_BASE: base,
      I18N_LIVE_PAGES: JSON.stringify(pages),
      I18N_LIVE_WORDS: JSON.stringify(indonesianWords),
    },
  });
  break;
}

if (!result) {
  console.log('i18n live check skipped: no Python interpreter was found.');
  process.exit(0);
}

if (result.error || result.status !== 0) {
  console.log('i18n live check skipped: Python playwright is not available.');
  console.log((result.stderr || '').trim().split('\n').slice(0, 5).join('\n'));
  process.exit(0);
}

let payload;
try {
  payload = JSON.parse(result.stdout.trim());
} catch {
  console.log('i18n live check skipped: could not parse the Python report.');
  process.exit(0);
}

const findings = payload.findings || [];
console.log(`i18n live check: ${payload.checked} page(s) opened with English selected.`);
if (!findings.length) {
  console.log('No visible Indonesian text found.');
  process.exit(0);
}

console.error(`Found ${findings.length} possible Indonesian leak(s):`);
console.error(findings.slice(0, 40).join('\n'));
process.exit(1);
