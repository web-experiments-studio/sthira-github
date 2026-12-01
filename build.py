"""Wrap src/template.html into a standalone index.html (doctype, head, viewport)."""
import pathlib, sys
root = pathlib.Path(__file__).parent
frag = (root / "src" / "template.html").read_text(encoding="utf-8")
head_end = frag.index("</style>") + len("</style>")
head = frag[:head_end].replace(
    '<meta name="claude:viewport-fit-sides" content="cover">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">')
body = frag[head_end:]
page = ('<!doctype html>\n<html lang="en">\n<head>\n' + head + '\n</head>\n<body>' + body + '\n</body>\n</html>\n')
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page, encoding="utf-8")
print("wrote", out, len(page), "bytes")
