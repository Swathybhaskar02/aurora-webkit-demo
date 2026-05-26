# Design System Specification: NavBar Component

This document defines the visual contracts, interaction states, stylistic behaviors, and developer guidelines for the `NavBar` component in the Aurora Webkit.

---

## 1. Interaction & States Contract

The `NavBar` relies on a highly fluid, animated state machine driven by the window's Y-axis scroll position (`window.scrollY`). The breakpoint for the state change is set at exactly **`20px`** of scroll distance.

### State A: Top (Resting)
When the user is at the very top of the page (`scrollY <= 20`).
- **Width**: `100%` (Edge-to-edge)
- **Positioning**: Sticky, docked flush to `top: 0`
- **Padding**: `1.25rem` vertical, `2rem` horizontal
- **Background**: Solid opaque fill using `var(--surface)`
- **Border Radius**: `0px` (Square corners)
- **Border**: `1px solid transparent` (Invisible, used to prevent layout jitter on transition)
- **Logo Size**: `140px` (width) × `77px` (height)

### State B: Scrolled (Floating Pill)
When the user scrolls down (`scrollY > 20`).
- **Width**: `calc(100% - 2rem)` with `margin: 0 1rem`
- **Positioning**: Sticky, floating at `top: 1rem`
- **Padding**: Reduced to `0.75rem` vertical, `1.5rem` horizontal
- **Border Radius**: `10px` (Consistent rounding, matching the brand logo)
- **Background**: Highly translucent `25%` opacity of `var(--surface)`
- **Backdrop Filter**: `blur(24px) saturate(180%)` to create a vibrant frosted glass effect.
- **Border**: Subtly visible `1px` edge using `8%` opacity of `var(--foreground)`.
- **Shadow**: Floating elevation via `0 10px 30px rgba(0, 0, 0, 0.08)`
- **Logo Size**: Dynamically scales down to `105px` (width) × `58px` (height)

---

## 2. Core CSS Contract

The transition between the two layout states relies on hardware acceleration to prevent sub-pixel layout jitter ("giggling").

```css
.aurora-navbar {
  /* ... layout properties ... */
  /* DO NOT use transform: translateZ(0) here, it creates a stacking context that traps child backdrop-filters */
  transition: padding 0.4s cubic-bezier(0.4, 0, 0.2, 1), 
              margin 0.4s cubic-bezier(0.4, 0, 0.2, 1), 
              /* ... */
}

/* Background layer for the navbar to prevent backdrop-filter trapping */
.aurora-navbar::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: -1;
  background-color: var(--surface);
  /* transition background, border, and backdrop-filter here */
}

.aurora-navbar--scrolled::before {
  background-color: color-mix(in srgb, var(--surface) 25%, transparent);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
}
```

> [!IMPORTANT]
> The `backdrop-filter` and `background-color` must be strictly applied to a `::before` pseudo-element. Applying `backdrop-filter` directly to `.aurora-navbar` creates a rendering root in WebKit/Blink that prevents absolute children (like `NavMenu`) from blurring the document body behind them.

---

## 3. Brand Logo Asset

The `BrandLogo` is an isolated SVG asset that scales dynamically. It strictly avoids hardcoded values and falls back to theme CSS variables.

### Variant Props Config

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number \| string` | `140` | Explicit width of the SVG. |
| `height` | `number \| string` | `77` | Explicit height of the SVG. |
| `backgroundColor` | `string` | `var(--brand-bg, #692288)` | Primary block background color. |
| `borderRadius` | `string \| number` | `10px` | Synchronized border radius. |
| `gradientStart` | `string` | `var(--brand-gold-light, #FDE48F)` | Gradient stop 1 (0%). |
| `gradientMid` | `string` | `var(--brand-gold-mid, #E5BE4A)` | Gradient stop 2 (40%). |
| `gradientEnd` | `string` | `var(--brand-gold-dark, #C8972D)` | Gradient stop 3 (100%). |
| `transition` | `string` | `all 0.4s cubic-bezier(0.4, 0, 0.2, 1)` | Synchronized animation timing. |

---

## 4. Developer Rules

1. **Brand Action Area Constraints:** The clickable target (`cursor: pointer`) for the brand identity must be strictly clamped to the physical boundaries of the `BrandLogo` SVG. The wrapper flex container must not be clickable to prevent misclicks in the layout gap.
2. **Text Selection Enforcement:** Text inside the `BrandLogo` must have `user-select: none` and `pointer-events: none` applied. It must behave strictly as an image graphic, not a selectable document text node.
3. **No Hardcoded Colors:** All logo configurations fall back to `var(--brand-*)` variables. When injecting the component across suites, ensure the variables are mapped in the suite configuration.
4. **Transition Sync:** The `transition` timing of the `BrandLogo` must precisely match the `.aurora-navbar` CSS transition to prevent visual desynchronization during the scroll event.

---

## 5. Code Examples

### 5.1 Standard NavBar Usage

```tsx
import { NavBar } from "@aurora/webkit";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "About Us", href: "/about" },
];

export const AppHeader = () => {
  return (
    <NavBar items={navItems} />
  );
};
```

### 5.2 Overriding Default Actions

```tsx
import { NavBar } from "@aurora/webkit";
import { Button } from "./Button";
import { Heart } from "lucide-react";

export const CustomHeader = () => {
  return (
    <NavBar 
      items={[]} 
      actions={
        <Button variant="icon" shape="rounded">
          <Heart size={20} />
        </Button>
      } 
    />
  );
};
```
