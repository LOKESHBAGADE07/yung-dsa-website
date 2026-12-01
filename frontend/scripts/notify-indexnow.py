"""Notify IndexNow after new or updated canonical pages reach production."""
import json
import os
import subprocess
import time
from datetime import datetime
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen
from xml.etree import ElementTree
from zoneinfo import ZoneInfo

ORIGIN = "https://yungdsa.com"
SITEMAP = "frontend/public/sitemap.xml"
WORKFLOW = ".github/workflows/indexnow.yml"
KEY_FILE = Path("frontend/public/9b85e73bb4584756b69800d28e75ea95.txt")
NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def pages(xml):
    result = {}
    for entry in ElementTree.fromstring(xml).findall("sm:url", NS):
        url = entry.findtext("sm:loc", namespaces=NS)
        if not url or not url.startswith(ORIGIN + "/"):
            raise ValueError("Unexpected host in the production sitemap")
        result[url] = entry.findtext("sm:lastmod", namespaces=NS) or ""
    return result


def published_content(url):
    with urlopen(url, timeout=12) as response:
        if response.geturl() != url:
            raise ValueError("Unexpected production redirect")
        return response.read()


def select_updates(current, before, requested):
    if requested:
        if requested not in current:
            raise ValueError("Requested URL is absent from the production sitemap")
        return [requested]
    # On installation, announce just today's changes. Later pushes use the sitemap diff.
    prior_workflow = subprocess.run(
        ["git", "cat-file", "-e", f"{before}:{WORKFLOW}"], stderr=subprocess.DEVNULL
    )
    if prior_workflow.returncode:
        today = datetime.now(ZoneInfo("Asia/Kolkata")).date().isoformat()
        return [url for url, date in current.items() if date[:10] == today]
    previous = pages(subprocess.check_output(["git", "show", f"{before}:{SITEMAP}"]))
    return [url for url, date in current.items() if url not in previous or previous[url] != date]


def main():
    xml = Path(SITEMAP).read_bytes()
    urls = select_updates(pages(xml), os.environ["PREVIOUS_COMMIT"], os.environ["REQUESTED_PAGE"])
    if not urls:
        print("No new or updated sitemap entries.")
        return
    key = KEY_FILE.read_text(encoding="utf-8").strip()
    deadline = time.monotonic() + 180
    while True:
        try:
            live_xml = published_content(ORIGIN + "/sitemap.xml")
            live_key = published_content(ORIGIN + "/" + KEY_FILE.name).decode().strip()
            if live_key == key and pages(live_xml) == pages(xml):
                break
        except URLError:
            pass  # Production can briefly return a 404 during the first deployment.
        if time.monotonic() >= deadline:
            raise RuntimeError("Production did not match this sitemap and key before the timeout.")
        time.sleep(10)
    payload = {"host": "yungdsa.com", "key": key, "urlList": urls}
    request = Request("https://api.indexnow.org/indexnow", data=json.dumps(payload).encode(),
                      headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
    with urlopen(request, timeout=30) as response:
        if response.status not in (200, 202):
            raise RuntimeError(f"Unexpected IndexNow status {response.status}")
        print(f"IndexNow HTTP {response.status} for {len(urls)} URLs", *urls, sep="\n")


if __name__ == "__main__":
    main()
