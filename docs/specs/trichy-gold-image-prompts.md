# Trichy Gold — Home Page Image Generation Prompts

Copy-paste-ready ChatGPT (DALL·E) prompts for every individual image on the Trichy Gold
home page. One prompt per image slot. Source of truth for sizes is
[`IMAGE_SPECS`](../../src/components/ImageSpecSheet.tsx); content labels come from
[`TrichyGoldHomePage.tsx`](../../src/components/TrichyGoldHomePage.tsx).

## Visual reference

The look-and-feel target is the approved home-page mock in
[`docs/reference/trichy-gold-home-reference.png`](../reference/trichy-gold-home-reference.png).

> **Use the reference for background colour and overall visual aspect ONLY.** Every size, aspect
> ratio, crop and layout below comes from **our** spec (`IMAGE_SPECS` / the home-page template),
> **not** the reference. Do not resize or re-crop to match the mock.

What the reference tells us about backgrounds: they are consistently **warm and light** — creamy
ivory, champagne and soft warm-greige — with a warm golden glow, **not** cool lilac. Violet shows
up only as an *accent*: the models' silk drapes, the dark "Invest in Gold" panel, the footer, and
small props. Backgrounds stay warm and luminous throughout.

**Important:** the reference only fixes the **background colour tone** (warm cream/ivory) — it does
**not** mean every image is a quiet product still. Storytelling sections (Explore Collections,
Personas, Wedding, Trio banners, Gifting) must be **lively, colourful and festive with real
people**; see "Two image moods" below.

---

## Brand palette — "Warm Bloom"

Warm, luminous, cream-based backgrounds (as in the reference), with the brand violet and jewel
tones carried by drapes, gold and small accents so colour stays **rich and subtle** rather than
loud.

| Role | Name | Hex |
| --- | --- | --- |
| Brand primary (accent) | Royal Violet | `#5A2E86` |
| Depth / shadow / text / dark panels | Deep Amethyst | `#2E1D46` |
| Metal | Antique Gold | `#C9A24B` |
| Metal highlight | Champagne Gold | `#E8CE8B` |
| **Primary light background** | Champagne Cream | `#F7F1E4` |
| **Primary light background** | Soft Ivory | `#FBF9F4` |
| **Primary light background** | Warm Greige | `#EDE6DA` |
| Floral accent | Blossom White | `#FBF3F4` |
| Whisper accent (sparingly) | Lilac Mist | `#ECE4F6` |
| Jewel accent (warm) | Rose Blush | `#E7A9BE` |
| Jewel accent (green) | Emerald | `#2F7D6B` |
| Jewel accent (cool) | Sapphire | `#3D4E8C` |
| Festive accent | Marigold Amber | `#E39A3B` |

**Usage rule of thumb:** background = one of the three **warm lights** (Champagne Cream / Soft
Ivory / Warm Greige) with a warm golden glow; jewellery = gold; one jewel-tone (violet, rose,
emerald or sapphire) carried by the model's outfit or a soft prop; everything else neutral. Lilac
Mist is a *whisper* only, never a full backdrop. No dark/black backdrops except the single "Invest
in Gold" panel texture (§15), which is intentionally dark violet for overlaid white text.

---

## Two image moods

The page mixes **two** deliberate moods. Pick the right one per slot:

1. **Clean & warm (product mood)** — single hero product on a calm warm-cream backdrop, soft golden
   light. Used for slots that must read as catalogue product: **Category icons (§2), the Feature
   product shots (§3 bangles/earrings/rings), Wedding product shots (§8), Trust icons (§13), the
   Invest phone (§14)**, and any pure still-life.

2. **Lively & festive (lifestyle mood)** — **real people**, joyful expressions, a **celebratory
   festival atmosphere** and **rich, colourful** styling: vibrant silk sarees/lehengas (violet,
   rose, emerald, sapphire, marigold, ruby), festive props (diyas, marigold garlands, fairy lights,
   rangoli, gift boxes), warm bokeh. Used for the storytelling slots: **Explore Collections (§4),
   Personas (§5), Wedding banner (§7), Trio banners (§9), and Gift tiles (§10)**. Backgrounds still
   stay **warm and luminous** (not dark), but the *scene itself is colourful and full of life* — do
   **not** make these plain product-on-cream stills. Keep the noted text-safe zone soft/low-detail.

