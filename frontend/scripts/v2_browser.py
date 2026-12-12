"""Verify the Webild-style episode guide and its two non-animated entry paths."""
import io
import wave

from playwright.sync_api import expect


def check_radio(page):
    station = page.locator("#radio")
    expect(station).to_have_count(1)
    expect(station.locator("iframe")).to_have_count(0)
    assert station.locator("audio").get_attribute("src") is None
    if page.evaluate("Boolean(document.createElement('audio').canPlayType('audio/mp4'))"):
        # Exercise the real browser audio lifecycle without relying on a remote catalogue.
        clip = io.BytesIO()
        with wave.open(clip, "wb") as sample:
            sample.setparams((1, 1, 8000, 0, "NONE", "uncompressed"))
            sample.writeframes(bytes([128]) * 8000 * 45)
        data = clip.getvalue()

        def serve_clip(route):
            requested = route.request.headers.get("range")
            headers = {"Content-Type": "audio/wav", "Accept-Ranges": "bytes"}
            if not requested:
                route.fulfill(headers=headers, body=data)
                return
            first, last = requested.removeprefix("bytes=").split("-", 1)
            start, stop = int(first), min(int(last or len(data) - 1), len(data) - 1)
            headers["Content-Range"] = f"bytes {start}-{stop}/{len(data)}"
            route.fulfill(status=206, headers=headers, body=data[start:stop + 1])

        page.route("https://audio-ssl.itunes.apple.com/**", serve_clip)
        preview = station.get_by_role("button", name="Play 30s preview · Hood Talk")
        preview.focus()
        page.keyboard.press("Enter")
        expect(station).to_have_attribute("data-playing", "true")
        audio = station.locator("audio")
        cue = float(station.get_attribute("data-start"))
        end = cue + float(station.get_attribute("data-duration"))
        assert cue == 6.2 and end == 36.2
        assert cue <= audio.evaluate("a => a.currentTime") < cue + 2
        audio.evaluate("a => { a.currentTime = 12; }")
        station.get_by_role("button", name="Pause preview · Hood Talk").click()
        expect(audio).to_have_js_property("paused", True)
        expect(station).to_have_attribute("data-playing", "false")
        preview.click()
        expect(station).to_have_attribute("data-playing", "true")
        assert audio.evaluate("a => a.currentTime") >= 12
        audio.evaluate("(a, end) => { a.currentTime = end - 0.2; }", end)
        expect(station.locator(".radio-status")).to_have_text("Preview finished")
        expect(audio).to_have_js_property("paused", True)
        preview.click()
        expect(station).to_have_attribute("data-playing", "true")
        assert cue <= audio.evaluate("a => a.currentTime") < cue + 2
    page.route("https://www.youtube-nocookie.com/embed/**", lambda route: route.fulfill(
        content_type="text/html", body="<title>Official player test</title>"))
    station.get_by_role("button", name="Play full video").click()
    frame = station.locator("iframe")
    expect(frame).to_be_visible()
    assert "/embed/D72IGt5CYl4?autoplay=1" in frame.get_attribute("src")
    assert "start=" not in frame.get_attribute("src")
    expect(station.locator("audio")).to_have_js_property("paused", True)
    station.get_by_role("button", name="Close video").click()
    expect(frame).to_have_count(0)


