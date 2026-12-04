from PIL import Image, ImageDraw

BLUE = (31, 95, 139, 255)
WHITE = (255, 255, 255, 255)
GOLD = (242, 176, 30, 255)


def icon(size, full_bleed=False, scale=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=BLUE)
    else:
        r = int(S * 0.22)
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=r, fill=BLUE)
    # pratbubbla
    k = S * scale
    m = (S - k) / 2
    bw, bh = k * 0.62, k * 0.44
    x0 = m + (k - bw) / 2
    y0 = m + k * 0.16
    rad = bh * 0.34
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=rad, fill=WHITE)
    # svans
    tx = x0 + bw * 0.26
    ty = y0 + bh * 0.86
    d.polygon([(tx, ty), (tx + bw * 0.16, ty), (tx + bw * 0.04, ty + k * 0.14)], fill=WHITE)
    # tre prickar
    cy = y0 + bh / 2
    dr = bh * 0.13
    for i, cx in enumerate([x0 + bw * 0.28, x0 + bw * 0.5, x0 + bw * 0.72]):
        d.ellipse([cx - dr, cy - dr, cx + dr, cy + dr], fill=GOLD if i == 1 else BLUE)
    return im.resize((size, size), Image.LANCZOS)


base = "/opt/data/projects/skolappar-next/kottensager/public/"
icon(512).save(base + "icon-512.png")
icon(192).save(base + "icon-192.png")
icon(48).save(base + "favicon-48.png")
icon(180, full_bleed=True).save(base + "apple-touch-icon.png")
icon(512, scale=0.8).save(base + "icon-maskable-512.png")
icon(192, scale=0.8).save(base + "icon-maskable-192.png")

svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#1F5F8B"/>
  <rect x="19" y="24" width="62" height="40" rx="13" fill="#fff"/>
  <path d="M34 60 L47 60 L38 76 Z" fill="#fff"/>
  <circle cx="36" cy="44" r="5" fill="#1F5F8B"/>
  <circle cx="50" cy="44" r="5" fill="#F2B01E"/>
  <circle cx="64" cy="44" r="5" fill="#1F5F8B"/>
</svg>
'''
open(base + "favicon.svg", "w", encoding="utf-8").write(svg)
print("klart")