> Rule of thumb: if a slot tells a lifestyle story (collection, persona, gifting, wedding, trio),
> show **lively people celebrating in colourful festive dress**. If it's a catalogue product, keep
> it clean and warm.

---

## How to use

1. **Generate one prompt at a time.** Paste the full prompt (the house-style block is already
   baked into each one) into ChatGPT / DALL·E.
2. **Generate at** the size noted in each entry, then **crop** down to the **Web target** ratio.
   ChatGPT only outputs three canvas sizes, so we always generate the nearest one and crop.
3. **Web target** = the final ratio/pixels the site actually uses (≈2× for retina). Match the
   **ratio** first — the layout scales fluidly, so ratio matters more than exact pixels.
4. **Format matters:**
   - **JPG** = full-bleed photography (fills the frame).
   - **PNG (transparent)** = cut-out subject on a transparent background (category icons, trust
     icons, phone mockup). Ask ChatGPT for "on a plain white background, isolated subject,
     no shadow" and remove the background after, or request a transparent PNG directly.
5. **Text-safe zones:** where noted, keep the marked third/edge **clean, soft and low-detail**
   (an unbusy wash of the light background) so the website's overlaid heading/button stays readable.

---

## House style (already included in every prompt)

> Bright, airy South-Indian fine-jewellery editorial in the "Warm Bloom" palette. Authentic 22K
> yellow-gold jewellery, BIS-hallmark quality, intricate temple/antique craftsmanship. **Warm,
> luminous, cream-based backgrounds** — Champagne Cream `#F7F1E4`, Soft Ivory `#FBF9F4` or Warm
> Greige `#EDE6DA`, lit with a soft warm golden glow (never cool/lilac backdrops). Colour accents
> drawn from jewel tones: Royal Violet `#5A2E86`, Rose Blush `#E7A9BE`, Emerald `#2F7D6B`,
> Sapphire `#3D4E8C`, with Antique Gold `#C9A24B`. Rich yet subtle, high-end catalog realism, soft
> diffused daylight with a warm golden touch, shallow depth of field, ultra-detailed, photorealistic.

---

## ChatGPT size cheatsheet

ChatGPT/DALL·E only outputs **three** canvas sizes. Pick by orientation, then crop:

| Your web target orientation | Generate at | Then crop to |
| --- | --- | --- |
| Square (1:1) | `1024×1024` | 1:1 (no crop) |
| Portrait (4:5, 3:4, 9:8, 11:10, 9:19.5) | `1024×1536` | your target ratio |
| Landscape (5:2, 7:2, 21:8, 20:9, 16:9, 3:2, 5:3, 8:5, 4:3) | `1536×1024` | your target ratio |

**Extreme ratios** (5:2, 7:2, 21:8, 20:9, 9:19.5): keep the subject in the central band and leave
generous margin on the crop axis so nothing important is lost. For banners with overlaid text,
keep the noted third clean and light.

---

## 1 · Hero Banner (×1)

**Hero Banner** — Web target **5:2 · 2560×1024** (desktop) / **4:5 · 1080×1350** (mobile) — JPG —
Generate at `1536×1024`, crop to 5:2 (also generate a `1024×1536` mobile variant cropped to 4:5).

> [house style] Editorial luxury photograph of a poised Indian woman in an elegant **Royal Violet
> `#5A2E86` silk saree** wearing an ornate 22K gold necklace, matching earrings and bracelet. Bright
> airy setting with a warm **Champagne Cream** backdrop and gentle golden daylight with soft golden
> bokeh. Place the model on the RIGHT third of the frame; keep the LEFT third a clean,
> softly-blurred warm cream wash as a text-safe zone. Rich yet subtle, ultra-detailed.

---

## 2 · Shop by Category icons (×6)

**Category Icon** — Web target **1:1 · 320×320** (desktop) / **240×240** (mobile) — **PNG,
transparent** — Generate at `1024×1024`, isolated subject on plain white, remove background.
Consistent framing across all six: single hero product, centred, same scale, soft top-down gold
light, subtle shadow beneath, no props.

