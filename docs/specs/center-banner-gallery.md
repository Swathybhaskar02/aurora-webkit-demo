# Design System Specification: CenterBannerGallery

This document defines the layout structure, responsive behaviors, visual contracts, and developer guidelines for the `CenterBannerGallery` component in the Aurora Webkit.

---

## 1. Component Overview

The `CenterBannerGallery` is a flagship component designed to highlight a main feature (Hero Banner) surrounded by associated products (`ProductCard`s). The layout is dynamic and relies on CSS Grid with `dense` flow on desktop to seamlessly wrap product cards around the hero banner, and it gracefully degrades into a touch-enabled continuous infinite scroll carousel on mobile and tablet.

---

## 2. API Reference (Props)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `collection` | `Omit<BannerCardProps, "variant" \| "className">` | *(Required)* | Configuration for the central hero banner collection feature. |
| `products` | `Array<Omit<ProductCardProps, "layout" \| "className" \| "id"> & { id: string \| number }>` | *(Required)* | Array of product cards to display around the hero banner. Must include an `id` field. |
| `title` | `ReactNode` | `undefined` | Optional main gallery section heading. |
| `subtitle` | `ReactNode` | `undefined` | Optional main gallery section description/subheading. |

---

## 3. Responsive Layout Strategy

The gallery adapts automatically across breakpoints to provide an optimal viewing experience.

### 3.1 Desktop Viewports (>= 1024px)
- **Structure**: 3-column dense CSS Grid (`grid-auto-flow: dense`).
- **Hero Banner**: Anchored dynamically to the center using `grid-column: 2 / 3`. It spans multiple rows (`var(--hero-span, 2)`) to take up prominent real estate.
- **Product Flow**: Surrounding products naturally flow into the available columns (left and right of the banner, and beneath it).
- **Product Orientation**: Product cards are forced into the `horizontal` layout variant, adapting to the grid flow.

### 3.2 Tablet Viewports (768px - 1023px)
- **Structure**: 2-column grid.
- **Hero Banner**: Spans fully across both columns (`grid-column: 1 / -1`) at the top of the section.
- **Carousel Mode**: Product cards collapse into the seamless continuous infinite scroll carousel below the hero banner.

### 3.3 Mobile Viewports (< 768px)
- **Structure**: 1-column layout.
- **Hero Banner**: Takes up full width. Typography gracefully scales down using `clamp()` functions.
- **Carousel Mode**: Same smooth infinite scroll carousel as tablet.

---

## 4. Infinite Scroll Carousel

On mobile and tablet viewports, the grid is replaced by a native-scrolling infinite carousel.

- **Seamless Looping**: The component uses a modularized custom hook (`useInfiniteScrollLoop`) to create a perfectly seamless infinite scroll experience.
- **Clone Sets**: The `products` array is duplicated into three "sets" (Set 1: Left Clones, Set 2: Real Items, Set 3: Right Clones) inside the DOM. The hook intelligently snaps the scrollbar offset from clone boundaries to the real boundaries silently, ensuring uninterrupted momentum.
- **Hardware Acceleration**: Items use `transform: translateZ(0)` and `backface-visibility: hidden` to ensure GPU-accelerated rendering and prevent scroll lag.
- **Edge Bleed**: The carousel track uses a `-webkit-mask-image` gradient to smoothly fade out items as they approach the left and right edges.

---

## 5. Developer Rules & Best Practices

1. **Limit Product Count**: For optimal grid flow and to prevent excessive DOM nodes in the infinite carousel, limit the `products` array to **7 items or fewer**.
2. **Hook Modularization**: The `useInfiniteScrollLoop` is a standalone hook in `src/hooks/useInfiniteScrollLoop.ts`. Do not duplicate this logic into other files. If another component needs an infinite slider, reuse the hook.
3. **No Hardcoded Styles**: The `CenterBannerGallery` uses `var(--spacing-*)` variables. Ensure any custom spacing overrides are performed via the Theme Provider or global variables, not by editing the core CSS file.
4. **Hero Banner Variant Enforcement**: The `collection` prop automatically inherits `variant="hero"` and `priority={true}` within the component tree. You do not need to explicitly set these in the parent scope.

---

## 6. Code Example

```tsx
import { ThemeProvider, CenterBannerGallery, Button } from "@aurora/webkit";

const mockCollection = {
  title: "The Solstice Line",
  description: "Bathing in eternal light. Discover the new summer assortment.",
  imageUrl: "/images/solstice.jpg",
  href: "/collections/solstice",
  actionButton: <Button variant="primary">Explore</Button>
};

const mockProducts = [
  { id: 1, title: "Sunflare Ring", price: "$1,200", imageUrl: "/images/p1.jpg" },
  { id: 2, title: "Eclipse Pendant", price: "$950", imageUrl: "/images/p2.jpg" },
  { id: 3, title: "Dawn Earrings", price: "$1,100", imageUrl: "/images/p3.jpg" },
  { id: 4, title: "Dusk Bracelet", price: "$1,450", imageUrl: "/images/p4.jpg" },
  { id: 5, title: "Horizon Watch", price: "$3,200", imageUrl: "/images/p5.jpg" }
];

<ThemeProvider suite="ecom" theme="onyx">
  <CenterBannerGallery
    title="Curated Assortments"
    subtitle="Featured for you"
    collection={mockCollection}
    products={mockProducts}
  />
</ThemeProvider>
```
