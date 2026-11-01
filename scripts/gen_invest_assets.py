#!/usr/bin/env python3
"""Generate the Invest-panel assets to Shameem's spec.

- bg-desktop.jpg  3:2  1280x854   (dark ambient gold texture, left text-safe)
- bg-mobile.jpg   3:2  1080x720   (same treatment, re-centred for narrow panel)
- app-mockup.png  9:19.5 540x1170 (dark gold-savings app screen for the phone frame)
"""
import math
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "images", "invest")
os.makedirs(OUT, exist_ok=True)

GOLD = (201, 162, 75)          # #C9A24B brand gold
GOLD_HI = (240, 214, 150)
BASE_DARK = (18, 12, 6)        # near-black warm


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


LIGHT_BASE = (246, 240, 229)   # soft ivory, matches the white sibling tiles
LIGHT_GLOW = (233, 211, 166)   # muted warm gold


def make_bg(w, h, glow_cx, out_path):
    """Light ivory base with a soft warm-gold glow on the phone side; the left
    stays clean/light so dark overlaid copy reads well and it harmonises with
    the white review/instagram tiles beside it."""
    # Build a small gradient then upscale for smooth, cheap ambience.
    sw, sh = 160, int(160 * h / w)
    small = Image.new("RGB", (sw, sh))
    px = small.load()
    gx, gy = glow_cx * sw, 0.5 * sh
    maxd = math.hypot(sw, sh)
    for y in range(sh):
        for x in range(sw):
            d = math.hypot(x - gx, y - gy) / maxd
            glow = max(0.0, 1.0 - d * 1.7)       # radial falloff around glow centre
            glow = glow ** 1.5
            # keep the left clean so the heading/copy stay legible
            left_safe = min(1.0, (x / sw) / 0.5)
            glow *= (0.2 + 0.8 * left_safe) * 0.55   # overall subtle
            col = lerp(LIGHT_BASE, LIGHT_GLOW, glow)
            px[x, y] = col
    img = small.resize((w, h), Image.BICUBIC)

    # Very soft gold bokeh on the glow side.
    bok = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bok)
    spots = [
        (0.82, 0.32, 70, 42), (0.70, 0.60, 48, 34), (0.90, 0.64, 55, 30),
        (0.76, 0.20, 34, 36), (0.88, 0.46, 40, 34),
    ]
    for cx, cy, r, a in spots:
        x0, y0 = cx * w, cy * h
        bd.ellipse([x0 - r, y0 - r, x0 + r, y0 + r], fill=(243, 224, 184) + (a,))
    bok = bok.filter(ImageFilter.GaussianBlur(34))
    img = Image.alpha_composite(img.convert("RGBA"), bok).convert("RGB")

    # Feather the edges toward a slightly warmer ivory (no dark vignette).
    vig = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([-w * 0.3, -h * 0.3, w * 1.3, h * 1.3], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(120))
    edge = Image.new("RGB", (w, h), (238, 230, 216))
    img = Image.composite(img, edge, vig)

    img.save(out_path, "JPEG", quality=90)
    print("wrote", out_path, img.size)


def _font(size, bold=False):
    # Helvetica Neue carries the ₹ glyph (Arial does not). Index 1 = Bold.
    hn = "/System/Library/Fonts/HelveticaNeue.ttc"
    try:
        return ImageFont.truetype(hn, size, index=1 if bold else 0)
    except Exception:
        pass
    for p in ["/System/Library/Fonts/Geneva.ttf",
              "/System/Library/Fonts/Kohinoor.ttc"]:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()


