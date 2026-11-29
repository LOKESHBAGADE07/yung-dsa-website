"""Responsive journeys against the production build served by fit_browser.py."""
from urllib.parse import urlsplit

from playwright.sync_api import expect


RELEASES = 'a[data-testid^="release-card-"]'
ARCHIVE = "details.catalogue-archive"

# Check opacity on ancestors too. Playwright considers a fully transparent element visible.
READABLE = """selector => {
    let element = document.querySelector(selector);
    if (!element || !element.getClientRects().length) return false;
    for (; element; element = element.parentElement) {
        const style = getComputedStyle(element);
        if (style.visibility !== 'visible' || Number(style.opacity) < .99) return false;
    }
    return true;
}"""


def motion_is_declared(page, selector):
    return page.locator(selector).evaluate_all("""elements => elements.some(element =>
        [null, '::before', '::after'].some(pseudo => {
            const style = getComputedStyle(element, pseudo);
            if (pseudo && ['none', 'normal'].includes(style.content)) return false;
            const names = style.animationName.split(',').map(name => name.trim());
            const durations = style.animationDuration.split(',').map(parseFloat);
            return names.some((name, index) =>
                name !== 'none' && durations[index % durations.length] > 0);
        })
    )""")


def check_phone_motion(browser, base):
    hero = ".hero-motion-frame, .hero-motion-frame *, .hero-title, .hero-title *"
    for reduced in (False, True):
        preference = "reduce" if reduced else "no-preference"
        with browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                                 reduced_motion=preference) as context:
            page = context.new_page()
            page.goto(base, wait_until="domcontentloaded")
            expect(page.locator("html[data-js]")).to_be_attached()
            frame = page.locator(".hero-motion-frame")
            expect(frame).to_have_attribute("aria-hidden", "true")
            expect(frame).to_have_css("pointer-events", "none")
            assert motion_is_declared(page, hero) == (not reduced), preference
            if reduced:
                assert page.evaluate(READABLE, ".hero-title"), "Reduced-motion title is obscured"
            for name in ("hero-listen-button", "hero-style-button"):
                page.get_by_test_id(name).click(trial=True)

            # Make a new document request with the fragment, as a fan following a shared link would.
            page.goto("about:blank")
            page.goto(base + "/#about", wait_until="load")
            about = page.locator("#about")
            expect(about).to_be_in_viewport()
            page.wait_for_function(READABLE, arg="#about h2")
            if reduced:
                assert not motion_is_declared(page, ".motion-section, .motion-section > *"), preference
            else:
                expect(about).to_have_attribute("data-motion-state", "visible")
                page.locator("#home").scroll_into_view_if_needed()
                expect(about).not_to_be_in_viewport()
                expect(about).to_have_attribute("data-motion-state", "visible")


def save_motion_preview(browser, base, out):
    with browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                             reduced_motion="no-preference") as context:
        page = context.new_page()
        page.goto(base, wait_until="load")
        expect(page.locator("html[data-js]")).to_be_attached()
        page.evaluate("document.fonts.ready.then(() => true)")
        page.locator("#home").evaluate("""hero => {
            // Recreate the real CSS timeline even if the initial animation finished during loading.
            const reset = document.createElement('style');
            reset.textContent = '#home, #home *, #home::before, #home::after, #home *::before, #home *::after { animation-name: none !important; }';
            document.head.append(reset);
            hero.getAnimations({subtree: true});
            reset.remove();
            const animations = hero.getAnimations({subtree: true});
            const frame = animations.find(animation => animation.animationName === 'artist-frame-pass');
            if (!frame) throw new Error('Film frame animation missing from mobile preview');
            const {delay, duration} = frame.effect.getComputedTiming();
            const captureTime = delay + duration / 2;
            for (const animation of animations) {
                animation.pause();
                animation.currentTime = captureTime;
            }
        }""")
        page.screenshot(path=out / "homepage-390-mid-motion.png", animations="allow")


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
        root.locator("#about h2").scroll_into_view_if_needed()
        page.wait_for_function(READABLE, arg="#about h2")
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
    check_phone_motion(browser, base)
    save_motion_preview(browser, base, out)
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
