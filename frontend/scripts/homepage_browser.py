"""Responsive, canonical homepage checks shared by the build and release workflow."""
from playwright.sync_api import expect


def check_homepages(browser, base, out):
    for width, height in ((320, 740), (390, 844), (768, 1024), (1024, 768), (1440, 975)):
        with browser.new_context(viewport={"width": width, "height": height},
                                 reduced_motion="reduce", has_touch=width <= 1024) as ctx:
            page = ctx.new_page()
            page.goto(base + "/", wait_until="domcontentloaded")
            expect(page.get_by_role("heading", level=1)).to_have_text("Yung DSA")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            cover = page.locator(".plain-featured")
            expect(cover).to_be_in_viewport()
            expect(cover.locator("img")).to_have_attribute("alt", "Hood Talk by Yung DSA, official release artwork")
            expect(page.locator("#radio iframe")).to_have_count(0)
            page.screenshot(path=out / f"homepage-{width}.png", animations="disabled")
            page.locator("#videos > summary").click()
            releases = page.locator(".reference-releases a")
            assert releases.count() >= 13
            expect(releases.get_by_text("YUNG SITAR", exact=True)).to_be_visible()
            page.get_by_role("link", name="Build a Fit Check", exact=True).click()
            expect(page.locator("[data-builder]")).to_be_visible()
            page.get_by_role("link", name="Compare frame measurements").click()
            expect(page.get_by_role("heading", level=1)).to_be_visible()
            print(f"{width}px — V2 homepage, full discography, Fit Check and eyewear guide passed", flush=True)
    with browser.new_context(java_script_enabled=False) as ctx:
        page = ctx.new_page()
        page.goto(base + "/#music")
        expect(page.locator("#music")).to_be_in_viewport()
        expect(page.locator(".plain-record")).to_have_count(6)
