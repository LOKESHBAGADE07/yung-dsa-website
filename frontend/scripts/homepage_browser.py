"""Responsive journeys against the production build served by fit_browser.py."""
from urllib.parse import urlsplit

from playwright.sync_api import expect


RELEASES = 'a[data-testid^="release-card-"]'
ARCHIVE = "details.catalogue-archive"


def check_prerender(browser, base):
    with browser.new_context(java_script_enabled=False, viewport={"width": 390, "height": 844}) as context:
        page = context.new_page()
        response = page.goto(base, wait_until="domcontentloaded")
        assert response.ok, response.status
        root = page.locator('#root[data-prerendered="true"]')
        expect(root.get_by_role("main")).to_have_count(1)
        links = root.locator(RELEASES).evaluate_all("(cards) => cards.map(card => card.href)")
        assert len(set(links)) == len(links) >= 13, "Release links missing from the initial HTML"
        archive = root.locator(ARCHIVE)
        assert archive.evaluate("element => element.open"), "Archive should start open before hydration"
        expect(archive.locator(RELEASES).last).to_be_visible()
        for href in ("/bigg-boss-20/", "/press-kit.html"):
            expect(root.locator(f'.hero-foot a[href="{href}"]')).to_have_count(1)
        fragments = root.locator('#main-navigation a[href^="#"]').evaluate_all(
            "(links) => links.map(link => !!document.getElementById(link.hash.slice(1)))"
        )
        assert fragments and all(fragments), "A navigation target is missing from the initial HTML"
        return links


def check_width(page):
    width, content = page.evaluate(
        "() => [document.documentElement.clientWidth, document.documentElement.scrollWidth]"
    )
    assert content <= width, f"{page.url} extends {content - width}px beyond the {width}px viewport"


def check_homepages(browser, base, out):
    initial_links = check_prerender(browser, base)
    sizes = ((320, 740), (390, 844), (768, 1024), (1024, 768), (1440, 975))
    for width, height in sizes:
        with browser.new_context(viewport={"width": width, "height": height},
                                 has_touch=width <= 1024, reduced_motion="reduce") as context:
            page = context.new_page()
            page.goto(base, wait_until="domcontentloaded")
            main = page.get_by_role("main")
            expect(main.get_by_role("heading", level=1)).to_be_visible()
            check_width(page)
            page.screenshot(path=out / f"homepage-{width}.png", animations="disabled")

            menu = page.get_by_test_id("mobile-menu-button")
            nav = page.get_by_role("navigation", name="Main navigation")
            music = nav.locator('a[href="#music"]')
            compact_menu = menu.is_visible()
            if width <= 390:
                assert compact_menu, "Mobile navigation toggle is missing"
            if compact_menu:
                expect(menu).to_have_attribute("aria-expanded", "false")
                expect(music).to_be_hidden()
                menu.press("Enter")
                expect(menu).to_have_attribute("aria-expanded", "true")
                expect(music).to_be_visible()
                menu.press("Tab")
                expect(nav.get_by_role("link").first).to_be_focused()
                page.keyboard.press("Escape")
                expect(menu).to_have_attribute("aria-expanded", "false")
                expect(menu).to_be_focused()
                menu.press("Enter")
            music.press("Enter")
            expect(page).to_have_url(base + "/#music")
            expect(main.locator("#music")).to_be_in_viewport()
            if compact_menu:
                expect(menu).to_have_attribute("aria-expanded", "false")

            rows = main.locator(RELEASES)
            assert rows.evaluate_all("(cards) => cards.map(card => card.href)") == initial_links
            archive = main.locator(ARCHIVE)
            summary = archive.locator("summary")
            older = archive.locator(RELEASES).last
            if width <= 900:
                expect(older).to_be_hidden()
                expect(main.locator(RELEASES + ":visible")).to_have_count(4)
                summary.press("Enter")
                expect(older).to_be_visible()
                check_width(page)
                summary.press("Space")
                expect(older).to_be_hidden()
                expect(summary).to_be_focused()
            else:
                for row in rows.all():
                    expect(row).to_be_visible()

            main.locator('a[href="/style/fit-check/"]:visible').first.click()
            expect(page.locator("[data-builder]")).to_be_visible()
            assert urlsplit(page.url).path == "/style/fit-check/"
            check_width(page)

            guide = page.locator('a[href^="/style/goggles-sunglasses/"]').first
            guide.click()
            expect(page.get_by_role("heading", level=1)).to_be_visible()
            assert urlsplit(page.url).path == "/style/goggles-sunglasses/"
            check_width(page)
            print(f"{width}px home: navigation, catalogue, Fit Check and sunglasses guide passed", flush=True)
