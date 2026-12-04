"""Responsive journeys against the production build served by fit_browser.py."""
from urllib.parse import urlsplit

from playwright.sync_api import expect


RELEASES = 'a[data-testid^="release-card-"]'
ARCHIVE = "details.catalogue-archive"
HOOD_TALK_VIDEO = "D72IGt5CYl4"
HOOD_TALK_URL = f"https://www.youtube.com/watch?v={HOOD_TALK_VIDEO}"
ARTIST_GUIDES = ("/bigg-boss-20/", "/press-kit.html")
VIDEO_SLEEVES = "#videos #video-sleeves-track"
FEATURED_IDS = (HOOD_TALK_VIDEO, "XbG9xca0Qvo", "ZMQBrlntZEM")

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


def check_reading_progress(page, reduced):
    indicator = page.locator(".reading-progress")
    expect(indicator).to_have_attribute("aria-hidden", "true")
    page.get_by_test_id("mobile-menu-button").click(trial=True)
    if reduced:
        if indicator.is_visible():
            assert not motion_is_declared(page, ".reading-progress, .reading-progress span")
        assert not motion_is_declared(page, ".hero-media img")
        expect(page.locator(".release-feature .art-play img")).to_have_css("animation-name", "none")
        return
    if not page.evaluate("CSS.supports('animation-timeline', 'scroll(root block)')"):
        return

    expect(indicator).to_be_visible()
    expect(indicator).to_have_css("pointer-events", "none")
    fill = indicator.locator("span")
    expect(fill).to_have_css("pointer-events", "none")
    # Sample the CSS timeline after the browser has applied the scroll and animated styles.
    sample = """async (fill, fraction) => {
        const scroller = document.scrollingElement;
        const range = scroller.scrollHeight - scroller.clientHeight;
        if (range <= 0) throw new Error('Homepage has no scroll range');
        window.scrollTo({top: range * fraction, behavior: 'instant'});
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return {
            position: window.scrollY,
            transform: getComputedStyle(fill).transform,
            hero: getComputedStyle(document.querySelector('.hero-media img')).transform,
            release: getComputedStyle(document.querySelector('.release-feature .art-play img')).transform
        };
    }"""
    top = fill.evaluate(sample, 0)
    if page.evaluate("CSS.supports('view-timeline-name', '--hero')"):
        halfway_through_hero = page.locator("#home").evaluate("""hero =>
            hero.clientHeight / 2 / (document.scrollingElement.scrollHeight - innerHeight)""")
        during_exit = fill.evaluate(sample, halfway_through_hero)
        assert during_exit["hero"] != top["hero"], "Hero image did not move as the frame left view"
        assert during_exit["release"] != top["release"], "Release artwork did not follow the scroll"
    middle = fill.evaluate(sample, 0.5)
    back = fill.evaluate(sample, 0)
    assert top["position"] == back["position"] == 0 < middle["position"]
    assert middle["transform"] != top["transform"], "Progress indicator did not follow the scroll"
    assert back["transform"] == top["transform"], "Progress indicator did not return to its initial state"


def check_phone_motion(browser, base):
    hero = ".hero-motion-frame, .hero-motion-frame *, .hero-title, .hero-title *"
    for reduced in (False, True):
        preference = "reduce" if reduced else "no-preference"
        with browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                                 reduced_motion=preference) as context:
            page = context.new_page()
            player_requests = []
            def serve_player(route):
                player_requests.append(route.request.url)
                route.fulfill(content_type="text/html", body="<title>Video fixture</title>")
            page.route("https://www.youtube-nocookie.com/embed/**", serve_player)
            page.route("https://www.youtube.com/embed/**", serve_player)
            if reduced:
                page.route(f"**/vi/{HOOD_TALK_VIDEO}/maxresdefault.jpg", lambda route: route.abort())
            page.goto(base, wait_until="domcontentloaded")
            expect(page.locator("html[data-js]")).to_be_attached()
            check_reading_progress(page, reduced)
            frame = page.locator(".hero-motion-frame")
            expect(frame).to_have_attribute("aria-hidden", "true")
            expect(frame).to_have_css("pointer-events", "none")
            assert motion_is_declared(page, hero) == (not reduced), preference
            if reduced:
                assert page.evaluate(READABLE, ".hero-title"), "Reduced-motion title is obscured"
            for name in ("hero-listen-button", "hero-style-button"):
                page.get_by_test_id(name).click(trial=True)
            if not reduced:
                check_video_sleeves(page, 390)
            if reduced:
                play = page.get_by_test_id("hero-listen-button")
                expect(play).to_have_attribute("href", HOOD_TALK_URL)
                expect(page.locator('iframe[src*="youtube"]')).to_have_count(0)
                assert not player_requests, "A YouTube player loaded before a fan chose to play"
                play.press("Enter")
                dialog = page.get_by_role("dialog", name="HOOD TALK")
                expect(dialog).to_be_visible()
                player = dialog.get_by_test_id("video-modal-player")
                player_url = urlsplit(player.get_attribute("src"))
                assert (player_url.scheme, player_url.netloc, player_url.path) == (
                    "https", "www.youtube-nocookie.com", f"/embed/{HOOD_TALK_VIDEO}"
                )
                expect(dialog.get_by_test_id("video-modal-youtube-link")).to_have_attribute("href", HOOD_TALK_URL)
                page.keyboard.press("Escape")
                expect(dialog).to_have_count(0)
                expect(play).to_be_focused()
                cover = page.locator(".release-feature .art-play")
                cover.scroll_into_view_if_needed()
                expect(cover.locator("img")).to_be_hidden()
                expect(cover.locator(".release-art-fallback")).to_have_text("HOOD TALK")
                cover.click(trial=True)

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
                if (animation.timeline !== document.timeline) continue;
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
        expect(root.get_by_test_id("hero-listen-button")).to_have_attribute("href", HOOD_TALK_URL)
        expect(root.get_by_test_id("hero-style-button")).to_have_attribute("href", "/style/fit-check/")
        for index, video_id in enumerate(FEATURED_IDS):
            link = root.locator(VIDEO_SLEEVES).get_by_test_id(f"video-card-{index}")
            expect(link).to_have_attribute("href", f"https://www.youtube.com/watch?v={video_id}")
        for href in ARTIST_GUIDES:
            link = root.locator(f'#main-navigation a[href="{href}"]')
            expect(link).to_have_count(1)
            expect(link).to_be_visible()
        root.locator("#about h2").scroll_into_view_if_needed()
        page.wait_for_function(READABLE, arg="#about h2")
        fragments = root.locator('#main-navigation a[href^="#"]').evaluate_all(
            "(links) => links.map(link => !!document.getElementById(link.hash.slice(1)))"
        )
        assert fragments and all(fragments), "A navigation target is missing from the initial HTML"
        return links


