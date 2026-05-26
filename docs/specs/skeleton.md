# Design System Specification: Skeleton Component

This document defines the visual contracts and developer guidelines for the `Skeleton` (also known as Shimmer) component in the Aurora Webkit.

---

## 1. Suite-Level Configuration & Colors

Skeletons represent loading states for layout blocks (cards, text, avatars). They use theme variables to ensure they blend naturally into light or dark mode suites without blinding the user.

| Property | CSS Variable Map | Description |
| :--- | :--- | :--- |
| **Background Color** | `var(--border)` or `var(--foreground-muted)` (20% opacity) | Base block color |
| **Shimmer Gradient** | Derived from `var(--background)` | The animated sweeping light effect |
| **Border Radius** | Maps to standard suite shapes (`var(--btn-border-radius)`) | Rounded corners matching the suite |

---

## 2. Core CSS Contract

The Skeleton effect relies on an infinite linear translation of a background gradient.

```css
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.skeleton-base {
  position: relative;
  overflow: hidden;
  background-color: var(--border);
  border-radius: var(--btn-border-radius, 0.375rem); /* Inherit default suite radius */
}

/* The sweeping light effect */
.skeleton-base::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateX(-100%);
  /* A soft gradient using the theme background color to create the "shine" */
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    color-mix(in srgb, var(--background) 40%, transparent) 20%,
    color-mix(in srgb, var(--background) 40%, transparent) 60%,
    rgba(255, 255, 255, 0)
  );
  animation: shimmer 2s infinite;
}

/* Specific Shapes */
.skeleton-circle {
  border-radius: 50%;
}
```

> [!NOTE]
> The `color-mix` with `var(--background)` ensures that the "shine" effect works correctly whether the suite is in a light theme (white shine) or a dark theme (dark grey shine), creating a seamless loading experience.

---

## 3. Developer Rules

1. **Responsiveness**: The component should accept `width` and `height` props. By default, `width="100%"` allows it to fill its flex/grid container. 
2. **Composability**: Provide building blocks. Developers should combine multiple skeletons (e.g., one circle + three rectangles) to build complex "Loading Cards" directly in the frontend app, rather than WebKit trying to pre-build every possible loading state layout.

---

## 4. Code Example

```tsx
import { Skeleton } from "@aurora/webkit";

// A product card loading state
<div className="flex flex-col gap-3 w-full">
  {/* Image block */}
  <Skeleton height="300px" className="rounded-xl" />
  
  {/* Title block */}
  <Skeleton height="24px" width="70%" />
  
  {/* Price block */}
  <Skeleton height="20px" width="30%" />
</div>
```
