# Design System Specification: Card Components & CardGallery

This document defines the layout structure, visual specifications, CSS class contracts, developer guidelines, and code examples for the `CollectionCard`, `ProductCard`, and `CardGallery` components in the Aurora Webkit.

---

## 1. Suite-Level Configuration

Cards and galleries adapt to E-commerce (`ecom`) and Portfolio (`portfolio`) suites by inheriting custom CSS variables. Both suites share the same base classes but differ in visual appearance through suite-level overrides.

### Button Shape Radii
| Suite | `--btn-border-radius` | Effect on `btn-shape-rounded` |
| :--- | :--- | :--- |
| **E-Commerce** | `0.5rem` (8px) | Softly rounded corners — distinct from full pill |
| **Portfolio** | `0.375rem` (6px) | Sharp, architectural rounded corners |
| Both | `9999px` (pill shape hardcoded) | `btn-shape-pill` always full capsule |
| Both | `0px` (rect shape hardcoded) | `btn-shape-rect` always square |

```css
.suite-ecom {
  --btn-border-radius: 0.5rem;        /* rounded ≠ pill */
  --card-border-radius: 1.125rem;     /* 18px — soft luxury cards */
}

.suite-portfolio {
  --btn-border-radius: 0.375rem;      /* architectural */
  --card-border-radius: 0.375rem;     /* 6px — sharp, minimal cards */
}
```

### ProductCard: Suite Visual Comparison

| Property | E-Commerce (Warm / Onyx) | Portfolio (Ivory / Frosty) |
| :--- | :--- | :--- |
| **Image ratio** | Portrait `4:5` — jewelry product shots | Landscape `16:9` — project previews, screenshots |
| **Image tray** | Inset `0.625rem` margin, own `border-radius: 0.625rem` | Full-bleed edge-to-edge, no inset, `border-radius: 0` |
| **Image background** | `var(--card-img-bg)` studio dark `rgba(8,8,10,0.92)` | `var(--surface)` — clean light neutral |
| **Image bottom edge** | No border | Subtle `1px` separator on `var(--border)` |
| **Hover zoom** | `scale(1.05)` — dramatic luxury | `scale(1.03)` — subtle editorial |
| **Hover overlay** | `foreground 25%` — darker blur | `foreground 15%` — lighter, suits light themes |
| **Badge pill color** | Always `rgba(255,255,255,0.9)` white text on dark glass | Theme `var(--accent)` color on light glass |
| **Counter badge ring** | `var(--card-counter-ring, #C8A84B)` warm gold | Theme `var(--accent)` color |
| **Card radius** | `1.125rem` (18px) — soft luxury | `0.375rem` (6px) — sharp, architectural |
| **Title font size** | `1.0625rem` | `1rem` — more editorial |
| **Price font weight** | `600` bold | `500` lighter, subdued |

---

## 2. Core CSS Custom Variables

### Shared Base Variables
| Variable | Default | Description |
| :--- | :--- | :--- |
| `--card-bg` | `linear-gradient(135deg, var(--surface)…)` | Card surface background |
| `--card-backdrop-filter` | `blur(20px) saturate(120%)` | Frosted glass blur |
| `--card-box-shadow` | Soft shadow with white inset highlight | Resting shadow |
| `--card-hover-box-shadow` | Accent-tinted elevated shadow | Hover shadow |

### Ecom-Only Card Variables (Theme-Level)
| Variable | Default | Description |
| :--- | :--- | :--- |
| `--card-img-bg` | `rgba(10, 10, 12, 0.85)` | Studio-dark image tray background |
| `--card-counter-ring` | `#C8A84B` (warm champagne gold) | Border and text color for counter badge |

> **Onyx Theme Override:**
> ```css
> .theme-ecom-onyx {
>   --card-img-bg: rgba(8, 8, 10, 0.92);  /* near-black studio backdrop */
>   --card-counter-ring: #C8A84B;          /* warm champagne gold ring */
> }
> ```

> [!IMPORTANT]
> `--card-img-bg` and `--card-counter-ring` are **ecom-suite concerns only**. Portfolio themes do not use these variables — their cards use `var(--surface)` and `var(--accent)` directly.

---

## 3. Core Class Definition Contracts

### General Base: `.card-base`
- **Background:** `var(--card-bg)` — multi-layered linear gradient over `var(--surface)`.
- **Border:** `1px solid color-mix(in srgb, var(--border) 60%, transparent)`.
- **Blur:** `backdrop-filter: blur(20px) saturate(120%)` for premium frosted glass depth.
- **Hover Transition:** `all 0.5s cubic-bezier(0.22, 1, 0.36, 1)` (Vault timing).
- **Hover State:** Lifts `translateY(-4px)`, border → `var(--accent)`, glowing shadow applied.
- **A11y Stretched Link:** `.card-stretched-link` pseudo-element covers the full card click area without nesting interactive elements inside anchors.

---

## 4. Component Specs

### 4.1 CollectionCard

