import os
from playwright.sync_api import sync_playwright

PORT = os.environ.get("PORT", "4327")
BASE = f"http://127.0.0.1:{PORT}/templato1/"

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})

    page.goto(BASE, wait_until="networkidle")
    assert page.locator("h1").count() > 0, "home heading missing"

    # Persona switch now opens a confirmation dialog and navigates on selection.
    page.locator("#persona-toggle").click()
    assert page.locator("#persona-switch").evaluate("d => d.open"), "persona dialog did not open"
    page.locator('#persona-switch .switch-option[href*="creative"]').click()
    page.wait_for_load_state("networkidle")
    assert page.evaluate("document.documentElement.dataset.persona") == "creative", "creative persona failed"
    assert "/creative/" in page.url, "creative route failed"

    page.locator("#persona-toggle").click()
    page.locator('#persona-switch .switch-option[href*="studio"]').click()
    page.wait_for_load_state("networkidle")
    assert page.evaluate("document.documentElement.dataset.persona") == "studio", "studio persona failed"
    assert "/studio/" in page.url, "studio route failed"

    # State is isolated per persona.
    page.evaluate("localStorage.setItem('porto7:studio:favorites', '[\"studio-only\"]')")
    page.goto(BASE + "creative/", wait_until="networkidle")
    assert page.evaluate("localStorage.getItem('porto7:creative:favorites')") is None, "creative favorites leaked"
    page.goto(BASE, wait_until="networkidle")
    assert page.evaluate("localStorage.getItem('porto7:studio:favorites')") == '["studio-only"]', "studio favorites lost"

    # Workspace shows only the current persona's data.
    page.goto(BASE + "workspace/", wait_until="networkidle")
    assert page.locator("#workspace-preferences").evaluate("e => e.textContent.includes('professional')"), "workspace persona wrong"

    page.goto(BASE + "search/", wait_until="networkidle")
    page.locator("#search-input").fill("sample")
    assert page.locator("#search-input").input_value() == "sample", "search input failed"

    page.goto(BASE + "gallery/", wait_until="networkidle")
    assert page.locator("h1").count() > 0, "gallery heading missing"

    page.goto(BASE + "contact/", wait_until="networkidle")
    assert page.locator("#contact-form, form[data-contact-form]").count() > 0, "contact form missing"

    page.goto(BASE + "collection/", wait_until="networkidle")
    assert page.locator("#collection-root").count() == 1, "collection page missing"

    browser.close()
print("E2E checks passed.")
