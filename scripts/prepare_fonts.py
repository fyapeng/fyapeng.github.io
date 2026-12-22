"""Build disjoint Yozai WOFF2 subsets from Astro output, including collapsed text."""
from io import BytesIO
import hashlib
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen

from fontTools import subset
from fontTools.ttLib import TTFont

URL = "https://github.com/lxgw/yozai-font/releases/download/v0.868/Yozai-Medium.ttf"
SHA = "05f50f252b45197d0d6148a4abc3e37c7cd4cfdf03c955b57c25d53d924f835f"
SOURCE = Path(".astro/font-cache/Yozai-Medium.ttf")
MARKER = re.compile(r'<meta name="pen-fonts" content="(en|zh)"\s*/?>')


def prepare_source():
    if SOURCE.exists() and hashlib.sha256(SOURCE.read_bytes()).hexdigest() == SHA:
        return
    with urlopen(URL, timeout=90) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != SHA:
        raise ValueError("Unexpected Yozai source checksum")
    SOURCE.parent.mkdir(parents=True, exist_ok=True)
    SOURCE.write_bytes(data)


class PageText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = 0
        self.details = self.summary = False
        self.visible, self.hidden = set(), set()

    def handle_starttag(self, tag, attrs):
        if tag in ("head", "style", "script"):
            self.skip += 1
        if tag == "details":
            self.details = True
        if tag == "summary":
            self.summary = True

    def handle_endtag(self, tag):
        if tag in ("head", "style", "script"):
            self.skip -= 1
        if tag == "details":
            self.details = False
        if tag == "summary":
            self.summary = False

    def handle_data(self, data):
        if not self.skip:
            target = self.hidden if self.details and not self.summary else self.visible
            target.update(ord(c) for c in data if not c.isspace())


def write_subset(folder, key, codes):
    font = TTFont(SOURCE, recalcTimestamp=False)
    missing = codes - font.getBestCmap().keys()
    if missing:
        raise ValueError("Missing glyphs in Yozai: " + "".join(map(chr, sorted(missing))))
    options = subset.Options()
    options.name_IDs = options.name_languages = ["*"]
    options.drop_tables += ["feat", "morx"]
    builder = subset.Subsetter(options=options)
    builder.populate(unicodes=codes)
    builder.subset(font)
    font.flavor = "woff2"
    stream = BytesIO()
    font.save(stream)
    data = stream.getvalue()
    if not codes.issubset(TTFont(BytesIO(data)).getBestCmap()):
        raise ValueError("Incomplete subset: " + key)
    name = f"pen-{key}-{hashlib.sha256(data).hexdigest()[:10]}.woff2"
    (folder / name).write_bytes(data)
    print(name, len(codes), "characters,", len(data), "bytes")
    return "/fonts/pen/" + name


def build(dist):
    folder = dist / "fonts/pen"
    used = set(TTFont(next(folder.glob("comic-regular-*.woff2"))).getBestCmap())
    groups = {"shared": set(map(ord, "、，。—‐-")), "chinese": set(), "abstracts": set()}
    pages = {}
    for path in sorted(dist.rglob("*.html")):
        html = path.read_text(encoding="utf-8")
        marker = MARKER.search(html)
        if not marker:
            continue
        zh = marker[1] == "zh"
        pages[path] = (html, zh)
        text = PageText()
        text.feed(html)
        text.close()
        groups["chinese" if zh else "shared"].update(text.visible)
        groups["abstracts" if zh else "shared"].update(text.hidden)
    for path in ("index.html", "research/index.html", "zh/index.html", "404.html"):
        if dist / path not in pages:
            raise ValueError("Missing font marker: " + path)
    sheets, urls = {}, {}
    for key, chars in groups.items():
        codes = chars - used
        if not codes:
            continue
        used.update(codes)
        urls[key] = write_subset(folder, key, codes)
        ranges = ",".join(f"U+{n:X}" for n in sorted(codes))
        sheets[key] = ("@font-face{font-family:Yozai;src:url('" + urls[key] +
                       "') format('woff2');font-display:swap;unicode-range:" + ranges + "}")
    for path, (html, zh) in pages.items():
        keys = list(sheets) if zh else ["shared"]
        tags = "".join(f'<link rel="preload" as="font" type="font/woff2" href="{urls[k]}" crossorigin="anonymous">'
                       for k in keys if k != "abstracts")
        tags += "<style>" + "".join(sheets[k] for k in keys) + "</style>"
        path.write_text(MARKER.sub(tags, html), encoding="utf-8")


if __name__ == "__main__":
    prepare_source()
    if sys.argv[1] != "--dev":
        build(Path(sys.argv[1]))