def check_adaptive_layout(browser, base):
    """Keep the real fan experience on a tall desktop viewport and on rotation."""
    with browser.new_context(viewport={"width": 980, "height": 2060}, has_touch=True) as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(base + "/")
        dock = page.locator("#hero .cover-links")
        expect(dock).to_be_in_viewport(ratio=1)
        expect(page.locator("#gallery button[aria-current]")).to_have_count(6)
        for width, height in [(980, 2060), (1024, 1366)]:
            page.set_viewport_size({"width": width, "height": height})
            page.wait_for_function("""() => {
                const portrait = document.querySelector('#hero .shield-stage > img');
                const dock = document.querySelector('#hero .cover-links');
                if (!portrait?.naturalWidth || !dock) return false;
                const cutout = portrait.getBoundingClientRect();
                const links = dock.getBoundingClientRect();
                return document.documentElement.scrollWidth <= innerWidth &&
                    cutout.bottom >= innerHeight - 2 && cutout.top > 0 &&
                    links.left >= 0 && links.right <= innerWidth && links.bottom <= innerHeight;
            }""", timeout=7000)
        episode = dock.locator('a[href^="/bigg-boss-20/#"]').get_attribute("href")
        expect(dock.get_by_role("link", name="Make a wallpaper")).to_have_attribute("href", "/wallpapers/#make")
        page.get_by_role("button", name="Menu", exact=True).click()
        page.locator("ul a[href='#gallery']").filter(visible=True).first.click()
        for width, height, count in [(1024, 1366, 6), (1366, 1024, 0), (1024, 1366, 6)]:
            page.set_viewport_size({"width": width, "height": height})
            expect(page.locator("#gallery button[aria-current]")).to_have_count(count)
            page.wait_for_function("""() => {
                const gallery = document.querySelector('#gallery section')?.getBoundingClientRect();
                return gallery && gallery.top <= 2 && gallery.bottom >= innerHeight / 2;
            }""", timeout=6000)
            page.wait_for_timeout(350)  # allow the turn and any delayed intro scroll to settle
            assert page.evaluate("""() => !!document.elementFromPoint(innerWidth/2, innerHeight/2)?.closest('#gallery')""")
        page.set_viewport_size({"width": 844, "height": 390})
        page.get_by_role("button", name="Menu", exact=True).click(timeout=4000)
        page.locator("ul a[href='#services']").filter(visible=True).first.click()
        panel = page.locator("#services section > div:first-child h2 + div > div > div").first
        expect(panel).to_be_in_viewport()
        assert panel.evaluate("""item => {
            const [photo, copy] = Array.from(item.children, child => child.getBoundingClientRect());
            return photo.right <= copy.left && copy.width >= innerWidth * .3 && copy.right <= innerWidth;
        }""")
        page.goto(base + episode)
        expect(page.locator("#" + episode.split("#")[1])).to_be_attached()
        assert not errors, errors


def check_wallpaper_and_fallbacks(browser, base):
    with browser.new_context(java_script_enabled=False) as context:
        page = context.new_page()
        page.goto(base + "/wallpapers/#make")
        expect(page.locator("#make [data-composer]")).to_be_hidden()
        expect(page.locator("#make [data-static]")).to_be_visible()
        expect(page.locator(".wallpaper-layout a[download]")).to_be_visible()
    with browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True) as context:
        page = context.new_page()
        requests = []
        page.on("request", lambda request: requests.append(request.url + (request.post_data or "")))
        page.route("https://**/*", lambda route: route.abort())
        # Reproduce a cold font load. Visible controls must respond to the first tap.
        page.add_init_script("""if (location.pathname === '/wallpapers/') {
            const ready = new Promise(resolve => { window.releaseFonts = resolve; });
            const load = document.fonts.load.bind(document.fonts);
            document.fonts.load = (...args) => ready.then(() => load(...args));
        }""")
        page.goto(base + "/wallpapers/#make")
        button = page.locator("#make [data-save]")
        expect(button).to_be_hidden()
        expect(button).to_be_disabled()
        page.evaluate("window.releaseFonts()")
        expect(button).to_be_visible()
        expect(button).to_be_enabled()
        for name, height in [("gold-tall", 3200), ("ice-classic", 2560)]:
            if height == 2560:
                page.locator('#make input[value="ice"]').check()
                page.locator('#make input[value="classic"]').check()
                page.locator("#print-label").fill("TestLabel06")
            with page.expect_download(timeout=7000) as download:
                button.click()
            result = download.value
            assert result.suggested_filename == f"pune-06-{name}.png"
            with result.path().open("rb") as file:
                header = file.read(24)
            assert header[:8] == b"\x89PNG\r\n\x1a\n"
            assert int.from_bytes(header[16:20], "big") == 1440
            assert int.from_bytes(header[20:24], "big") == height
        page.evaluate("""() => Object.defineProperty(navigator, 'clipboard', { value: {
            writeText: async text => { window.copied = text; }
        }})""")
        page.get_by_role("button", name="Copy maker link").click()
        assert page.evaluate("window.copied") == "https://yungdsa.com/wallpapers/#make"
        expect(page.locator("#make a[href='/style/looks/']")).to_be_visible()
        assert not any("testlabel06" in request.lower() for request in requests)
        page.goto(base + "/style/")
        expect(page.locator(".hero-photo img")).to_have_attribute("src", "/v2/assets/sony-portrait-1280.jpg")
        expect(page.locator(".hero-foot a")).to_contain_text("Rolling Stone India")
        page.goto(base + "/style/goggles-sunglasses/")
        card = page.locator(".product-art").first
        card.scroll_into_view_if_needed()
        expect(card.locator("svg")).to_be_visible()
        expect(card).to_contain_text("Photo unavailable")
        page.goto(base + "/style/fit-check/")
        expect(page.locator(".missing-photo .category-sketch").first).to_be_visible()


