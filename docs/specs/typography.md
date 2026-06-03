# Typography Design System Specification

This document defines the typography standards, mappings, and strict implementation rules for the Aurora Design System. All future component development must strictly conform to these specifications to maintain visual consistency across all themes and suites.

---

## 1. Core Font Family Definitions

The design system utilizes two primary typeface families loaded dynamically via Google Fonts:

| Typography Role | Font Family Stack | Source | Key Visual Persona |
| :--- | :--- | :--- | :--- |
| **Luxury Serif** | `"Cormorant Garamond", Georgia, serif` | Google Fonts | Editorial, classic luxury, sophisticated, airy spacing |
| **Modern Sans-Serif** | `"Outfit", -apple-system, BlinkMacSystemFont, sans-serif` | Google Fonts | Geometric, contemporary, high-tech luxury, high legibility |

---

## 2. Theme Typography Mappings

Each theme maps to exactly **one** font family. Mixing font styles (e.g. serif headers with sans-serif buttons) within the same theme is strictly prohibited.

| Theme ID | Suite | Typography Variant | CSS Variable | Fallback Stack |
| :--- | :--- | :--- | :--- | :--- |
| `.theme-ecom-warm` | E-Commerce | **Luxury Serif** | `var(--font-family-cormorant)` | `"Cormorant Garamond", Georgia, serif` |
| `.theme-portfolio-ivory` | Portfolio | **Luxury Serif** | `var(--font-family-cormorant)` | `"Cormorant Garamond", Georgia, serif` |
| `.theme-ecom-onyx` | E-Commerce | **Modern Sans-Serif** | `var(--font-family-outfit)` | `"Outfit", sans-serif` |
| `.theme-portfolio-frosty` | Portfolio | **Modern Sans-Serif** | `var(--font-family-outfit)` | `"Outfit", sans-serif` |

---

## 3. Element & Component Specifications

All typography-bearing components are styled via CSS classes defined in `base.css` and mapped to `var(--font-family-theme)`.

| Component / Element | CSS Class | Weight | Size / Line-Height | Visual Attributes |
| :--- | :--- | :--- | :--- | :--- |
| **Gallery Title** | `.gallery-title` | `500` | `2.25rem` / standard | Uppercase, `0.04em` letter-spacing |
| **Gallery Subtitle** | `.gallery-subtitle` | `600` | `0.75rem` / standard | Uppercase, `0.15em` letter-spacing |
| **Collection Card Title** | `.card-collection-title` | `500` | `1.5rem` / `1.25` | `0.02em` letter-spacing, accent on hover |
| **Product Card Title (Ecom)** | `.card-product-title` | `500` | `1.0625rem` / `1.3` | 1-line clamp |
| **Product Card Title (Portfolio)** | `.suite-portfolio .card-product-title` | `500` | `1rem` / `1.3` | 1-line clamp, more editorial |
| **Product Card Subtitle** | `.card-product-subtitle` | `400` | `0.8125rem` / `1.4` | 1-line clamp, secondary muted |
| **Product Card Price (Ecom)** | `.card-product-price` | `600` | `1.125rem` / standard | Theme accent color, bold |
| **Product Card Price (Portfolio)** | `.suite-portfolio .card-product-price` | `500` | `1rem` / standard | Theme accent color, lighter weight |
| **Badge Pill (Ecom)** | `.card-badge-pill` | `500` | `0.75rem` / standard | Sentence case, white on dark glass |
| **Badge Pill (Portfolio)** | `.suite-portfolio .card-badge-pill` | `600` | `0.7rem` / standard | Uppercase, `0.05em` tracking, accent color |
| **Badge Circle** | `.card-badge-circle` | `700` | `0.875rem` / standard | Centered value, circular |
| **Button Text** | `.btn-base` | `500` | Height-dependent / standard | Transform/tracking set per suite |

---

## 4. CSS Variable Architecture

```
@theme
├── --font-family-outfit       "Outfit", sans-serif          (never use in components directly)
└── --font-family-cormorant    "Cormorant Garamond", Georgia, serif   (never use in components directly)

:root
└── --font-family-theme        var(--font-family-outfit)     (DEFAULT fallback — override per theme)

.theme-ecom-warm, .theme-portfolio-ivory
└── --font-family-theme        var(--font-family-cormorant)  (serif override)

.theme-ecom-onyx, .theme-portfolio-frosty
└── --font-family-theme        var(--font-family-outfit)     (sans-serif, same as root default)
```

---

## 5. Developer Typography Rules (Strict Policy)

### Rule 1 — Use the Abstract Variable Only
Never hardcode a specific font family inside component CSS. Always use `var(--font-family-theme)`.

```css
/* ✅ CORRECT */
.my-component-title {
  font-family: var(--font-family-theme);
}

/* ❌ INCORRECT — breaks theme switching */
.my-component-title {
  font-family: var(--font-family-outfit);
  /* or */
  font-family: "Cormorant Garamond", Georgia, serif;
}
```

### Rule 2 — Leverage CSS Inheritance
General elements (paragraphs, spans, labels, anchors) should **not** declare `font-family` — they inherit automatically from the theme wrapper.

```html
<!-- font-family is set once on the theme container and inherited everywhere -->
<div class="theme-ecom-warm">
  <p>Renders in Cormorant Garamond automatically.</p>
</div>
```

### Rule 3 — Override Non-Inheriting Browser Controls
Form inputs and buttons do **not** inherit `font-family` by default in all browsers. Always force inheritance for any new control-type element.

```css
/* In base.css or the component's reset rule */
input, button, select, textarea {
  font-family: inherit;
}
```

