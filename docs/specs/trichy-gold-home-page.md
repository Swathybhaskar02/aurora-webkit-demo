# Trichy Gold — Home Page Template

Classic storefront home page (`Templates/TrichyGoldHomePage` in Storybook). Built entirely
from Aurora Webkit tokens + reusable components; responsive across desktop, tablet and mobile.

- **Component:** `src/components/TrichyGoldHomePage.tsx`
- **Styles:** `src/styles/templates/trichy-gold-home-page.css` (tokens in `base.css` under
  _"TRICHY GOLD HOME PAGE TEMPLATE TOKENS"_)
- **Suite / Theme:** designed for `ecom` + `warm`; renders in `onyx` too.
- **Image brief (visual):** `Docs/Image Spec Sheet` story (`src/components/ImageSpecSheet.tsx`)

---

## Layout structure (top → bottom)

1. Announcement ticker (live gold rate)
2. Header — logo · search · Stores / Wishlist / Account / Cart
3. Primary category nav
4. Hero banner
5. Shop by Category (6 circular icons)
6. Feature grid (1 portrait + 1 wide + 2 small)
7. Explore Collections (1 tall + 1 wide + 2 small)
8. Jewellery for Everyone (intro + 3 persona cards)
9. Bespoke — full-width hero banner (`BannerCard variant="hero"`)
10. Wedding — single-row alternating split gallery (`AlternatingSplitGallery`: banner + 3 product cards)
11. Everyday / Statement / Light Luxury banners (3)
12. Find the Perfect Gift (4 tiles)
13. Trust strip (8 signals)
14. Virtual Shopping
15. Bottom row — Reviews · Instagram · Invest
16. Footer

---

## Image dimension spec (share this with the photo / design vendor)

Sizes are **recommended master exports (~2× for retina)**. Match the **aspect ratio** first —
the layout scales fluidly, so ratio matters more than exact pixels. Keep key detail and any
text-safe zones inside the frame.

| # | Container | Qty | Desktop ratio · export | Mobile ratio · export | Format / notes |
|---|-----------|-----|------------------------|-----------------------|----------------|
| 1 | Hero Banner | 1 | 5:2 · 2560×1024 | 4:5 · 1080×1350 | JPG · subject right (desktop) / centre (mobile); left/bottom text-safe zone |
| 2 | Category Icon | 6 | 1:1 · 320×320 | 1:1 · 240×240 | PNG transparent · single product, centred |
| 3 | Feature — Portrait | 1 | 9:8 · 1080×960 | 1:1 · 1080×1080 | JPG · model / lifestyle |
| 4 | Feature — Bangles (wide) | 1 | 7:2 · 1680×480 | 16:9 · 1080×608 | JPG · product, right-weighted |
| 5 | Feature — Earrings / Rings | 2 | 5:3 · 800×480 | 16:9 · 1080×608 | JPG · product |
| 6 | Collection — Turkish (tall) | 1 | 5:4 · 1320×1040 | 3:4 · 1080×1440 | JPG · model / editorial |
| 7 | Collection — Heritage (wide) | 1 | 21:8 · 1320×504 | 16:9 · 1080×608 | JPG · product spread |
| 8 | Collection — Kerala / Kolkata | 2 | 5:4 · 660×528 | 16:9 · 1080×608 | JPG · product / model |
| 9 | Persona — Womens / Mens / Kids | 3 | 11:10 · 660×600 | 16:9 · 1080×608 | JPG · lifestyle |
| 10 | Bespoke — Hero Banner | 1 | 5:1 · 2560×512 | 16:9 · 1080×608 | JPG · full-width hero; subject on right, left text-safe zone |
| 11 | Wedding — Row Banner | 1 | 4:3 · 1340×1000 | 3:2 · 1080×720 | JPG · bridal editorial, left text-safe zone |
| 12 | Wedding — Product Shot | 3 | 4:5 · 800×1000 | 4:5 · 800×1000 | PNG/JPG · single product on clean background |
| 13 | Banner — Everyday / Statement / Light | 3 | 20:9 · 880×400 | 2:1 · 1080×540 | JPG · model, left text-safe zone |
| 14 | Gift Tile | 4 | 8:5 · 660×400 | 6:7 · 640×760 | JPG · gifting theme |
| 15 | Virtual Shopping | 1 | 3:2 · 1280×854 | 3:2 · 1080×720 | JPG · advisor on video call |
| 16 | Instagram Reel Thumb | 2 | 1:1 · 400×400 | 1:1 · 400×400 | JPG / MP4 poster |
| 17 | Trust Signal Icon | 8 | 1:1 · 160×160 | 1:1 · 120×120 | PNG / SVG transparent · single-colour line icon on gold (#C9A24B) |
| 18 | Invest App Mockup / Phone | 1 | 9:19.5 · 1080×2340 | 9:19.5 · 1080×2340 | PNG transparent · phone-frame graphic supplied by design team |
| 19 | Invest — Panel Background | 1 | 3:2 · 1280×854 | 3:2 · 1080×720 | JPG · dark ambient gold texture; keep dark for overlaid text, left text-safe |

**Global delivery guidance**

- Colour space: sRGB. Format: JPG (quality ~80) for photography, PNG-24 for transparent cut-outs.
- Provide the largest listed size; the app downscales responsively.
- Trust-signal icons (#15) and the Invest phone graphic (#16) are now supplied as assets
  (previously code-rendered). Deliver icons as a matched set in one visual style.
- Naming: `home_<container>_<index>.<ext>` (e.g. `home_category_rings.png`, `home_collection_turkish.jpg`, `home_trusticon_hallmark.png`).

> The single source of truth for these numbers lives in `IMAGE_SPECS` inside
> `src/components/ImageSpecSheet.tsx`. Update there and this table together.

---

## Responsive behaviour

- **≥1024px:** full multi-column layout as in the design.
- **768–1024px:** trust strip → 4 columns; "Jewellery for Everyone" and bottom row stack.
- **≤768px:** single-column stacks; category row + primary nav scroll horizontally; hero
  switches to a 4:5 portrait crop with a bottom-anchored readability wash; action labels hide.

## Developer rules

- No hardcoded aesthetic values — everything maps to a token in `base.css` / suite / theme.
- Reuses `Button`, `Footer`, and the `TrichyGold` brand logo; other sections use
  `tg-home-*` classes with the shared `Tile` helper to stay DRY.
- Text-over-image tiles always use the light `--tg-home-tile-text` token over a gradient
  overlay for guaranteed contrast regardless of the photo.
