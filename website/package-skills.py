"""Build deterministic, self-contained Studio downloads from the checked-out catalog."""
import json
import re
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

site = Path(__file__).resolve().parent
root = site.parent
downloads = root / "docs" / "downloads"
downloads.mkdir(exist_ok=True)
data = json.loads((root / "docs/explorer-data.json").read_text())
report = {}
for item in data["skills"]:
    slug = item["slug"]
    folder = root / "skills" / slug
    text = (folder / "SKILL.md").read_text()
    _, meta, body = text.split("---", 2)
    version = re.search(r"^  version: (.+)$", meta, re.M)
    if (not re.fullmatch(r"[a-z0-9-]+", slug) or f"name: {slug}" not in meta.splitlines()
            or not re.search(r"^description: \S", meta, re.M)
            or not version or version[1].strip("'\"") != item["version"]
            or len(item["refs"]) != item["refCount"]
            or {r["file"] for r in item["refs"]} != {f.name for f in (folder/"references").glob("*.md")}):
        raise ValueError(f"Check metadata or references for {slug}")
    files = [folder/"SKILL.md", *sorted((folder/"references").glob("*.md"))]
    if slug == "webflow-development":
        files.extend([folder/"agents/openai.yaml",folder/"assets/icon.svg"])
    if {p for p in folder.rglob("*") if p.is_file()} != set(files):
        raise ValueError(f"Review additional files for {slug} before packaging")
    with ZipFile(downloads / f"{slug}.zip", "w") as archive:
        for path in files:
            if path.is_symlink() or not path.resolve().is_relative_to(folder.resolve()):
                raise ValueError(path)
            info = ZipInfo(path.relative_to(folder.parent).as_posix())
            info.external_attr = 0o100644 << 16
            archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED)
    date = subprocess.check_output(["git","log","-1","--format=%cs","--",f"skills/{slug}"], cwd=root, text=True).strip()
    report[slug] = {"version":item["version"], "guides":item["refCount"], "updated":date,
                    "chars":len(text), "headings":len(re.findall(r"^## ", text, re.M))}
    item["markdown"] = body.lstrip("\n")
    item["frontmatter"] = text.removesuffix(item["markdown"])
(root/"docs/explorer-data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",",":")))
(site/"quality.json").write_text(json.dumps(report,indent=2)+"\n")
print(f"Packaged and checked {len(report)} skills")
