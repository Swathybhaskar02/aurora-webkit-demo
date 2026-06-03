# Design System Specification: BannerCard Component

This document defines the layout structure, visual variants, CSS variable tokens, responsive behavior, and developer guidelines for the `BannerCard` component in the Aurora Webkit.

---

## 1. Overview

`BannerCard` is a full-width hero/promo/split layout component that displays a background image with overlaid text content. It wraps `.card-base` styles from the shared card system and provides three distinct layout variants, plus a `compact` modifier for grid layouts.

**File location:** `src/styles/components/banner-card.css`

---

## 2. Variants

### 2.1 Hero (`variant="hero"`)

A full-width hero banner with dark gradient overlay for text contrast.

| Property | Value | CSS Variable |
| :--- | :--- | :--- |
| Min height | `28rem` (448px) | `--banner-hero-min-height` |
| Text color | `#ffffff` | `--banner-hero-text-color` |
| Text shadow | `0 2px 10px rgba(0,0,0,0.2)` | `--banner-hero-text-shadow` |
| Content alignment | Bottom-left | — |
| Overlay | Dark gradient: `rgba(0,0,0,0.8)` → `rgba(0,0,0,0.2)` → transparent | `--banner-overlay-gradient` |

**Layout structure:**
```
┌─────────────────────────────────────┐
│  Background Image (inset: 0)        │
│  ┌───────────────────────────────┐  │
│  │  Overlay (gradient)           │  │
│  │  ┌─────────────────────────┐   │  │
│  │  │  flex: column           │  │  │
│  │  │  justify-content: end   │  │  │
│  │  │                         │  │  │
│  │  │  Title (white)          │  │  │
│  │  │  Description (white)    │  │  │
│  │  │  Action (button)        │  │  │
│  │  └─────────────────────────┘   │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### 2.1.1 Hero Compact (`variant="hero" compact`)

A compact version of the hero variant designed for grid/bento layouts. Text is vertically centered instead of bottom-aligned.

| Property | Value | CSS Class |
| :--- | :--- | :--- |
| Min height | `16rem` (256px) | `.card-banner--compact` |
| Content alignment | Center-left | `justify-content: center` |
| Title size | `1.25rem` | — |
| Description size | `0.8rem` | — |
| Action margin | `0.75rem` | — |

**Use cases:**
- Bento grid layouts (Shop by Occasion)
- Category cards in 2x2 or 3x3 grids
- Promotional tiles

**Layout structure:**
```
┌─────────────────────────────────────┐
│  Background Image (inset: 0)        │
│  ┌───────────────────────────────┐  │
│  │  Overlay (gradient)           │  │
│  │  ┌─────────────────────────┐   │  │
│  │  │  flex: column           │  │  │
│  │  │  justify-content:center │  │  │
│  │  │  Title (white)          │  │  │
│  │  │  Description (white)    │  │  │
│  │  │  Action (link button)   │  │  │
│  │  └─────────────────────────┘   │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### 2.2 Split (`variant=\"split\"`)

A 50/50 grid with image on one side and content on the other.

| Property | Value | CSS Variable |
| :--- | :--- | :--- |
| Min height | `20rem` (320px) | `--banner-split-min-height` |
| Grid columns | `1fr 1fr` | — |
| Image position | Left grid cell (relative positioning) | — |
| Content alignment | Center-left | — |

**Layout structure:**
```
┌──────────────────────┬──────────────────────┐
│  Image (relative)    │  Content (flex)       │
│  ┌──┐                │  ┌─────────────────┐  │
│  │  │                │  │  justify-content │  │
│  │  │  (covers       │  │  : center        │  │
│  │  │   grid cell)   │  │  align-items:    │  │
│  │  │                │  │  flex-start      │  │
│  │  │                │  │                  │  │
│  └──┘                │  │  Title           │  │
│                       │  │  Description    │  │
│                       │  │  Action         │  │
│                       │  └─────────────────┘  │
└──────────────────────┴──────────────────────┘
```

### 2.3 Promo (`variant=\"promo\"`)

A compact horizontal row with content side-by-side (no background image).

| Property | Value |
| :--- | :--- |
| Min height | `auto` |
| Content direction | `row` — `space-between` |
| Content padding | `1.5rem 2rem` |
| Content gap | `2rem` |
| Action position | `flex-shrink: 0` immediately after text |

**Layout structure:**
```
┌─────────────────────────────────────────────┐
│  flex: row, justify-content: space-between  │
│  ┌────────────────────┐  ┌──────────────┐    │
│  │  flex: 1 (text)    │  │  Action (btn)│    │
│  │  Title             │  │  flex-shrink │    │
│  │  Description       │  │  : 0         │    │
│  └────────────────────┘  └──────────────┘    │
└─────────────────────────────────────────────┘
```

---

## 3. CSS Variable Token Reference

All visual tokens are declared in `base.css` `:root` block. Override any token at the suite or theme level.

