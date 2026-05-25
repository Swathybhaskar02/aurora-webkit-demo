"# Design System Specification: Button Component

This document defines the visual contracts, suite configurations, shape system, variant color mappings, and developer guidelines for the `Button` component in the Aurora Webkit.

---

## 1. Suite-Level Configuration

The Button component adapts to each suite through CSS custom properties. All visual properties are controlled via variables — never hardcoded in component stylesheets.

### Suite Comparison Table

| Property | E-Commerce (`ecom`) | Portfolio (`portfolio`) |
| :--- | :--- | :--- |
| **Standard height** | `3rem` (48px) | `2.5rem` (40px) |
| **Urgency height** | `3.5rem` (56px) | `2.5rem` (40px) — matches standard |
| **Text transform** | `uppercase` | `none` |
| **Letter tracking** | `0.1em` | `0.05em` |
| **Border radius (rounded)** | `0.5rem` (8px) | `0.375rem` (6px) |
| **Font family** | Inherits `--font-family-theme` | Inherits `--font-family-theme` |

```css
/* Defined in suies/ecom.css */
.suite-ecom {
  --btn-height-standard: 3rem;
  --btn-height-urgency: 3.5rem;
  --btn-tracking: 0.1em;
  --btn-transform: uppercase;
  --btn-border-radius: 0.5rem;
}

/* Defined in suies/portfolio.css */
.suite-portfolio {
  --btn-height-standard: 2.5rem;
  --btn-height-urgency: 2.5rem;
  --btn-tracking: 0.05em;
  --btn-transform: none;
  --btn-border-radius: 0.375rem;
}
```

---

## 2. Shape Contract

The Button supports three shape variants. These are strict contracts applied via dedicated CSS classes:

| Shape | CSS Class | Border Radius | Notes |
| :--- | :--- | :--- | :--- |
| **Rect** | `.btn-shape-rect` | `0px !important` | Always square corners regardless of suite |
| **Rounded** | `.btn-shape-rounded` | `var(--btn-border-radius, 0.375rem)` | Suite-controlled radius via CSS variable |
| **Pill** | `.btn-shape-pill` | `9999px !important` | Always full capsule regardless of suite |

> [!IMPORTANT]
> Both `btn-shape-rect` and `btn-shape-pill` use `!important` to enforce their geometry. This is intentional — the shape contract must not be overridden by suite or theme variables. Only `btn-shape-rounded` respects suite-level `--btn-border-radius`.

---

## 3. Variant Color System

All button variants use CSS custom properties that map to theme/suite token values. No color values are hardcoded in component CSS.

### Variant: Primary (`variant=\"primary\"`)

| Property | CSS Variable | Description |
| :--- | :--- | :--- |
| Background | `--btn-primary-bg` | Primary action background |
| Foreground | `--btn-primary-fg` | Text/icon color |
| Border | `--btn-primary-border` | Border color |
| Hover Background | `--btn-primary-hover-bg` | Hover state background |
| Hover Foreground | `--btn-primary-hover-fg` | Hover state text color |
| Hover Border | `--btn-primary-hover-border` | Hover state border color |

### Variant: Urgency (`variant=\"urgency\"`)

| Property | CSS Variable | Description |
| :--- | :--- | :--- |
| Background | `--btn-urgency-bg` | High-importance action background |
| Foreground | `--btn-urgency-fg` | Text/icon color |
| Border | `--btn-urgency-border` | Border color |
| Shadow | `--btn-urgency-shadow` | Optional box shadow (e.g., glow) |
| Hover Background | `--btn-urgency-hover-bg` | Hover state background |
| Hover Foreground | `--btn-urgency-hover-fg` | Hover state text color |
| Hover Border | `--btn-urgency-hover-border` | Hover state border color |

### Variant: Secondary (`variant=\"secondary\"`)

| Property | CSS Variable | Description |
| :--- | :--- | :--- |
| Background | `--btn-secondary-bg` | Secondary action background |
| Foreground | `--btn-secondary-fg` | Text/icon color |
| Border | `--btn-secondary-border` | Border color |
| Hover Background | `--btn-secondary-hover-bg` | Hover state background |
| Hover Foreground | `--btn-secondary-hover-fg` | Hover state text color |
| Hover Border | `--btn-secondary-hover-border` | Hover state border color |

### Variant: Icon (`variant="icon"`)