### Rule 4 — No New Font Families Without System Update
Introducing a new font (e.g., adding `Inter` or `Playfair Display`) requires:
1. Adding it to the Google Fonts import in `globals.css`.
2. Defining a `--font-family-[name]` token in the `@theme` block of `base.css`.
3. Assigning the new font to a theme or suite via `--font-family-theme`.
4. Updating this specification document.

---

## 6. Responsive Fluid Typography Tokens

The design system uses CSS `clamp()` functions for fluid responsive typography. These tokens ensure text scales smoothly between mobile (320px) and desktop (1440px) viewports while respecting user font-size preferences via `rem` units.

### Token Definitions

| Token | Min | Preferred | Max | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--hero-title-size` | `2.25rem` | `1.75rem + 2vw` | `3.5rem` | Landing page hero titles (largest) |
| `--hero-desc-size` | `1rem` | `0.9375rem + 0.4vw` | `1.125rem` | Landing page hero descriptions |
| `--gallery-title-size` | `1.375rem` | `1.125rem + 1vw` | `1.75rem` | Section/gallery headings (h2 equivalent) |
| `--gallery-subtitle-size` | `1rem` | `0.9375rem + 0.4vw` | `1.125rem` | Section subtitles |
| `--banner-title-size` | `1.25rem` | `1rem + 0.8vw` | `1.5rem` | Banner/card hero titles |
| `--banner-desc-size` | `0.9375rem` | `0.875rem + 0.4vw` | `1.0625rem` | Banner descriptions |
| `--product-title-size` | `0.9375rem` | `0.875rem + 0.25vw` | `1.0625rem` | Product card titles |
| `--product-subtitle-size` | `0.8125rem` | `0.75rem + 0.25vw` | `0.9375rem` | Product card subtitles |
| `--product-price-size` | `1rem` | `0.9375rem + 0.25vw` | `1.125rem` | Product prices |
| `--collection-title-size` | `1rem` | `0.9375rem + 0.3vw` | `1.1875rem` | Collection card titles |
| `--center-banner-title-size` | `1.25rem` | `1rem + 0.8vw` | `1.5rem` | Center banner/timeline card titles |
| `--center-banner-desc-size` | `0.9375rem` | `0.875rem + 0.4vw` | `1.0625rem` | Center banner descriptions |
| `--timeline-nav-label-size` | `0.625rem` | `0.5rem + 0.4vw` | `0.75rem` | Timeline navigation labels |

### Spacing Tokens

| Token | Min | Preferred | Max | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--gallery-header-margin` | `1rem` | `0.5rem + 4vh` | `2.5rem` | Gallery header bottom margin |
| `--gallery-title-margin` | `0.25rem` | `0.125rem + 1.5vh` | `0.75rem` | Gallery title bottom margin |
| `--center-banner-padding` | `1rem` | `0.5rem + 2vw` | `2rem` | Center banner content padding |

### Implementation

```css
/* In base.css :root — Typography Size Tokens */
--hero-title-size: clamp(2.25rem, 1.75rem + 2vw, 3.5rem);
--hero-desc-size: clamp(1rem, 0.9375rem + 0.4vw, 1.125rem);
--gallery-title-size: clamp(1.375rem, 1.125rem + 1vw, 1.75rem);
--gallery-subtitle-size: clamp(1rem, 0.9375rem + 0.4vw, 1.125rem);
--banner-title-size: clamp(1.25rem, 1rem + 0.8vw, 1.5rem);
--banner-desc-size: clamp(0.9375rem, 0.875rem + 0.4vw, 1.0625rem);
--product-title-size: clamp(0.9375rem, 0.875rem + 0.25vw, 1.0625rem);
--product-subtitle-size: clamp(0.8125rem, 0.75rem + 0.25vw, 0.9375rem);
--product-price-size: clamp(1rem, 0.9375rem + 0.25vw, 1.125rem);
--collection-title-size: clamp(1rem, 0.9375rem + 0.3vw, 1.1875rem);
--center-banner-title-size: clamp(1.25rem, 1rem + 0.8vw, 1.5rem);
--center-banner-desc-size: clamp(0.9375rem, 0.875rem + 0.4vw, 1.0625rem);
--timeline-nav-label-size: clamp(0.625rem, 0.5rem + 0.4vw, 0.75rem);

/* Spacing Tokens */
--gallery-header-margin: clamp(1rem, 0.5rem + 4vh, 2.5rem);
--gallery-title-margin: clamp(0.25rem, 0.125rem + 1.5vh, 0.75rem);
--center-banner-padding: clamp(1rem, 0.5rem + 2vw, 2rem);
```

### Usage in Components

```css
/* ✅ CORRECT — use the token variable */
.gallery-title {
  font-size: var(--gallery-title-size);
}

/* ❌ INCORRECT — hardcoded clamp breaks theming */
.gallery-title {
  font-size: clamp(1.5rem, 1.25rem + 1.5vw, 2.25rem);
}
```

---

## 7. Setup & Compilation Reference

**Google Fonts Import** (in `globals.css`):
```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
```

**Base Variable Declaration** (in `base.css`):
```css
@theme {
  --font-family-outfit: var(--font-outfit, "Outfit", sans-serif);
  --font-family-cormorant: "Cormorant Garamond", Georgia, serif;
}

:root {
  /*
    DESIGN SYSTEM CONTRACT: TYPOGRAPHY
    All components must reference var(--font-family-theme) only.
    Theme files override this variable to switch the entire suite's font at once.
  */
  --font-family-theme: var(--font-family-outfit);
  font-family: var(--font-family-theme);
}
```

**Theme Override Example** (in `warm.css` / `ivory.css`):
```css
.theme-ecom-warm, :root {
  --font-family-theme: var(--font-family-cormorant);
  font-family: var(--font-family-theme);
}
```
