#!/usr/bin/env python3
"""Pre-deploy static integrity check for the portfolio site."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "index.html",
    "404.html",
    ".nojekyll",
    "robots.txt",
    "sitemap.xml",
    "Curriculum Vitae-RizkyAryendiGumilang.pdf",
    "assets/css/style.css",
    "assets/js/main.js",
]


def main() -> int:
    errors: list[str] = []

    for rel in REQUIRED_FILES:
        path = ROOT / rel
        if not path.exists():
            errors.append(f"Missing required file: {rel}")

    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    page_404 = (ROOT / "404.html").read_text(encoding="utf-8")
    style_css = (ROOT / "assets/css/style.css").read_text(encoding="utf-8")
    main_js = (ROOT / "assets/js/main.js").read_text(encoding="utf-8")

    if style_css.count("{") != style_css.count("}"):
        errors.append(
            f"Unbalanced CSS braces in assets/css/style.css: "
            f"{{={style_css.count('{')} }}= {style_css.count('}')}"
        )

    for page_name, content in [("index.html", index_html), ("404.html", page_404)]:
        for match in re.finditer(r'(?:href|src)="([^"]+)"', content):
            target = match.group(1)
            if (
                target.startswith(("http://", "https://", "mailto:", "tel:", "#", "/#"))
                or target == "/"
                or "${" in target
            ):
                continue
            rel = target.lstrip("./").split("#", 1)[0].replace("%20", " ")
            if not rel:
                continue
            if not (ROOT / rel).exists():
                errors.append(f"Broken local reference in {page_name}: {target}")

        for match in re.finditer(r'<a\b[^>]*target="_blank"[^>]*>', content):
            if "noopener" not in match.group(0):
                errors.append(f'Missing rel="noopener" in {page_name}: {match.group(0)}')

    for match in re.finditer(r'["\'](\./assets/[^"\']+)["\']', main_js):
        rel = match.group(1).lstrip("./").replace("%20", " ")
        if not (ROOT / rel).exists():
            errors.append(f"Broken local reference in assets/js/main.js: {match.group(1)}")

    cert_titles = [
        re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m).replace("&amp;", "&")).strip()
        for m in re.findall(
            r'<h3[^>]*class="certificate_title"[^>]*>([\s\S]*?)</h3>', index_html
        )
    ]
    map_block = main_js.split("const categoryMap = {", 1)[1].split("};", 1)[0]
    mapped_titles = set(re.findall(r'"([^"]+)":\s*"[^"]+"', map_block))
    for title in cert_titles:
        if title not in mapped_titles:
            errors.append(f"Unmapped certificate title in main.js categoryMap: {title}")

    all_text = "\n".join([index_html, page_404, style_css, main_js])
    for asset in sorted((ROOT / "assets").rglob("*")):
        if asset.is_file() and asset.name not in all_text:
            errors.append(f"Unused asset file: {asset.relative_to(ROOT).as_posix()}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(
        f"OK: verified {len(REQUIRED_FILES)} core files, "
        f"{len(cert_titles)} certificates, CSS braces, links, and assets."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