| Property | CSS Variable | Description |
| :--- | :--- | :--- |
| Background | `--btn-icon-bg` | Icon button background |
| Foreground | `--btn-icon-fg` | Icon color |
| Border | `--btn-icon-border` | Border color |
| Width | `--btn-height-standard` | Matches height for perfect square |
| Hover Background | `--btn-icon-hover-bg` | Hover state background |
| Hover Foreground | `--btn-icon-hover-fg` | Hover state icon color |
| Hover Border | `--btn-icon-hover-border` | Hover state border color |

> [!NOTE]
> The `icon` variant sets `width: var(--btn-height-standard)` to maintain a 1:1 aspect ratio. The icon button is a perfect square matching the current suite's standard height.

---

## 4. Core CSS Contract

### Base Class: `.btn-base`

```css
.btn-base {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  text-transform: var(--btn-transform, none);
  letter-spacing: var(--btn-tracking, normal);
  height: var(--btn-height-standard, 3rem);
  padding: 0 1.5rem;
  transition: all 0.3s var(--transition-timing-function-vault);
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  box-sizing: border-box;
}
```

**Key behaviors:**
- Default height: `3rem` if `--btn-height-standard` is not set
- Transition: `all 0.3s` with vault easing `cubic-bezier(0.22, 1, 0.36, 1)`
- Font family is inherited from `var(--font-family-theme)` via CSS inheritance
- No background or color — those are set by variant classes

### Variant Class Pattern

All variants follow the same structure:
1. `.btn-{variant}` — resting state (background, color, border)
2. `.btn-{variant}:hover` — hover state (background, color, border)

For `urgency`, there is an additional optional `--btn-urgency-shadow` property for glow effects.

### Shape Class Pattern

| Class | Rule | `!important` |
| :--- | :--- | :--- |
| `.btn-shape-rect` | `border-radius: 0px` | Yes |
| `.btn-shape-rounded` | `border-radius: var(--btn-border-radius, 0.375rem)` | No |
| `.btn-shape-pill` | `border-radius: 9999px` | Yes |

---

## 5. Loading & Disabled States

The Button component supports both `loading` and `disabled` states:

| State | Prop | Behavior |
| :--- | :--- | :--- |
| **Loading** | `loading: boolean` | Replaces children with `Loader` component. Button remains clickable unless combined with `disabled`. |
| **Disabled** | `disabled: boolean` | Sets `aria-disabled=\"true\"` and `pointer-events: none`. Visual disabled styling is expected via CSS `[disabled]` or `[aria-disabled=\"true\"]` selectors. |

> [!WARNING]
> When in loading state, the component replaces its `children` content entirely with the loader. If you need to preserve the button text while showing a loader, pass it as the `children` along with an icon in an inline loader pattern outside this component.

---

## 6. Developer Rules

1. **Never hardcode button colors in component CSS.** All color values are controlled by CSS variables set by suite or theme files.
2. **Shape classes are mutually exclusive.** Apply only one of `btn-shape-rect`, `btn-shape-rounded`, or `btn-shape-pill` at a time. The last one in the cascade wins.
3. **Icon-only buttons must receive a child icon.** The `icon-only` variant renders children inside the button. Pass icon elements (e.g., from `lucide-react`) directly as children.
4. **Urgency variant can accept a shadow prop.** Use `--btn-urgency-shadow` for glow effects (e.g., `0 0 12px var(--accent)`).
5. **Suite-level overrides belong in suite files.** Define `--btn-primary-*`, `--btn-urgency-*`, `--btn-secondary-*`, and `--btn-icon-*` values in `ecom.css` and `portfolio.css`, not in component or base CSS.

---

## 7. Code Examples

### 7.1 Standard Button Usage

```tsx
import { Button } from \"@aurora/webkit\";
import { ShoppingBag } from \"lucide-react\";

<Button variant=\"primary\" shape=\"rounded\" icon={<ShoppingBag size={14} />}>
  Add to Cart
</Button>
```

### 7.2 Urgency with Glow

```tsx
<Button variant=\"urgency\" shape=\"pill\">
  Buy Now
</Button>
```

### 7.3 Icon

```tsx
<Button variant="icon" shape="rounded">
  <Heart size={16} />
</Button>
```

### 7.4 Loading State

```tsx
<Button variant=\"primary\" shape=\"rounded\" loading>
  {/* Children replaced by Loader component */}
  Save Changes
</Button>
```
"