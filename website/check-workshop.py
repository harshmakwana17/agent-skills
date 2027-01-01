"""Run against the local Pages build without calling third-party services."""
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
docs = root / "docs"
catalog = json.loads((docs / "explorer-data.json").read_text())
report = json.loads((root / "website/quality.json").read_text())

for skill in catalog["skills"]:
    slug = skill["slug"]
    source = root / "skills" / slug
    assert report[slug]["guides"] == skill["refCount"]
    assert report[slug]["version"] == skill["version"]
    assert skill["frontmatter"] + skill["markdown"] == (source / "SKILL.md").read_text()
    with ZipFile(docs / "downloads" / f"{slug}.zip") as archive:
        files = {f.relative_to(source.parent).as_posix(): f.read_bytes()
                 for f in source.rglob("*") if f.is_file()}
        assert {key: archive.read(key) for key in archive.namelist()} == files, slug


def serve(route):
    url = urlsplit(route.request.url)
    if url.netloc != "localhost":
        return route.abort()
    asset = docs / url.path.lstrip("/")
    if asset.is_dir():
        asset /= "index.html"
    return route.fulfill(path=asset)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    for width in (390, 1366):
        page = browser.new_page(viewport={"width": width, "height": 870},
                                permissions=["clipboard-read", "clipboard-write"], reduced_motion="reduce")
        page.set_default_timeout(5000)
        page.route("**/*", serve)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto("http://localhost/")
        page.wait_for_selector("#blueprint")
        assert page.evaluate("document.body.scrollWidth") == width
        assert "Snapshot" in page.inner_text(".git-stats")
        page.click(".layer-tabs button:last-child")
        assert "DBG-001" in page.inner_text(".stack-art")
        assert page.locator('#production .phases button').count() == 4
        for step in range(4):
            page.locator('#production .phases button').nth(step).click()
            assert page.locator('#production .phases button').nth(step).get_attribute('aria-pressed')=='true'
        page.click('.workflow-use')
        assert page.locator('.flow-list li').count()==4
        page.click("#inside button:text('Code changes')")
        page.click("#playground button:text('Keyboard access')")
        page.click("#playground button:text('Before')")
        assert '<div' in page.inner_text("#playground pre")
        page.click("#inside button:text('Live demo')")
        page.click("#production .phases button:last-child")
        assert page.locator("#production .prompt-copy").count() == 1
        page.click("button[aria-controls=examples]")
        choices = page.locator(".console-map .ck-pill")
        assert choices.count() == 5
        for choice in choices.all():
            choice.click()
            page.click(".trace-node:last-child")
            assert "5 OF 5" in page.inner_text("#examples .ck-kicker").upper()
        page.click("#examples .ck-orange")
        assert page.locator(".flow-list li").count() == 5
        page.click("#skill-graph button:text('Map')")
        if page.locator(".map-domain").first.is_visible():
            page.locator(".map-domain").nth(1).click()
        else:
            page.click(".map-mobile .picker")
            page.get_by_role("option").nth(1).click()
        page.click("#skill-graph button:text('Skill DNA')")
        assert page.locator(".profile-row").count() == 3
        assert "Product Management" in page.inner_text("#skill-dna")
        page.click("#skill-dna button:text('Connections')")
        page.locator(".pairs-graph button").first.click()
        picked = page.inner_text(".hub")
        page.click("#skill-graph button:text('3D Galaxy')")
        assert picked in page.inner_text(".map-shell")
        page.fill("#templates input", "readme")
        page.click("#resources button:text('Prompts')")
        page.fill("#prompts textarea", "Audit my checkout")
        assert "Audit my checkout" in page.inner_text(".prompt-out")
        page.click("#resources button:text('Templates')")
        assert page.input_value("#templates input") == "readme"
        page.click(".question button")
        assert page.get_attribute(".question button","aria-expanded") == "true"
        page.click(".question button")
        assert not page.evaluate("Array.from(document.querySelectorAll('a[href^=\"#\"]')).filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)")
        assert page.locator("main > section").count() == 10
        assert page.locator("#compare,#guides,#updates,#command-center,.history,.checks,.cost-panel,footer a[download]").count()==0
        page.click('button[aria-label="Next simulation step"]')
        assert "Step 2" in page.text_content(".plan-simulator"), page.inner_text(".plan-simulator")
        page.click(".lab-console button:text('Share')")
        def copied():
            page.click(".share-panel button")
            page.wait_for_selector('.share-panel button:text("Copied")')
            return page.evaluate("navigator.clipboard.readText()")
        link = copied()
        assert "&brief=" not in link
        page.check(".share-panel input")
        shared = copied()
        assert "&brief=" in shared
        other = browser.new_page(reduced_motion="reduce")
        other.set_default_timeout(5000)
        other.route("**/*", serve)
        other.goto(shared)
        other.wait_for_selector(".flow-list li")
        assert other.input_value("#blueprint textarea") == page.input_value("#blueprint textarea")
        assert other.inner_text(".flow-list") == page.inner_text(".flow-list")
        other.goto(link)
        other.wait_for_function("document.querySelector('#blueprint textarea').value.startsWith('Shared workflow')")
        other.goto("http://localhost/#blueprint?skills=bad,debugging,debugging,technical-seo&tool=cursor")
        other.wait_for_function("document.querySelectorAll('.flow-list li').length===2")
        other.click(".ck-tray a:first-child")
        assert "--tool cursor" in other.inner_text(".command code")
        def verify_pack(selector):
            with other.expect_download() as pending:
                other.click(selector)
            with ZipFile(pending.value.path()) as archive:
                expected = {f.relative_to(root / "skills").as_posix(): f.read_bytes()
                            for slug in ["debugging", "technical-seo"]
                            for f in (root / "skills" / slug).rglob("*") if f.is_file()}
                assert {key: archive.read(key) for key in archive.namelist()} == expected
        verify_pack('.ck-tray button:text("Download skill pack")')
        other.click(".ck-tray a:last-child")
        verify_pack('button:text("Download skill pack")')
        other.close()
        assert page.locator(".kit-picker button").first.is_visible()
        assert page.locator(".phase-strip button span").all_text_contents() == list("12345")
        with page.expect_download() as pending:
            page.click(".kit-bottom .ck-btn")
        with ZipFile(pending.value.path()) as archive:
            assert len([p for p in archive.namelist() if p.endswith("/SKILL.md")]) == page.locator('.kit-list [aria-pressed=true]').count()
        page.click(".kit-picker button:first-child")
        page.click(".kit-list button:nth-child(2)")
        assert "authentication-authorization" not in page.inner_text(".command code")
        page.click(".kit-list button:nth-child(2)")
        assert "authentication-authorization" in page.inner_text(".command code")
        assert "saas-development" in page.inner_text(".command code")
        page.fill("#blueprint textarea", "Build a SaaS app with payments and login")
        page.click("#blueprint button[type=submit]")
        page.click('[aria-label="Move Product Management down"]')
        page.click('[aria-label="Remove Product Management"]')
        page.click(".tool-matrix button:nth-child(1) >> text=Claude Code")
        page.click(".ck-tray a:first-child")
        command = page.inner_text(".command code")
        assert "product-management" not in command
        assert "third-party-integration" in command
        assert "--tool claude" in command
        page.click(".ck-tray a:last-child")
        page.wait_for_selector(".personal-library")
        assert command in page.inner_text(".view-stage")
        page.fill(".save-stack input", "My project")
        page.click(".save-stack button")
        page.goto("http://localhost/studio/#skill/debugging")
        page.click('button:has-text("☆ Favorite")')
        page.click('button:has-text("Raw Markdown")')
        assert "name: debugging" in page.inner_text(".view-stage pre")
        page.goto("http://localhost/studio/#ref/debugging/evaluation.md")
        page.wait_for_selector('.view-stage :text("DBG-001")')
        page.goto("http://localhost/studio/#composer")
        page.reload()
        workspace = page.inner_text(".personal-library")
        assert "My project" in workspace and workspace.count("Debugging") == 2
        assert not errors, errors
        page.close()
    browser.close()
print(f"Verified {len(report)} archives, raw sources and both workspace layouts.")
