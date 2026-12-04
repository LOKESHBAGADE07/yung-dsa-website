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