- **Rings** — > [house style] A single 22K gold ring with a small diamond, standing upright, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.
- **Earrings** — > [house style] A single pair of 22K gold jhumka earrings, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.
- **Necklaces** — > [house style] A single ornate 22K gold necklace displayed in a graceful arc, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.
- **Bangles** — > [house style] A stack of two or three 22K gold bangles with fine engraving, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.
- **Chains** — > [house style] A single 22K gold chain arranged in a neat loop, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.
- **Mangalsutra** — > [house style] A single traditional 22K gold mangalsutra with black-bead detailing and a gold pendant, isolated on a plain white background, centred, studio product shot, soft reflection, ultra-detailed. Cut-out ready.

---

## 3 · Feature Grid (×4)

- **Feature — Portrait · "The Signature Edit"** — Web target **9:8 · 1080×960** (desktop) /
  **1:1 · 1080×1080** (mobile) — JPG — Generate at `1024×1536`, crop to 9:8.
  > [house style] Editorial fashion photograph of an elegant Indian model in a rich **Emerald `#2F7D6B`** outfit wearing a bold signature 22K gold necklace set, three-quarter framing, soft golden daylight, luminous Champagne Cream background, shallow depth of field, ultra-detailed. Leave the lower area a clean light wash for an overlaid title.

- **Feature — Bangles (wide) · "Stunning Bangles"** — Web target **7:2 · 1680×480** (desktop) /
  **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 7:2 (keep bangles centred).
  > [house style] Close-up product photograph of an arm adorned with a stack of intricate 22K gold bangles, arm sweeping across the frame, warm golden light glinting on the gold, soft Warm Greige background, ultra-detailed, shallow depth of field. Keep the bangles within the central band for a wide crop.

- **Feature — Earrings · "Stunning Earrings"** — Web target **5:3 · 800×480** (desktop) /
  **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 5:3.
  > [house style] Product photograph of a pair of ornate 22K gold earrings on a soft Champagne Cream-and-gold surface, warm directional daylight, shallow depth of field, ultra-detailed, elegant catalog styling.

- **Feature — Rings · "Sleek Rings"** — Web target **5:3 · 800×480** (desktop) /
  **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 5:3.
  > [house style] Product photograph of two sleek 22K gold rings, one with a small diamond, arranged on a soft Soft Ivory surface with a whisper of Rose Blush, warm directional daylight, shallow depth of field, ultra-detailed.

---

## 4 · Explore Collections (×4)

> **Lifestyle mood (§4):** show **lively people in colourful, festive dress** wearing the
> jewellery — celebratory expressions, warm festive glow — on warm cream/ivory backgrounds. Not
> plain product stills.

- **Collection — Turkish (tall) · "Turkish Collection"** — Web target **5:4 · 1320×1040**
  (desktop) / **3:4 · 1080×1440** (mobile) — JPG — Generate at `1024×1536`, crop to 5:4.
  > [house style] Joyful editorial photograph of a radiant Indian woman in a vivid **Sapphire `#3D4E8C`** silk saree wearing an elaborate gold choker in a fusion Turkish-inspired design, "a blend of tradition and elegance", festive celebratory mood with soft golden fairy-light bokeh, warm Champagne Cream background, shallow depth of field, ultra-detailed. Keep the lower-left a clean light wash for an overlaid label.

- **Collection — Heritage (wide) · "Heritage Collection"** — Web target **21:8 · 1320×504**
  (desktop) / **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 21:8 (subject centred).
  > [house style] Wide festive editorial of two elegant Indian women in rich **Marigold Amber** and **Emerald `#2F7D6B`** silks laughing together, layered antique-finish 22K gold heritage jewellery — long haram, minnu and coin necklaces — "timeless designs, priceless legacy", warm festive golden light with marigold garlands blurred behind on a soft Champagne Cream setting, ultra-detailed. Keep the subjects within the central band for an extra-wide crop.

- **Collection — Kerala (small) · "Kerala Collection"** — Web target **5:4 · 660×528** (desktop) /
  **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 5:4.
  > [house style] Warm festive portrait of a smiling Kerala woman in a classic **cream-and-gold kasavu saree** wearing a traditional 22K gold mangalsutra / minnu, "rooted in golden tradition", celebratory Onam-style mood with jasmine flowers in her hair, warm golden daylight, luminous Soft Ivory background, shallow depth of field, ultra-detailed.

