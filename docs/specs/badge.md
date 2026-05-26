# Design System Specification: Badge Component

This document defines the visual contracts and developer guidelines for the `Badge` component in the Aurora Webkit.

---

## 1. Core Shapes & Themes

Badges in WebKit come in two primary shapes, directly pulling from tokens established in `base.css` and the theme configurations:

1. **Pill**: A capsule-like shape used for standard tags (e.g., "New Arrival", "Out of Stock").
2. **Circle (Counter)**: A perfect circle used for numerical counters (e.g., cart item count).

### Theme Tokens Map

| Property | CSS Variable Map | Usage |
| :--- | :--- | :--- |
| **Pill Background** | `var(--badge-pill-bg)` | Dark frosted glass background for pill badges |
| **Pill Border** | `var(--badge-pill-border)` | Subtle bright edge |
| **Pill Text** | `var(--badge-pill-color)` | Foreground text color |
| **Circle Background** | `var(--badge-circle-bg)` | Deep dark glass for counters |
| **Circle Glow** | `var(--badge-circle-glow)` | A soft outer glow on counters |

---

## 2. Core CSS Contract

```css
.badge-base {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit; /* Inherits suite typography */
  line-height: 1;
  white-space: nowrap;
}

/* Variant: Pill */
.badge-pill {
  padding: 0.25rem 0.625rem;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: var(--badge-pill-bg);
  color: var(--badge-pill-color);
  border: 1px solid var(--badge-pill-border);
  border-radius: 9999px;
  backdrop-filter: blur(8px);
}

/* Variant: Counter (Circle) */
.badge-counter {
  width: 1.25rem;
  height: 1.25rem;
  font-size: 0.65rem;
  font-weight: 600;
  background-color: var(--badge-circle-bg);
  color: var(--foreground); /* Soft white text */
  border-radius: 50%;
  box-shadow: 0 0 10px var(--badge-circle-glow);
}
```

---

## 3. Developer Rules

1. **Positional Wrappers**: Badges are often absolutely positioned (e.g., over a product image or top-right of a cart icon). The WebKit `Badge` component should not hardcode `position: absolute`. Let the frontend consumer wrap it in an absolute container.
2. **Dynamic Values**: If a counter badge exceeds `99`, it should automatically cap and display `99+` to maintain its circular shape and prevent text overflow.

---

## 4. Code Example

```tsx
import { Badge } from "@aurora/webkit";

// Standard Tag
<Badge variant="pill">Bestseller</Badge>

// Cart Counter
<div className="relative">
  <CartIcon />
  <div className="absolute -top-2 -right-2">
    <Badge variant="counter" count={3} />
  </div>
</div>
```