def check_v2(browser, base):
    check_adaptive_layout(browser, base)
    check_wallpaper_and_fallbacks(browser, base)
    for width in (320, 1440):
        with browser.new_context(viewport={"width": width, "height": 850}) as context:
            page = context.new_page()
            page.goto(base + "/", wait_until="domcontentloaded")
            cards = page.locator("#gallery .record-link")
            expect(cards).to_have_count(6)
            expect(cards.first).to_have_attribute("href", "https://www.youtube.com/watch?v=D72IGt5CYl4")
            featured = page.locator("#hero .hero-release-art")
            expect(featured).to_have_attribute("href", "#radio")
            expect(featured).to_be_in_viewport()
            expect(featured.locator("img")).to_have_attribute("alt", "Hood Talk by Yung DSA, official release artwork")
            assert "hood-talk-" in featured.locator("img").evaluate("img => img.currentSrc")
            expect(page.locator('meta[name=robots][content*="noindex"]')).to_have_count(0)
            portrait = page.locator("#hero .shield-stage > img")
            expect(portrait).to_have_attribute("alt", "Fan artwork of Yung DSA facing the camera in a gold mirrored visor")
            if page.evaluate("Boolean(document.createElement('video').canPlayType('video/mp4'))"):
                film = page.locator("#hero .lens-window video")
                page.get_by_role("button", name="Pause visor video").click()
                expect(film).to_have_js_property("paused", True)
                page.get_by_role("button", name="Play visor video").click()
                expect(film).to_have_js_property("paused", False)
            expect(page.locator(".fan-byline a")).to_have_attribute("href", "https://www.linkedin.com/in/lokeshbagade/")
            expect(page.locator("#about h2")).to_have_text("Straight Outta Yerwada — Pune 06 to the Main Stage")
            expect(page.locator("#about img")).to_have_count(3)
            expect(page.locator("#ragil h2")).to_have_text("Yung Bhau Ragil")
            expect(page.locator("#services a[href='/bigg-boss-20/#episode-86']").first).to_be_attached()
            expect(page.locator("#services a[href='/bigg-boss-20/#episode-87-rap']").first).to_be_attached()
            expect(page.locator("#testimonial a[href='/style/goggles-sunglasses/']").first).to_be_attached()
            for photo in page.locator("#about img, #ragil .ragil-print img").all():
                assert photo.evaluate("""async image => {
                    const asset = new Image();
                    asset.src = image.currentSrc || image.src;
                    await asset.decode();
                    return asset.naturalWidth > 0;
                }""")
            poster = page.locator("#gallery img[src$='goni-mein-paisa.webp']").first
            assert poster.evaluate("""async image => {
                const sleeve = image.closest("[data-record-print]");
                const neighbour = image.closest("section").querySelector("img[src$='modus-operandi-800.webp']").closest("[data-record-print]");
                const insert = image.closest(".record-insert");
                const art = [...insert.querySelectorAll("img")];
                const dimensions = await Promise.all(art.map(async img => {
                    const asset = new Image();
                    asset.src = img.currentSrc || img.src;
                    await asset.decode();
                    return [asset.naturalWidth, asset.naturalHeight];
                }));
                const layers = card => [...card.querySelectorAll(':scope > div[aria-hidden="true"]')];
                return dimensions[0][0] === dimensions[0][1] && dimensions[1].join("/") === "1280/720" &&
                    art.every(img => getComputedStyle(img).objectFit === "contain") &&
                    insert.offsetLeft > 0 && insert.offsetTop > 0 &&
                    insert.offsetTop + insert.offsetHeight < sleeve.clientHeight &&
                    Math.abs(sleeve.offsetHeight - neighbour.offsetHeight) <= 1 &&
                    sleeve.className === neighbour.className && layers(sleeve).length === 6 &&
                    layers(sleeve).every((layer, i) => getComputedStyle(layer).display !== "none" &&
                        layer.style.cssText === layers(neighbour)[i].style.cssText);
            }""")
            if width == 1440:
                panel = page.locator("[data-footer-panel]").bounding_box()
                title = page.locator("[data-footer-copy] h2").bounding_box()
                photo = page.locator("[data-footer-photo]").bounding_box()
                assert panel["x"] + panel["width"] <= title["x"]
                assert title["x"] + title["width"] <= photo["x"]
            menu = page.get_by_role("button", name="Menu", exact=True)
            menu.click()
            page.locator("ul a[href='#gallery']").filter(visible=True).first.click()
            expect(page).to_have_url(base + "/#gallery")
            expect(page.locator("#gallery section").first).to_be_in_viewport()
            if width == 320:
                selector = page.get_by_role("button", name="Fachadi", exact=True)
                selector.click()
                expect(selector).to_have_attribute("aria-current", "true")
            menu.click()
            page.locator("ul a[href='#about']").filter(visible=True).first.click()
            expect(page).to_have_url(base + "/#about")
            if width == 1440:
                # At the anchor, the opening dots have resolved into readable type.
                line = page.locator("#about [data-quote-line]").last
                expect(line).to_have_css("clip-path", "none")
                expect(line).to_be_in_viewport()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            menu.click()
            page.locator("ul a[href='#credits']").filter(visible=True).first.click()
            expect(page.get_by_role("dialog", name="About this guide")).to_be_visible()
            page.get_by_role("button", name="Close credits").click()
            expect(page.get_by_role("dialog")).to_have_count(0)
            menu.click()
            page.locator("ul a[href='#guides']").filter(visible=True).first.click()
            expect(page).to_have_url(base + "/#guides")
            expect(page.locator("#reference-title")).to_be_in_viewport()
            menu.click()
            page.locator("ul a[href='#hero']").filter(visible=True).first.click()
            featured.click()
            expect(page).to_have_url(base + "/#radio")
            expect(page.locator("#radio")).to_be_in_viewport()
            check_radio(page)
            if width == 320:
                footer_photo = page.locator("[data-footer-photo] img")
                expect(footer_photo).to_have_css("object-fit", "contain")
                assert footer_photo.evaluate("img => Math.abs(img.clientWidth - img.clientHeight) <= 1")
            for strip in page.locator("#cta .strip-destination").all():
                assert strip.get_attribute("href")
            if width == 1440:
                strip = page.locator("#cta .strip-destination").nth(2)
                strip.focus()
                expect(strip.locator("img")).to_have_css("object-fit", "contain")
    for options in ({"reduced_motion": "reduce"}, {"java_script_enabled": False}):
        with browser.new_context(**options) as context:
            page = context.new_page()
            page.goto(base + "/")
            expect(page.locator("#plain h1")).to_have_text("Yung DSA")
            featured = page.locator(".plain-featured")
            expect(featured).to_have_attribute("href", "#radio")
            expect(featured.locator("img")).to_have_attribute("src", "/v2/assets/hood-talk-384.webp")
            expect(page.locator("#plain footer")).to_contain_text("AI-assisted fan artwork")
            expect(page.locator("#plain .plain-record")).to_have_count(6)
            expect(page.locator("#plain .plain-origin h2")).to_contain_text("Straight Outta Yerwada")
            expect(page.locator("#plain a[href='/bigg-boss-20/#episode-87-rap']")).to_be_visible()
            expect(page.locator("#motion > *")).to_have_count(0)
            if options.get("java_script_enabled") is False:
                expect(page.locator("#radio [data-radio-toggle]")).to_have_attribute(
                    "href", "https://www.youtube.com/watch?v=D72IGt5CYl4&t=8s")
            else:
                check_radio(page)