- **Collection — Kolkata (small) · "Kolkata Collection"** — Web target **5:4 · 660×528** (desktop) /
  **16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to 5:4.
  > [house style] Warm festive portrait of a joyful Bengali woman in a vivid **red-and-white Durga-Puja saree** wearing a handcrafted 22K gold mangalyam thali with fine Bengali-inspired filigree, "handcrafted beauty", festive celebratory mood with soft golden bokeh, warm golden daylight, warm Champagne Cream background, shallow depth of field, ultra-detailed.

---

## 5 · Jewellery for Everyone — Personas (×3)

**Persona** — Web target **11:10 · 660×600** (desktop) / **16:9 · 1080×608** (mobile) — JPG —
Generate at `1024×1536`, crop to 11:10.

- **Womens** — > [house style] Lifestyle portrait of an elegant Indian woman in a soft **Royal Violet** drape wearing delicate everyday 22K gold jewellery, bright natural daylight, luminous Warm Greige background, genuine relaxed expression, ultra-detailed.
- **Mens** — > [house style] Lifestyle portrait of a well-dressed Indian man in a crisp light outfit wearing a subtle 22K gold chain and a classic gold watch, bright soft daylight, airy Champagne Cream background, confident relaxed expression, ultra-detailed.
- **Kids** — > [house style] Warm lifestyle portrait of a happy Indian child wearing tiny delicate 22K gold jewellery (small studs / thin bangle), soft bright daylight, gentle Soft Ivory background, joyful expression, ultra-detailed.

---

## 6 · Bespoke — Full-width Hero Banner (×1)

> **Note:** the bespoke section is a **full-width hero banner** (not a 3:2 split). This matches the
> `bespoke` entry in `IMAGE_SPECS`.

**Bespoke Hero Banner** — Web target **≈5:1 full-width** (desktop, e.g. 2560×512) /
**16:9 · 1080×608** (mobile) — JPG — Generate at `1536×1024`, crop to the wide banner ratio.

> [house style] Wide cinematic banner photograph of a bespoke 22K gold name pendant in Tamil script resting in an open premium gift box, alongside jeweller's design sketches and loose gemstones, warm golden light, soft Champagne Cream-to-Soft Ivory gradient background. Keep the pendant and box on the RIGHT; leave the LEFT third a clean, light text-safe zone for a heading and button. Ultra-detailed, luxury catalog realism.

---

## 7 · Wedding — Row Banner (×1)

**Wedding Row Banner** — Web target **4:3 · 1340×1000** (desktop) / **3:2 · 1080×720** (mobile) —
JPG — Generate at `1024×1536`, crop to 4:3.

> [house style] Rich bridal editorial photograph of a South-Indian bride wearing complete temple bridal jewellery — layered gold haram, choker, and coin necklaces with Lakshmi motifs — in a **Royal Violet** bridal drape against a bright, softly-lit Champagne Cream background, luminous golden daylight, ultra-detailed. Keep the LEFT side a clean light wash as a text-safe zone for a heading and Explore button.

---

## 8 · Wedding — Product Shots (×3)

**Wedding Product Shot** — Web target **4:5 · 800×1000** — JPG (fills the card, cover crop) —
Generate at `1024×1536`, crop to 4:5.

> **Cards fill the frame:** these images are shown with `object-fit: cover`, so the **subject
> should fill the frame with minimal background** (no floating product on a large empty backdrop).

- **Bridal Temple Choker** (22KT Gold, Temple Style) — > [house style] Close-up product photograph of an ornate 22K gold temple-style bridal choker with Lakshmi motifs and fine granulation, the choker filling most of the frame, warm golden key light, soft Champagne Cream background, ultra-detailed, luxury catalog realism.
- **Heritage Layered Haram** (22KT Gold, Multi-layer) — > [house style] Close-up product photograph of a multi-layered 22K gold heritage haram necklace draped elegantly and filling the frame, warm golden light, soft Champagne Cream background, ultra-detailed, luxury catalog realism.
- **Mangalyam Thali** (22KT Gold, Handcrafted) — > [house style] Close-up product photograph of a handcrafted 22K gold mangalyam thali chain and pendant filling the frame, warm golden light, luminous Soft Ivory background, ultra-detailed, luxury catalog realism.

---

## 9 · Trio Banners (×3) — human ad images

