# Design System Specification: Carousel Components

This document defines the visual contracts, logic, and developer guidelines for the Carousel components (`ImageCarousel`, `ProductCarousel`, `CategoryCarousel`) in the Aurora Webkit.

> [!IMPORTANT]
> **Lightweight & Native**
> Based on architectural decisions, WebKit carousels are built using plain React state and native mouse/touch swipe handlers. We do not use heavy third-party libraries (like Swiper or Embla) to maintain minimal bundle size.

---

## 1. Suite-Level Configuration

Carousels rely heavily on standard layout spacing and animation timing tokens from the suite.

| Property | CSS / Token | Description |
| :--- | :--- | :--- |
| **Animation Timing** | `var(--transition-timing-function-vault)` | Smooth cubic-bezier transition for slide changes |
| **Animation Duration**| `700ms` or `0.7s` | Duration of the slide transition (fade or slide) |

---

## 2. Core Variants & Behaviors

WebKit provides three specific carousel variants tailored for e-commerce:

### A. ImageCarousel (Hero Banner)
- **Behavior**: Auto-playing cross-fade transition.
- **Controls**: Pause on hover. Touch/mouse swipe to change slides.
- **Indicators**: Pill-shaped dots at the bottom center. The active dot expands in width (e.g., from `w-2.5` to `w-8`).

### B. ProductCarousel
- **Behavior**: Horizontal scrolling track. Shows multiple items at once depending on viewport (e.g., 2 on mobile, 4 on desktop).
- **Controls**: Left/Right chevron buttons (hidden on mobile, visible on hover on desktop). Native scrollbar hidden.
- **Snap**: CSS `scroll-snap-type: x mandatory` ensures products snap neatly into view.

### C. CategoryCarousel
- **Behavior**: Similar to `ProductCarousel` but specifically styled for circular or rounded-rect category thumbnails.

---

## 3. Core CSS Contract

**For Fade Carousels (ImageCarousel):**
```css
.carousel-fade-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.carousel-fade-slide {
  position: absolute;
  inset: 0;
  transition: opacity 0.7s var(--transition-timing-function-vault);
  opacity: 0;
  z-index: 0;
}

.carousel-fade-slide-active {
  opacity: 1;
  z-index: 1;
}
```

**For Snap Carousels (Product/Category):**
```css
.carousel-snap-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  gap: 1rem;
}

.carousel-snap-track::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}

.carousel-snap-item {
  scroll-snap-align: start;
  flex: 0 0 auto;
}
```

---

## 4. Developer Rules

1. **Auto-Play Management**: `ImageCarousel` must clean up its `setInterval` on component unmount to prevent memory leaks.
2. **Touch/Mouse Handlers**: Store start and end coordinates using `useRef` to calculate the swipe distance (threshold `> 50px`).
3. **Responsive Grids**: For `ProductCarousel`, use CSS media queries to define the width of `.carousel-snap-item` (e.g., `width: calc(50% - 0.5rem)` on mobile, `width: calc(25% - 0.75rem)` on desktop).

---

## 5. Code Example

```tsx
import { ImageCarousel } from "@aurora/webkit";

const banners = [
  { image: "/hero-1.jpg", link: "/collection/new" },
  { image: "/hero-2.jpg", link: "/collection/sale" }
];

<ImageCarousel options={{ images: banners }} />
```
