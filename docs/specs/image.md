# Design System Specification: Image Component

This document defines the visual contracts and developer guidelines for the `Image` component in the Aurora Webkit.

> [!IMPORTANT]
> **Next.js Integration**
> Because `aurora-frontend` uses Next.js, the WebKit `Image` component serves as a robust wrapper around `next/image`. It provides built-in fallback handling, optional skeleton loading states, and consistent aspect ratios.

---

## 1. Visual Contract

The `Image` component enforces strict aspect ratios and object-fit rules to ensure images never break layouts, regardless of the source file's original dimensions.

| Property | CSS / Behavior | Description |
| :--- | :--- | :--- |
| **Object Fit** | `object-cover` | Ensures images fill their container without stretching |
| **Fallback** | Shimmer | Shows a `Skeleton` shimmer effect while loading |
| **Error Handling**| Fallback Asset | Displays a standard "Image not found" placeholder if the src fails |

---

## 2. Core CSS Contract

The CSS ensures the container holds space while the image loads, preventing Cumulative Layout Shift (CLS).

```css
.image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--border); /* Base color behind the image */
}

/* Optional wrapper classes to enforce specific aspect ratios */
.image-aspect-square { aspect-ratio: 1 / 1; }
.image-aspect-video { aspect-ratio: 16 / 9; }
.image-aspect-portrait { aspect-ratio: 4 / 5; }

.image-content {
  /* Using standard Tailwind classes next/image generates */
  object-fit: cover;
  transition: opacity 0.3s ease;
}

.image-loading {
  opacity: 0;
}

.image-loaded {
  opacity: 1;
}
```

---

## 3. Developer Rules

1. **Required Dimensions**: `next/image` requires `width` and `height`, or the `fill` prop. The WebKit component should default to `fill=true` and expect the consumer to size the parent `.image-wrapper` container.
2. **Base URLs**: The component should automatically prepend the `NEXT_PUBLIC_BAGISTO_ENDPOINT` or asset domain to relative paths if necessary (as seen in the current `ImageCarousel` implementation).
3. **Lazy Loading**: `priority` should default to `false` (lazy loading) unless explicitly set to `true` for hero images or LCP elements.

---

## 4. Code Example

```tsx
import { Image } from "@aurora/webkit";

// Standard usage inside a fixed container
<div className="relative w-[300px] h-[400px] rounded-xl overflow-hidden">
  <Image 
    src="/path/to/product.jpg" 
    alt="Diamond Ring" 
    aspectRatio="portrait"
  />
</div>
```
