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


def check_v2(browser, base):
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