### Layout Tokens

| Variable | Default | Description |
| :--- | :--- | :--- |
| `--banner-padding-default` | `3rem` | Padding around banner content |
| `--banner-title-size` | `2.25rem` | Title font size |
| `--banner-desc-size` | `1.1rem` | Description font size |
| `--banner-hero-min-height` | `28rem` | Hero variant minimum height |
| `--banner-split-min-height` | `20rem` | Split variant minimum height |

### Overlay & Color Tokens

| Variable | Default | Description |
| :--- | :--- | :--- |
| `--banner-overlay-gradient` | `linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)` | Dark gradient overlay for hero variant |
| `--banner-hero-text-color` | `#ffffff` | Text color on hero variant (overlay ensures contrast) |
| `--banner-hero-text-shadow` | `0 2px 10px rgba(0,0,0,0.2)` | Text shadow for legibility on hero images |

---

## 4. Clickable Pattern

The `href` prop makes the entire banner clickable by applying the `.card-banner-clickable` class, which:
- Sets `cursor: pointer` on the card
- Removes text decoration from the hyperlink
- Relies on `LinkComponent` for client-side routing (e.g., Next.js `Link`)

**Implementation:** If no `actionButton` is provided, the component wraps the entire banner content in `<LinkComponent>`. If an `actionButton` is provided, it instead places a `.card-stretched-link` on the title to prevent nested interactive elements (since the action button is clickable). This enables full-banner tap targets while avoiding invalid HTML structure.

---

## 5. Responsive Behavior

### Mobile (≤768px)

| Variant | Change |
| :--- | :--- |
| **All** | Content padding reduces from `3rem` to `1.5rem` |
| **All** | Title size reduces from `2.25rem` to `1.75rem` |
| **All** | Description size reduces from `1.1rem` to `1rem` |
| **Hero** | Min height reduces from `28rem` to `22rem` |
| **Split** | Grid converts to single column. Image row: `16rem` height; Content row: auto |
| **Promo** | Content becomes column layout (`flex-direction: column`). Action button goes full-width with `width: 100%` |

### Responsive Breakpoints

```css
@media (max-width: 768px) {
  .card-banner-content {
    padding: 1.5rem;
  }
  
  .card-banner-title {
    font-size: 1.75rem;
  }
  
  .card-banner-desc {
    font-size: 1rem;
  }

  .card-banner-hero .card-banner-content {
    min-height: 22rem;
  }
  
  .card-banner-split {
    grid-template-columns: 1fr;
    grid-template-rows: 16rem auto;
  }

  .card-banner-promo .card-banner-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }
  
  .card-banner-action {
    margin-top: 1.25rem;
    width: 100%;
  }
}
```

---

## 6. Developer Rules

1. **Always provide an image or `imageFallback`.** The BannerCard renders a fallback gradient if no image URL is provided. Provide one or the other.
2. **Hero variant requires text contrast.** The dark overlay gradient is automatically applied to hero banners. Text is always white (`--banner-hero-text-color`). Do not override this without ensuring sufficient contrast on the background image.
3. **Split variant image is a grid cell.** The image container uses `position: relative` inside the grid, not `position: absolute` like hero. The image fills the entire grid cell.
4. **Promo variant has no background image.** It is a pure text+action layout without the image container or overlay.
5. **Action element passes through.** The `action` prop is rendered as-is inside `.card-banner-action`. Pass a `Button` component or any element.
6. **Never hardcode layout values.** All min-heights, padding, and font sizes are controlled by CSS variables. Override them in suite or theme files as needed.

---

## 7. Code Examples

### 7.1 Hero Banner with Action

```tsx
import { BannerCard, Button } from \"@aurora/webkit\";

<BannerCard
  variant=\"hero\"
  title=\"The Empress Collection\"
  description=\"Discover the timeless elegance of our signature jewelry line.\"
  imageUrl=\"/images/hero-collection.jpg\"
  href=\"/collections/empress\"
  action={
    <Button variant=\"primary\" shape=\"rounded\">
      Explore Collection
    </Button>
  }
/>
```

### 7.2 Split Banner (Editorial Layout)

```tsx
import { BannerCard } from \"@aurora/webkit\";

<BannerCard
  variant=\"split\"
  title=\"Crafted by Artisans\"
  description=\"Each piece is hand-finished by master jewelers with generations of expertise.\"
  imageUrl=\"/images/artisan.jpg\"
/>
```

### 7.3 Promo Banner with CTA

```tsx
import { BannerCard, Button } from \"@aurora/webkit\";
import { ArrowRight } from \"lucide-react\";

<BannerCard
  variant=\"promo\"
  title=\"Spring Collection Now Available\"
  description=\"Free shipping on all orders over $500.\"
  action={
    <Button variant=\"urgency\" shape=\"pill\" icon={<ArrowRight size={14} />}>
      Shop Now
    </Button>
  }
/>
```
"