Designed for collection navigation.

#### Layout Structure:
- **Grid Layout:** 2-column grid (`1.1fr 1fr`).
- **Left Column:** Flex column (`.card-collection-content`) housing the collection title and watch-dial chevron button.
- **Right Column:** Styled image frame wrapper (`.card-collection-img-wrapper`) displaying the product image.
- **Max Width & Centering**: `max-width: 440px; justify-self: center; width: 100%`.

#### Frame Variants (`frameVariant`):
1. **Raw (`"raw"`) [Default]:** Transparent PNG or SVG floats over card surface. No geometric clipping.
2. **Dome (`"dome"`):** Arched window shape, `object-fit: cover`.
3. **Circle (`"circle"`):** Round cameo bezel crop.
4. **Square (`"square"`):** Fine-rounded square crop.

#### Key Class Contracts:
- `.card-collection`: Main 2-col grid container.
- `.card-collection-title`: Heading, transitions to `var(--accent)` on hover.
- `.card-collection-btn`: Circular watch-dial chevron — 50% border-radius, accent color on hover.
- `.card-collection-img-wrapper`: Frame shape wrapper.
- `.card-collection-img`: Image element, scales `1.06x` on card hover.

---

### 4.2 ProductCard

Designed for product and project grids. **Visual appearance differs significantly between suites** — see Section 1 for the comparison table.

#### Props:
| Prop | Type | Description |
| :--- | :--- | :--- |
| `title` | `ReactNode` | Product/project name |
| `subtitle` | `ReactNode` | Material, description, or secondary details |
| `price` | `ReactNode` | Price string or element |
| `imageUrl` | `string` | Product/project image URL |
| `imageAlt` | `string` | Accessibility alt text |
| `href` | `string` | Navigation link |
| `badgeText` | `string` | Left bottom pill badge label (e.g. `"Price Lock Enabled"`) |
| `counterText` | `string \| number` | Right bottom circular counter badge value (e.g. `10`) |
| `actionOverlay` | `ReactNode` | Content shown on hover over the image (e.g. Add to Cart) |
| `LinkComponent` | `ComponentType \| string` | Custom router link (e.g. Next.js `Link`) |
| `imageElement` | `ReactNode` | Override slot for the `<img>` tag |

#### Ecom Layout Structure:
- **Image Tray:** Inset from card edges (`margin: 0.625rem 0.625rem 0`, `width: calc(100% - 1.25rem)`), own `border-radius: 0.625rem`, studio-dark `var(--card-img-bg)` background.
- **Info Pane:** `padding: 0.875rem 1.25rem 1.25rem`.

#### Portfolio Layout Structure:
- **Image:** Full-bleed, `aspect-ratio: 16/9`, `margin: 0`, `width: 100%`, `border-radius: 0`, `background: var(--surface)`, subtle bottom border.
- **Info Pane:** `padding: 1rem 1.125rem 1.125rem`.

#### Badges and Overlays:
1. **Pill Badge (`.card-badge-pill`)** — `badgeText` prop — Bottom-left of image.
   - **Ecom:** `rgba(255,255,255,0.9)` white text on `rgba(30,30,35,0.72)` dark frosted glass. Text rendered as-is (sentence case).
   - **Portfolio:** `var(--accent)` text on light frosted `var(--surface)` glass. Uppercase with `0.05em` tracking.

2. **Counter Badge (`.card-badge-circle`)** — `counterText` prop — Bottom-right of image.
   - **Ecom:** `var(--card-counter-ring, #C8A84B)` warm gold ring + glow. Dark glass `rgba(20,18,14,0.75)` background.
   - **Portfolio:** `var(--accent)` ring + glow. Light `var(--surface)` background.
   - `counterText` renders exactly as passed — no zero-padding applied by the component.

3. **Hover Action Overlay (`.card-product-overlay`):** Shown **only when hovering the image tray** (`.card-product-img-container:hover`), NOT on card hover. This allows the title/price area to be hovered without triggering the overlay.

#### Key Class Contracts:
- `.card-product`: Main flex-column container.
- `.card-product-img-container`: Image area (ecom = inset tray; portfolio = full-bleed).
- `.card-product-img`: `scale(1.05)` on ecom hover; `scale(1.03)` on portfolio hover.
- `.card-product-info`: Details pane.
- `.card-product-title` / `.card-product-subtitle`: Typography with 1-line clamp.
- `.card-product-price`: Accent-colored price.

---

### 4.3 CardGallery

A generic wrapper for any card layout.

#### Layout Variants (`layout`):
1. **Grid (`"grid"`) [Default]:** Responsive CSS Grid, controlled by `columns` prop.
2. **Asymmetric (`"asymmetric"`):** 2-column editorial stagger. Even cards offset `translateY(3rem)` at desktop. Lone last card spans 2 columns and centers.
3. **Carousel (`"carousel"`):** Touch scroll-snap container, card width `85%` → `30%` across breakpoints.
4. **Bento (`"bento"`):** Asymmetric 4-card grid for "Shop by Occasion" layouts. Desktop: First card spans 2 rows left, cards 2-3 stack right, card 4 spans full width bottom. Mobile: 2-column grid with right column offset down by `3rem` for staggered effect.

