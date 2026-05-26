# Design System Specification: LoadingSpinner Component

This document defines the visual contracts and developer guidelines for the `LoadingSpinner` component in the Aurora Webkit.

---

## 1. Visual Contract & Colors

The `LoadingSpinner` provides simple, un-opinionated rotational feedback. It dynamically inherits its color from its parent's text color using `currentColor`, ensuring it always perfectly matches the text next to it (e.g., inside a button, or on a dark background).

| Property | CSS Variable | Description |
| :--- | :--- | :--- |
| **Color** | `currentColor` | Automatically matches the text color of the parent container |
| **Track Color** | `currentColor` (20% opacity) | The faint background ring of the spinner |

---

## 2. Core CSS Contract

The spinner uses an SVG with standard CSS animations for a smooth, endless rotation.

```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.spinner-base {
  animation: spin 1s linear infinite;
  display: inline-block;
}

/* SVG specific styling */
.spinner-track {
  opacity: 0.2;
}

.spinner-head {
  opacity: 1;
}
```

---

## 3. Developer Rules

1. **Sizing Props**: The component should accept `size` props (e.g., `sm`, `md`, `lg`) or explicit pixel/rem values to scale appropriately. Default should be `1em` to match font height.
2. **Accessibility**: Include standard `role="status"` and `aria-label="Loading"` or `aria-hidden="true"` (if placed next to "Loading..." text).
3. **No Hardcoded Colors**: Never hardcode colors like `#FFFFFF` or `var(--accent)` directly in the component. Rely on CSS `currentColor` so it works effortlessly inside primary buttons, secondary buttons, or isolated on the page.

---

## 4. Code Example

```tsx
import { LoadingSpinner, Button } from "@aurora/webkit";

// Inside a button (inherits button's text color automatically)
<Button variant="primary" disabled>
  <LoadingSpinner size={16} className="mr-2" />
  Processing...
</Button>

// Standalone
<div className="flex justify-center text-accent p-8">
  <LoadingSpinner size={32} />
</div>
```
