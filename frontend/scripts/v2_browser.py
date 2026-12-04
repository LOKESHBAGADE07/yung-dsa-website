"""Verify the Webild-style episode guide and its two non-animated entry paths."""
from playwright.sync_api import expect


def check_v2(browser, base):
    for width in (320, 1440):
        with browser.new_context(viewport={"width": width, "height": 850}) as context:
            page = context.new_page()
            page.goto(base + "/v2/", wait_until="domcontentloaded")
            cards = page.locator("#gallery .record-link")
            expect(cards).to_have_count(6)
            expect(cards.first).to_have_attribute("href", "https://www.youtube.com/watch?v=D72IGt5CYl4")
            expect(page.locator(".fan-byline a")).to_have_attribute("href", "https://www.linkedin.com/in/lokeshbagade/")
            menu = page.get_by_role("button", name="Menu", exact=True)
            menu.click()
            page.locator("ul a[href='#gallery']").filter(visible=True).first.click()
            expect(page).to_have_url(base + "/v2/#gallery")
            expect(page.locator("#gallery section").first).to_be_in_viewport()
            if width == 320:
                selector = page.get_by_role("button", name="Fachadi", exact=True)
                selector.click()
                expect(selector).to_have_attribute("aria-current", "true")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            menu.click()
            page.locator("ul a[href='#credits']").filter(visible=True).first.click()
            expect(page.get_by_role("dialog", name="About this guide")).to_be_visible()
            page.get_by_role("button", name="Close credits").click()
            expect(page.get_by_role("dialog")).to_have_count(0)
    for options in ({"reduced_motion": "reduce"}, {"java_script_enabled": False}):
        with browser.new_context(**options) as context:
            page = context.new_page()
            page.goto(base + "/v2/")
            expect(page.locator("#plain h1")).to_have_text("Yung DSA")
            expect(page.locator("#plain .plain-record")).to_have_count(6)
            expect(page.locator("#motion > *")).to_have_count(0)
