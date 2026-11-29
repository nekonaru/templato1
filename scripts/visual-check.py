import os
from playwright.sync_api import sync_playwright

PORT = os.environ.get("PORT", "4327")
BASE = f"http://127.0.0.1:{PORT}/templato1/"
OUT = os.path.join(os.environ.get("TEMP", "."), "porto-visual")
os.makedirs(OUT, exist_ok=True)

WIDTHS = [375, 768, 1024, 1440]
PAGES = [
    "", "gallery/", "karya/", "manifesto/", "contact/", "collection/", "guestbook/", "cv/", "lab/",
    "wallpaper/", "contact-sheet/", "studio/", "en/", "en/gallery/", "en/karya/", "en/contact/",
    "now/", "services/", "stories/", "wall/", "share/", "qr/", "embed/", "analytics/", "lab-notes/",
    "search/", "episodes/", "videos/", "series/", "updates/", "bio/",
    "creative/", "creative/karya/", "creative/gallery/", "studio/", "studio/services/",
    "workspace/", "personas/", "creative/workspace/", "studio/workspace/",
]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width in WIDTHS:
        page = browser.new_page(viewport={"width": width, "height": 900})
        for path in PAGES:
            page.goto(BASE + path, wait_until="networkidle")
            page.wait_for_timeout(1000)
            metrics = page.evaluate(
                """() => ({
                  scrollWidth: document.documentElement.scrollWidth,
                  clientWidth: document.documentElement.clientWidth,
                  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
                  brokenImages: [...document.images].filter(i => i.currentSrc && i.complete && i.naturalWidth === 0).length,
                  hiddenReveals: [...document.querySelectorAll('.reveal')].filter(e => getComputedStyle(e).opacity === '0').length,
                })"""
            )
            name = (path or "home").replace("/", "-") or "home"
            page.screenshot(path=os.path.join(OUT, f"{width}-{name}.png"), full_page=True)
            status = "OVERFLOW" if metrics["overflow"] else "ok"
            print(f"{width} {name}: {status} scroll={metrics['scrollWidth']} client={metrics['clientWidth']} broken={metrics['brokenImages']} hidden={metrics['hiddenReveals']}")
        page.close()
    browser.close()
print(f"Screenshots: {OUT}")