> **These are now tall, portrait ad cards with people** (the cards were heightened to showcase
> models). Each is a lifestyle advertising image of a model, shot so the subject fills the frame.

**Trio Banner** — Web target **4:5 · 900×1120** (desktop) / **4:5 · 1080×1350** (mobile) — JPG —
Generate at `1024×1536`, crop to 4:5. Keep the LEFT (or lower) area a clean light wash as a
text-safe zone for the overlaid label + "Shop Now".

- **Everyday Essential** — > [house style] Vertical lifestyle advertising portrait of a smiling Indian woman in a soft **Rose Blush** kurta wearing delicate everyday 22K gold pieces (thin chain, small studs, a slim bangle), "timeless pieces for your everyday shine", bright natural daylight, airy Warm Greige background. Model framed head-to-mid-torso, filling the frame; keep the left/lower area a clean light wash for overlaid text. Ultra-detailed, editorial ad realism.
- **Statement Styles** — > [house style] Vertical lifestyle advertising portrait of a striking Indian woman in a bold **Royal Violet** outfit wearing a statement 22K gold cocktail ring and chunky earrings, "bold designs that define you", confident pose, soft dramatic daylight, luminous Champagne Cream background. Model filling the frame; keep the left/lower area clean for overlaid text. Ultra-detailed, editorial ad realism.
- **Everyday Light Luxury** — > [house style] Vertical lifestyle advertising portrait of a graceful Indian woman in a light **Emerald `#2F7D6B`** outfit wearing feather-light thin 22K gold chains and studs, "feather light for every day", airy bright daylight, Soft Ivory background. Model filling the frame; keep the left/lower area a clean light wash for overlaid text. Ultra-detailed, editorial ad realism.

---

## 10 · Gift Tiles (×4) — human ad images

> **These are now tall, portrait ad cards with people** (the cards were heightened to showcase
> models). Each is a warm gifting-moment lifestyle image with a person, subject filling the frame.

**Gift Tile** — Web target **3:4 · 810×1080** (desktop & mobile) — JPG — Generate at `1024×1536`,
crop to 3:4. Keep the LEFT (or lower) area a clean light wash as a text-safe zone for the
overlaid label.

> **Lifestyle mood (§10):** festive, colourful, full-of-life gifting moments with **real people
> celebrating** — vibrant outfits, warm festive props (gift boxes, ribbons, diyas, fairy lights),
> genuine joy — over warm cream/ivory backgrounds.

- **Birthday Sparkles** — > [house style] Vertical festive lifestyle ad portrait of a joyful Indian woman in a bright **Rose Blush** outfit laughing as she opens a colourful wrapped gift box with a ribbon, wearing dainty 22K gold drop earrings, "the gift of joy", celebratory party mood with soft golden fairy-light bokeh and a few colourful balloons blurred behind, airy Champagne Cream background. Subject filling the frame; keep the left/lower area clean for overlaid text. Ultra-detailed, editorial ad realism.
- **Love That Stands** — > [house style] Vertical festive lifestyle ad portrait of a happy couple celebrating, a woman in a vivid **Emerald `#2F7D6B`** saree wearing a 22K gold bangle being gifted by her partner, "the test of time", warm celebratory mood with soft golden bokeh and blurred fairy lights, luminous Champagne Cream background. Subjects filling the frame; keep the left/lower area clean for overlaid text. Ultra-detailed, editorial ad realism.
- **Anniversary Gold** — > [house style] Vertical festive lifestyle ad portrait of an elegant mature Indian couple celebrating an anniversary, the woman in a rich **Sapphire `#3D4E8C`** saree wearing a 22K gold diamond pendant, warm joyful mood with a small cake or flowers and soft golden bokeh, "celebrate the milestones", warm golden daylight, Soft Ivory background. Subjects filling the frame; keep the left/lower area clean for overlaid text. Ultra-detailed, editorial ad realism.
- **Festive Treasures** — > [house style] Vertical festive lifestyle ad portrait of a radiant Indian woman in a vibrant **Marigold Amber** festive saree wearing a traditional 22K gold thali pendant, glowing diyas, marigold garlands and rangoli colours around her, "auspicious gifting picks", warm festive Diwali mood, bright Champagne Cream background. Subject filling the frame; keep the left/lower area clean for overlaid text. Ultra-detailed, editorial ad realism.

