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
            sample.writeframes(bytes([128]) * 64000)
        page.route("https://audio-ssl.itunes.apple.com/**", lambda route: route.fulfill(
            content_type="audio/wav", body=clip.getvalue()))
        preview = station.get_by_role("button", name="Play 30s preview · Hood Talk")
        preview.focus()
        page.keyboard.press("Enter")
        expect(station).to_have_attribute("data-playing", "true")
        station.get_by_role("button", name="Pause preview · Hood Talk").click()
        expect(station.locator("audio")).to_have_js_property("paused", True)
        expect(station).to_have_attribute("data-playing", "false")
    page.route("https://www.youtube-nocookie.com/embed/**", lambda route: route.fulfill(
        content_type="text/html", body="<title>Official player test</title>"))
    station.get_by_role("button", name="Play full video").click()
    frame = station.locator("iframe")
    expect(frame).to_be_visible()
    assert "/embed/D72IGt5CYl4?autoplay=1" in frame.get_attribute("src")
    station.get_by_role("button", name="Close video").click()
    expect(frame).to_have_count(0)


def check_v2(browser, base):
    for width in (320, 1440):
        with browser.new_context(viewport={"width": width, "height": 850}) as context:
            page = context.new_page()
            page.goto(base + "/v2/", wait_until="domcontentloaded")
            cards = page.locator("#gallery .record-link")
            expect(cards).to_have_count(6)
            expect(cards.first).to_have_attribute("href", "https://www.youtube.com/watch?v=D72IGt5CYl4")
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
                const asset = new Image();
                asset.src = image.currentSrc || image.src;
                await asset.decode();
                const sleeve = image.closest("[data-record-print]");
                const neighbour = image.closest("section").querySelector("img[src$='modus-operandi-800.webp']").closest("[data-record-print]");
                const sameSize = Math.abs(sleeve.offsetHeight - neighbour.offsetHeight) <= 1;
                return asset.naturalWidth === 1280 && asset.naturalHeight === 720 &&
                    getComputedStyle(image).objectFit === 'contain' && sameSize &&
                    image.clientWidth / sleeve.clientWidth > 0.93 &&
                    Math.abs(image.clientHeight - image.clientWidth * 9 / 16) <= 1 &&
                    getComputedStyle(sleeve, '::before').backgroundImage.includes('toaster-soundtrack.webp');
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
            expect(page).to_have_url(base + "/v2/#gallery")
            expect(page.locator("#gallery section").first).to_be_in_viewport()
            if width == 320:
                selector = page.get_by_role("button", name="Fachadi", exact=True)
                selector.click()
                expect(selector).to_have_attribute("aria-current", "true")
            menu.click()
            page.locator("ul a[href='#about']").filter(visible=True).first.click()
            expect(page).to_have_url(base + "/v2/#about")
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
            page.goto(base + "/v2/")
            expect(page.locator("#plain h1")).to_have_text("Yung DSA")
            expect(page.locator("#plain footer")).to_contain_text("AI-assisted fan artwork")
            expect(page.locator("#plain .plain-record")).to_have_count(6)
            expect(page.locator("#plain .plain-origin h2")).to_contain_text("Straight Outta Yerwada")
            expect(page.locator("#plain a[href='/bigg-boss-20/#episode-87-rap']")).to_be_visible()
            expect(page.locator("#motion > *")).to_have_count(0)
            if options.get("java_script_enabled") is False:
                expect(page.locator("#radio [data-radio-toggle]")).to_have_attribute(
                    "href", "https://www.youtube.com/watch?v=D72IGt5CYl4")
            else:
                check_radio(page)
