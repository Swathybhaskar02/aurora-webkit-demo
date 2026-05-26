# Design System Specification: NavMenu Component

This document defines the visual contracts and developer guidelines for the `NavMenu` component in the Aurora Webkit.

---

## 1. Visual Contract & Layout

The NavMenu is a highly visual, card-based dropdown navigation system designed for deep product hierarchies (e.g., luxury jewellery stores). It replaces standard text-link lists with an interactive, rich UI.

| Zone | Description |
| :--- | :--- |
| **Container** | Large, rounded off-white card with a `25%` transparent frosted glass backdrop-filter. Centers relative to the `<nav>` container. |
| **Tabs (Left Panel)** | Pill-shaped toggle buttons to switch the context of the main cards. |
| **Cards (Left Panel)** | Uses `ProductCard` with `layout="horizontal"`, square padded thumbnail, and interactive hover arrow circle. |
| **Grid (Top Right)** | A 2x2 or 3x2 grid of icon-driven quick links. |
| **CTA (Bottom Right)**| A large, vibrant banner (often using the `--accent` color like champagne gold) driving high-value actions. |

---

## 2. Core CSS Contracts

```css
.aurora-nav-menu {
  position: absolute;
  top: calc(100% + 0.75rem);
  left: 0;
  right: 0;
  margin: 0 auto;
  transform: translateY(10px);
  width: 90vw;
  max-width: 1000px;
  background-color: color-mix(in srgb, var(--surface) 25%, transparent);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid color-mix(in srgb, var(--foreground) 8%, transparent);
  border-radius: 1rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  z-index: 100;
  padding: 2.5rem;
  display: flex;
  gap: 3rem;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s;
}

.aurora-nav-menu--open {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}

.aurora-nav-menu-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.aurora-nav-menu-right {
  width: 340px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
```

---

## 3. Developer Rules

1. **Dumb Component Architecture**: The `NavMenu` does not manage navigation history or fetch data. It accepts a strict JSON schema (`NavMenuConfig`) and an `isOpen` boolean prop. The parent `NavBar` controls visibility.
2. **Animation**: The menu should fade in/out slightly and translate up/down. Do not slide it down abruptly, which can feel aggressive.
3. **Responsive Degradation**: On mobile screens (below `1024px`), this component should NOT render. Mobile navigation requires a fundamentally different drawer/accordion pattern. The `NavMenu` should be strictly `hidden lg:flex`.

---

## 4. Code Example

```tsx
import { NavMenu, NavMenuConfig } from "@aurora/webkit";

const goldMenuData: NavMenuConfig = {
  tabGroups: [
    {
      label: "Style",
      cards: [
        { title: "Bridal Collection", subtitle: "Complete wedding sets", link: "#bridal" }
      ]
    }
  ],
  gridItems: [
    { title: "Wedding Thali", link: "#thali" }
  ],
  cta: {
    title: "Book a Video Consultation",
    buttonText: "Book Now",
    link: "/appointments"
  }
};

<NavMenu isOpen={isHovered} config={goldMenuData} />
```