---

## 11 · Virtual Shopping (×1)

**Virtual Shopping** — Web target **3:2 · 1280×854** (desktop) / **3:2 · 1080×720** (mobile) — JPG —
Generate at `1536×1024`, crop to 3:2.

> [house style] Bright lifestyle photograph of a friendly Indian jewellery advisor on a live video call, holding up a 22K gold necklace to the camera in an airy, softly-lit boutique, laptop / ring-light hinted in frame, welcoming expression, luminous warm Champagne Cream ambience, shallow depth of field, ultra-detailed.

---

## 12 · Instagram Reel Thumbs (×2)

**Instagram Reel Thumb** — Web target **1:1 · 400×400** — JPG (video poster) — Generate at
`1024×1024`, no crop. Give the two a cohesive social-reel look.

- **Reel 1** — > [house style] Vertical-reel-style square thumbnail of a hand modelling a modern 22K gold mangalsutra, bright airy light, subtle motion feel, warm Champagne Cream background, social-media aesthetic, ultra-detailed.
- **Reel 2** — > [house style] Vertical-reel-style square thumbnail of a close-up of a 22K gold temple choker being styled on a model, bright airy light, subtle motion feel, Champagne Cream background, social-media aesthetic, ultra-detailed.

---

## 13 · Trust Signal Icons (×8)

**Trust Signal Icon** — Web target **1:1 · 160×160** (desktop) / **120×120** (mobile) —
**PNG / SVG, transparent** — Generate at `1024×1024`, single-colour, remove background.
Keep all eight **visually consistent**: one thin gold line icon, colour `#C9A24B`, centred,
transparent background, no text, matching stroke weight and padding.

> Base: [house style, but flat] Minimal single-colour line icon in gold `#C9A24B`, thin uniform
> stroke, centred, on a transparent background, no text, no shadow, consistent icon set style. Icon subject:

- **BIS Hallmarked** — a hallmark / certification seal with a small checkmark.
- **Bill Certified** — a receipt / invoice with a checkmark.
- **Lifetime Exchange** — two circular arrows forming an exchange loop.
- **Free & Insured Shipping** — a delivery truck.
- **Secure Payments** — a shield with a checkmark.
- **Easy Returns** — a curved return arrow.
- **Dedicated Support** — a headset.
- **Transparent Pricing** — a price tag.

---

## 14 · Invest in Gold — Phone Mockup (×1)

**Invest App Mockup / Phone** — Web target **9:19.5 · 1080×2340** — **PNG, transparent** —
Generate at `1024×1536`, crop to 9:19.5, remove background.

> [house style] A modern smartphone shown straight-on, isolated on a transparent background, displaying a clean gold-savings app UI: a warm cream-and-gold interface with a "Gold Savings Plan" balance card, a small gold-rate chart, and a gold "Buy Gold" button. Sharp UI, realistic phone frame, soft screen glow, no hands, cut-out ready.

---

## 15 · Invest in Gold — Panel Background (×1)

> **Exception to the light-background rule.** It sits behind the "Invest in Gold" panel with a
> dark overlay and light copy on top, so it must read as an **ambient dark texture**, not a hero
> subject.

**Invest Panel Background** — Web target **≈3:2 landscape** (desktop, e.g. 1280×854) — JPG —
Generate at `1536×1024`, crop to fill. Keep it **dark and low-contrast** so overlaid white text
stays readable; leave the LEFT side calm as the text-safe zone.

> [house style, but dark] Dark ambient background texture of softly-lit 22K gold bars, coins and blurred gold jewellery arranged out of focus, deep amethyst `#2E1D46`-to-black gradient with a violet cast, warm golden glow from one side, heavy shallow depth of field, no distinct focal subject. Intentionally dark and moody so light text can overlay it; keep the LEFT half darkest and calm. Ultra-detailed, luxury ambience.

---

### Image count

43 images total: Hero 1 · Category icons 6 · Feature grid 4 · Collections 4 · Personas 3 ·
Bespoke banner 1 · Wedding banner 1 · Wedding products 3 · Trio 3 · Gift 4 · Virtual 1 ·
Instagram 2 · Trust icons 8 · Invest phone 1 · Invest panel background 1.