def make_app(out_path):
    """Dark gold-savings app screen, 9:19.5 (540x1170)."""
    w, h = 540, 1170
    img = Image.new("RGB", (w, h), (20, 14, 8))
    d = ImageDraw.Draw(img)
    # subtle top-to-bottom gradient
    for y in range(h):
        t = y / h
        d.line([(0, y), (w, y)], fill=lerp((26, 18, 10), (14, 10, 6), t))

    pad = 42
    # status bar
    d.text((pad, 34), "9:41", font=_font(26, True), fill=(235, 225, 205))
    d.ellipse([w - 70, 34, w - 54, 50], fill=(235, 225, 205))
    # header
    d.text((pad, 92), "Trichy Gold", font=_font(30, True), fill=GOLD_HI)
    d.text((pad, 130), "Gold Savings Plan", font=_font(22), fill=(190, 178, 155))

    # balance card
    cy0 = 188
    d.rounded_rectangle([pad, cy0, w - pad, cy0 + 236], radius=28,
                        fill=(36, 26, 14), outline=GOLD, width=2)
    d.text((pad + 28, cy0 + 28), "Portfolio value", font=_font(20), fill=(188, 176, 150))
    d.text((pad + 28, cy0 + 60), "\u20b9 2,48,500", font=_font(52, True), fill=GOLD_HI)
    d.text((pad + 28, cy0 + 128), "48.20 g  \u00b7  22KT", font=_font(24), fill=(210, 198, 170))
    d.rounded_rectangle([pad + 28, cy0 + 176, w - pad - 28, cy0 + 200], radius=12,
                        fill=(60, 44, 24))
    d.rounded_rectangle([pad + 28, cy0 + 176, pad + 28 + 268, cy0 + 200], radius=12,
                        fill=GOLD)
    d.text((pad + 28, cy0 + 208), "72% toward next 10g milestone",
           font=_font(17), fill=(180, 168, 142))

    # mini monthly-growth bars
    by0 = cy0 + 300
    d.text((pad, by0), "Monthly growth", font=_font(22, True), fill=(220, 208, 182))
    bars = [0.35, 0.5, 0.42, 0.68, 0.6, 0.82, 0.95]
    bw, gap = 42, 18
    bx = pad
    base = by0 + 190
    for i, v in enumerate(bars):
        bh = int(150 * v)
        c = GOLD if i == len(bars) - 1 else (92, 68, 36)
        d.rounded_rectangle([bx, base - bh, bx + bw, base], radius=8, fill=c)
        bx += bw + gap

    # instalment CTA rows
    ry = base + 54
    for label, val in [("Add to plan", "Monthly \u20b9 5,000"),
                       ("Buy gold now", "Live rate \u20b9 7,412/g")]:
        d.rounded_rectangle([pad, ry, w - pad, ry + 74], radius=18, fill=(34, 24, 13))
        d.text((pad + 24, ry + 16), label, font=_font(23, True), fill=GOLD_HI)
        d.text((pad + 24, ry + 44), val, font=_font(18), fill=(186, 174, 148))
        d.ellipse([w - pad - 48, ry + 22, w - pad - 18, ry + 52], fill=GOLD)
        ry += 90

    # bottom tab bar + home indicator to fill the lower screen
    tb = h - 108
    d.line([(0, tb), (w, tb)], fill=(52, 38, 20), width=1)
    tabs = ["Home", "Plan", "Rates", "Profile"]
    tw = w / len(tabs)
    for i, label in enumerate(tabs):
        cx = tw * i + tw / 2
        active = i == 0
        col = GOLD_HI if active else (120, 104, 78)
        d.ellipse([cx - 11, tb + 24, cx + 11, tb + 46], outline=col, width=3)
        f = _font(18, active)
        bb = d.textbbox((0, 0), label, font=f)
        d.text((cx - (bb[2] - bb[0]) / 2, tb + 54), label, font=f, fill=col)
    d.rounded_rectangle([w / 2 - 70, h - 20, w / 2 + 70, h - 12], radius=4,
                        fill=(90, 74, 48))

    img.save(out_path, "PNG")
    print("wrote", out_path, img.size)


if __name__ == "__main__":
    make_bg(1280, 854, 0.72, os.path.join(OUT, "bg-desktop.jpg"))
    make_bg(1080, 720, 0.62, os.path.join(OUT, "bg-mobile.jpg"))
    make_app(os.path.join(OUT, "app-mockup.png"))