#### Bento Layout Structure (Desktop):
```
┌────────────────┬────────────────┐
│                │   Card 2       │
│   Card 1       ├────────────────┤
│  (spans 2 rows)│   Card 3       │
├────────────────┴────────────────┤
│          Card 4 (full width)    │
└─────────────────────────────────┘
```

#### Bento Layout Structure (Mobile):
```
┌─────────┬─────────┐
│ Card 1  │         │
│         │ Card 2  │  ← offset down
├─────────┤         │
│ Card 3  ├─────────┤
│         │ Card 4  │  ← offset down
└─────────┴─────────┘
```

#### Props:
- `layout`: `"grid" | "asymmetric" | "carousel" | "bento"`
- `columns`: `number | { sm?: number; md?: number; lg?: number }`
- `gap`: `"xs" | "sm" | "md" | "lg" | "xl"`
- `title` / `subtitle`: Section heading and subheading.

---

## 5. Developer Rules

1. **Badge text renders as-is.** `badgeText` does not auto-uppercase in ecom; pass `"Price Lock Enabled"` exactly as you want it displayed.
2. **Counter text renders as-is.** `counterText` accepts `string | number`. Zero-padding is the caller's responsibility.
3. **Overlay triggers on image hover only.** The action overlay (`card-product-overlay`) activates on `.card-product-img-container:hover`, not the whole card. This is intentional to prevent accidental overlay trigger on title/price hover.
4. **Never hardcode `--card-img-bg` or `--card-counter-ring` in components.** Define overrides in theme files (`onyx.css`, etc.) only.
5. **Suite-level overrides belong in suite files.** Use `.suite-portfolio .card-*` selectors in `portfolio.css` and `.suite-ecom .card-*` in `ecom.css`. Do not put suite-specific logic in `base.css`.
6. **Portfolio cards use theme accent for badges.** Do not override badge colors inside theme files for portfolio — the `portfolio.css` suite rules already map badges to `var(--accent)`.

---

## 6. Code Examples

### 6.1 Ecom ProductCard (Onyx Theme)

```tsx
import { ThemeProvider, CardGallery, ProductCard, Button } from "@aurora/webkit";
import { ShoppingBag } from "lucide-react";

<ThemeProvider suite="ecom" theme="onyx">
  <CardGallery
    layout="grid"
    columns={{ sm: 1, md: 2, lg: 3 }}
    title="Exquisite Masterpieces"
    subtitle="Curated fine jewelry items crafted with precise expertise."
  >
    <ProductCard
      title="The Empress Ring"
      subtitle="22k gold, diamond clusters"
      price="$4,500"
      imageUrl="/images/empress.jpg"
      badgeText="Price Lock Enabled"
      counterText={10}
      href="/products/empress-ring"
      actionOverlay={
        <Button variant="urgency" shape="rounded" icon={<ShoppingBag size={14} />}>
          Add to Cart
        </Button>
      }
    />
  </CardGallery>
</ThemeProvider>
```

### 6.2 Portfolio ProductCard (Ivory Theme)

```tsx
import { ThemeProvider, CardGallery, ProductCard, Button } from "@aurora/webkit";
import { Eye } from "lucide-react";

<ThemeProvider suite="portfolio" theme="ivory">
  <CardGallery
    layout="grid"
    columns={{ sm: 1, md: 2, lg: 3 }}
    title="Selected Work"
    subtitle="A curated selection of projects across brand, digital, and editorial."
  >
    <ProductCard
      title="Brand Identity — Maison Elara"
      subtitle="Visual identity, typography system, art direction"
      price="Case Study →"
      imageUrl="/images/maison-elara.jpg"
      badgeText="Featured"
      href="/work/maison-elara"
      actionOverlay={
        <Button variant="primary" shape="rounded" icon={<Eye size={14} />}>
          View Project
        </Button>
      }
    />
  </CardGallery>
</ThemeProvider>
```

### 6.3 CollectionCard Asymmetric Gallery

```tsx
import { ThemeProvider, CardGallery, CollectionCard } from "@aurora/webkit";
import Link from "next/link";

<ThemeProvider suite="ecom" theme="warm">
  <CardGallery
    layout="asymmetric"
    title="Bespoke Collections"
    subtitle="Explore themed jewelry lines in an elegant editorial rhythm."
  >
    <CollectionCard title="Rings" imageUrl="/rings.jpg" frameVariant="dome" href="/collections/rings" />
    <CollectionCard title="Earrings" imageUrl="/earrings.jpg" frameVariant="dome" href="/collections/earrings" />
    <CollectionCard title="Bangles" imageUrl="/bangles.jpg" frameVariant="circle" href="/collections/bangles" />
  </CardGallery>
</ThemeProvider>
```
