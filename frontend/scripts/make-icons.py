"""Crop the ribbon C from the reversed logo (never redrawn) and export the mark and favicons."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
logo = Image.open(root / "public/brand/logo-reversed.png").convert("RGBA")
w, h = logo.size
px = logo.load()

def saturated(r, g, b, a):
    hi, lo = max(r, g, b), min(r, g, b)
    return a > 32 and hi > 0 and (hi - lo) / hi > 0.35

# the C is the first run of saturated columns from the left; the ivory letters are near-grey
cols = [any(saturated(*px[x, y]) for y in range(0, h, 2)) for x in range(w)]
start = cols.index(True)
end = next(x for x in range(start, w) if not cols[x])

mark = logo.crop((0, 0, end, h))
mp = mark.load()
for y in range(h):
    for x in range(end):
        r, g, b, a = mp[x, y]
        if a and not saturated(r, g, b, 255):
            mp[x, y] = (r, g, b, 0)  # drop ivory letter pixels inside the crop box
mark = mark.crop(mark.getbbox())

side = max(mark.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))

square.resize((512, 512), Image.LANCZOS).save(root / "public/brand/c-mark.png")
square.resize((192, 192), Image.LANCZOS).save(root / "public/icon-192.png")
square.resize((32, 32), Image.LANCZOS).save(root / "public/favicon.png")
print("C spans x", start, "to", end, "mark size", mark.size)