def check_width(page):
    # A newly navigated guide can expose its heading before the responsive CSS
    # arrives. At that point the product images still use their printed widths.
    page.wait_for_function("""() => Array.from(document.querySelectorAll('link[rel~="stylesheet"]'))
        .every(link => link.sheet !== null)""")
    width, content = page.evaluate(
        "() => [document.documentElement.clientWidth, document.documentElement.scrollWidth]"
    )
    assert content <= width, f"{page.url} extends {content - width}px beyond the {width}px viewport"


def check_video_sleeves(page, width):
    gallery = page.locator("section#videos.video-sleeves")
    track = gallery.locator("#video-sleeves-track")
    cards = track.locator("a.sleeve-card")
    controls = gallery.locator(".sleeve-controls")
    track.scroll_into_view_if_needed()
    expect(cards).to_have_count(len(FEATURED_IDS))
    expect(page.locator('iframe[src*="youtube"]')).to_have_count(0)
    if width >= 900:
        assert track.evaluate("el => el.scrollWidth <= el.clientWidth + 1")
        expect(controls).to_be_hidden()
        return

    previous = controls.get_by_role("button", name="Previous video")
    following = controls.get_by_role("button", name="Next video")
    expect(previous).to_be_disabled()
    expect(following).to_be_enabled()
    assert track.evaluate("el => ['x', 'inline'].includes(getComputedStyle(el).scrollSnapType.split(' ')[0])")

    # A sleeve must actually come into frame; button state alone cannot establish that.
    def wait_for_card(index):
        page.wait_for_function("""index => {
            const track = document.querySelector('#video-sleeves-track');
            const card = track.querySelectorAll('a.sleeve-card')[index].getBoundingClientRect();
            const bounds = track.getBoundingClientRect();
            return card.left >= bounds.left - 2 && card.right <= bounds.right + 2;
        }""", arg=index)

    wait_for_card(0)
    following.click()
    wait_for_card(1)
    expect(previous).to_be_enabled()
    expect(following).to_be_enabled()
    # Move the native scroller independently, as when a fan swipes to the last card.
    track.evaluate("el => el.scrollTo({left: el.scrollWidth, behavior: 'instant'})")
    wait_for_card(2)
    expect(following).to_be_disabled()
    previous.click()
    wait_for_card(1)
    expect(following).to_be_enabled()

    card = cards.nth(1)
    expect(page.locator('iframe[src*="youtube"]')).to_have_count(0)
    card.press("Enter")
    dialog = page.get_by_role("dialog", name="FACHADI")
    expect(dialog).to_be_visible()
    watch_url = f"https://www.youtube.com/watch?v={FEATURED_IDS[1]}"
    expect(dialog.get_by_test_id("video-modal-youtube-link")).to_have_attribute("href", watch_url)
    player = urlsplit(dialog.locator("iframe").get_attribute("src"))
    assert (player.netloc, player.path) == ("www.youtube-nocookie.com", f"/embed/{FEATURED_IDS[1]}")
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(card).to_be_focused()
    previous.click()
    wait_for_card(0)
    expect(previous).to_be_disabled()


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
            for href in ARTIST_GUIDES:
                link = nav.locator(f'a[href="{href}"]')
                expect(link).to_have_count(1)
                expect(link).to_be_visible()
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

            if width <= 390 or width >= 900:
                page.route("https://www.youtube-nocookie.com/embed/**",
                           lambda route: route.fulfill(content_type="text/html", body="<title>Player fixture</title>"))
                check_video_sleeves(page, width)
            if width in (390, 1440):
                page.locator("#videos").screenshot(path=out / f"video-sleeves-{width}.png")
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
