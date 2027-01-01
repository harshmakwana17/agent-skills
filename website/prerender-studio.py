"""Refresh both Studio entry points from the real renderer using Python Playwright."""
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

docs = Path(__file__).resolve().parents[1] / "docs"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    page = browser.new_page()
    # Serve only the checked-out assets, without running a web server.
    page.route("http://localhost/**", lambda route: route.fulfill(
        path=docs / urlsplit(route.request.url).path.lstrip("/")
    ))
    page.goto("http://localhost/studio/index.html")
    page.wait_for_selector("#main-scroll > .view-stage .bracket-stats", timeout=4000)
    # Hidden tree branches are populated when the live controls take over.
    page.locator(':is([data-open="false"],[data-expanded="false"]) > .tree-children-wrap').evaluate_all(
        "nodes => nodes.forEach(node => node.remove())"
    )
    page.locator(".initial-overview").evaluate_all("els => els.forEach(el => el.classList.remove('initial-overview'))")
    for path in (docs / "studio.html", docs / "studio/index.html"):
        html = path.read_text()
        for region in ("sidebar-scroll", "editor-tabs", "main-scroll"):
            start, end = f"<!-- overview:{region} -->", f"<!-- /overview:{region} -->"
            left = html.index(start) + len(start)
            right = html.index(end, left)
            content = page.locator("#" + region).inner_html()
            html = html[:left] + '\n<div class="overview-preview" inert>' + content + '</div>\n' + html[right:]
        path.write_text(html)
    browser.close()
