# Design System Specification: SplitCardGallery

This document defines the layout structure, visual specifications, CSS class contracts, responsive behaviors, and code examples for the `SplitCardGallery` component in the Aurora Webkit.

---

## 1. Component Overview

The `SplitCardGallery` is a premium layout component designed to present two distinct groups of items—typically `CollectionCard`s on the left and `ProductCard`s on the right—side-by-side in a responsive and visually striking manner.

---

## 2. API Reference (Props)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `leftChildren` | `ReactNode` | *(Required)* | Elements or cards to display on the left side panel. |
| `rightChildren` | `ReactNode` | *(Required)* | Elements or cards to display on the right side panel. |
| `title` | `ReactNode` | `undefined` | Optional main gallery section heading. |
| `subtitle` | `ReactNode` | `undefined` | Optional main gallery section description/subheading. |
| `leftTitle` | `ReactNode` | `undefined` | Optional section-level header label displayed above the left pane. |
| `rightTitle` | `ReactNode` | `undefined` | Optional section-level header label displayed above the right pane. |
| `leftColumns` | `number \| ColumnConfig` | `{ sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 }` | Responsive column grid layout for the left side pane. |
| `rightColumns` | `number \| ColumnConfig` | `{ sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 }` | Responsive column grid layout for the right side pane. |
| `mobileLayout` | `"stack" \| "carousel"` | `"carousel"` | Determines layout rendering on mobile/tablet viewports (< 1024px). |
| `enableReflection` | `boolean` | `true` | Enables/disables the premium box-reflection effect beneath the gallery. |

### ColumnConfig Type
```typescript
interface ColumnConfig {
  sm?: number;
  md?: number;
  lg?: number;
}
```

---

## 3. Responsive Layout Strategy

The gallery automatically adapts across breakpoints utilizing pure CSS media queries to prevent screen size lag or React hydration mismatches:

### 3.1 Desktop Viewports (>= 1024px)
- **Structure**: Renders as a 2-column split panel (`50% / 50%` split width).
- **Left Pane Grid**: Renders cards inside a grid defined by `leftColumns` (default is 3 columns).
- **Right Pane Grid**: Renders cards inside a grid defined by `rightColumns` (default is 3 columns).
- **Reflection**: If `enableReflection` is `true`, a subtle box-reflection is mirrored beneath the container, smoothly fading out at the bottom.

### 3.2 Mobile/Tablet Viewports (< 1024px)
- **Structure**: The left and right panels stack vertically (1 column grid layout, left pane on top, right pane on bottom).
- **Pane Titles**: `leftTitle` and `rightTitle` are displayed directly above their respective panes as secondary headings for clear division.
- **Reflection**: The box-reflection is automatically hidden (`-webkit-box-reflect: none`) to optimize rendering performance and avoid visual glitches on touch/scroll surfaces.
- **Pane Behavior (Based on `mobileLayout`)**:
  - **`stack`**: Cards stack vertically and follow the grid columns mapping (e.g. 1 column on mobile, 2 columns on tablet).
  - **`carousel`**: Collapses each panel into a touch-friendly, horizontally scrollable swipe carousel:
    - **Bleeding Edge-to-Edge**: The carousel track uses negative horizontal margins and positive padding offsets to bleed seamlessly to the screen edge.
    - **Fractional Visual Hint**: Cards use a fractional width (`flex: 0 0 82%` on mobile, `flex: 0 0 45%` on tablet) so the trailing card peek acts as an visual scroll hint.
    - **Scroll Customization**: Scrollbars are hidden completely, and smooth Webkit momentum scrolling (`-webkit-overflow-scrolling: touch`) is enabled.

---

## 4. CSS Class Contracts & Variables

### CSS Custom Variables
- `--split-cols-sm`: Grid columns on small/mobile screens.
- `--split-cols-md`: Grid columns on medium/tablet screens.
- `--split-cols-lg`: Grid columns on large/desktop screens.

### Class Name References
- `.gallery-split-container`: The outer container wrapping both left and right panes.
- `.gallery-split-pane`: Pane grid container holding left/right children.
- `.gallery-split-pane-carousel`: Flex-row scroll container applied on mobile viewports.
- `.gallery-split-pane-title`: Styled section title rendered above left/right panes.
- `.luxury-reflection-wrapper`: Wrapper handling padding and bounds for reflections.
- `.luxury-reflection-track`: Track element applying the `-webkit-box-reflect` mask.
- `.luxury-reflection-fade`: Overlay layer applying gradient masking to fade the reflection.

---

## 5. Code Example

### Split Luxury Showcase (Onyx Theme)
Below is an example of implementing the split luxury gallery containing existing `CollectionCard` and `ProductCard` components:

```tsx
import { ThemeProvider, SplitCardGallery, CollectionCard, ProductCard, Button } from "@aurora/webkit";
import { ShoppingBag } from "lucide-react";

const collections = [
  { title: "Featured Rings", image: <RingSVG /> },
  { title: "Featured Earrings", image: <EarringsSVG /> },
  { title: "Featured Bangles", image: <BangleSVG /> }
];

const products = [
  {
    title: "The Empress Ring",
    subtitle: "22k gold, diamond clusters",
    price: "$4,500",
    imageUrl: "/images/empress.jpg",
    badgeText: "Price Lock Enabled",
    counterText: 10
  },
  {
    title: "Bloom Drop Earrings",
    subtitle: "22k",
    price: "$2,800",
    imageUrl: "/images/earrings.jpg",
    counterText: 10
  },
  {
    title: "Serenity Bangle",
    subtitle: "22k",
    price: "$3,200",
    imageUrl: "/images/bangle.jpg",
    counterText: "09"
  }
];

<ThemeProvider suite="ecom" theme="onyx">
  <SplitCardGallery
    title="Exquisite Showcase"
    subtitle="Explore our signature collections and products side-by-side."
    leftTitle="Curated Collections"
    rightTitle="Fine Jewelry Pieces"
    leftColumns={{ sm: 1, md: 2, lg: 3 }}
    rightColumns={{ sm: 1, md: 2, lg: 3 }}
    mobileLayout="carousel"
    enableReflection={true}
    leftChildren={
      collections.map((col, idx) => (
        <CollectionCard
          key={idx}
          title={col.title}
          imageElement={col.image}
          frameVariant="raw"
          href="#"
        />
      ))
    }
    rightChildren={
      products.map((prod, idx) => (
        <ProductCard
          key={idx}
          title={prod.title}
          subtitle={prod.subtitle}
          price={prod.price}
          imageUrl={prod.imageUrl}
          badgeText={prod.badgeText}
          counterText={prod.counterText}
          actionOverlay={
            <Button variant="primary" shape="rounded" icon={<ShoppingBag size={14} />}>
              Add to Cart
            </Button>
          }
          href="#"
        />
      ))
    }
  />
</ThemeProvider>
```
