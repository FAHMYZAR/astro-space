"""Build a portable HTML from the local assets and JavaScript modules."""
import base64
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"

def read(name):
    return (ROOT / name).read_text(encoding="utf-8")

def strip_module_syntax(code):
    code = re.sub(r'^import\s+\{[^}]*\}\s+from\s+["\'][^"\']+["\'];?\s*', '', code, flags=re.MULTILINE)
    return re.sub(r"^export (?=function )", "", code, flags=re.MULTILINE)

def script(text):
    return "<script>\n" + text.replace("</script", "<\\/script") + "\n</script>"

def build():
    atlas = {}
    for path in sorted((ROOT / "assets/textures").iterdir()):
        mime = {".png": "image/png", ".webp": "image/webp"}.get(path.suffix)
        if mime:
            encoded = base64.b64encode(path.read_bytes()).decode("ascii")
            atlas[path.stem] = f"data:{mime};base64,{encoded}"
    bundled = ["const atlas = " + json.dumps(atlas, separators=(",", ":")) + ";",
               "function imageUrl(key) { return atlas[key]; }"]
    for name in ("surfaces", "solar-system", "deep-sky", "labels", "app"):
        bundled.append(strip_module_syntax(read(f"src/{name}.js")))
    main = "(() => {\n'use strict';\n" + "\n\n".join(bundled) + "\n})();"
    html = read("index.html")
    elements = {
        '<script src="vendor/three.min.js"></script>': script(read("vendor/three.min.js")),
        '<link rel="stylesheet" href="src/styles.css">': "<style>\n" + read("src/styles.css") + "\n</style>",
        '<script type="module" src="src/app.js"></script>': script(main),
    }
    for element, embedded in elements.items():
        if element not in html:
            raise ValueError(f"Missing expected entry in index.html: {element}")
        html = html.replace(element, embedded, 1)
    DIST.mkdir(exist_ok=True)
    output = DIST / "Astro-Space-v1.1.1.html"
    output.write_text(html, encoding="utf-8")
    print(output)

if __name__ == "__main__":
    build()
