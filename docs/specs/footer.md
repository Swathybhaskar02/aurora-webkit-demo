# Design System Specification: Footer Component

This document defines the visual contracts and developer guidelines for the `Footer` organism component in the Aurora Webkit.

---

## 1. Visual Contract & Colors

The `Footer` serves as the anchor of the page. It typically uses the inverted theme colors or standard background colors, depending on the suite's configuration.

| Section | CSS Variable Map | Description |
| :--- | :--- | :--- |
| **Background** | `var(--surface)` or `var(--background)` | Main background of the footer |
| **Borders** | `var(--border)` | Top border separator |
| **Primary Text** | `var(--foreground)` | Section headers |
| **Secondary Text** | `var(--foreground-secondary)` | Links and body text |
| **Muted Text** | `var(--foreground-muted)` | Copyright notices |
| **Hover States** | Text: `var(--accent)` | Link hover effects |

---

## 2. Core Layout Contract

The footer utilizes CSS Grid to automatically flow from a single column on mobile to multi-column layouts on desktop.

```css
.footer-container {
  width: 100%;
  background-color: var(--surface); /* Distinct surface color to separate from body */
  border-top: 1px solid var(--border);
  padding: 4rem 2rem 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr; /* Mobile default */
  gap: 3rem;
  max-width: var(--gallery-asymmetric-max-width-lg, 1040px);
  margin: 0 auto;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    /* Typical layout: 2 columns for brand info, 1 for links, 1 for support */
    grid-template-columns: 2fr 1fr 1fr; 
  }
}

.footer-link {
  display: block;
  color: var(--foreground-secondary);
  text-decoration: none;
  transition: color 0.2s;
  margin-bottom: 0.75rem;
}

.footer-link:hover {
  color: var(--accent);
}
```

---

## 3. Developer Rules

1. **Content Passing**: The WebKit `Footer` should accept structured data props (e.g., `linkGroups`, `socialLinks`, `newsletterComponent`) rather than hardcoding all links inside the WebKit itself.
2. **Logo Area**: Ensure the `BrandLogo` component is rendered in the first column.
3. **Newsletter Form**: The newsletter input should utilize the WebKit `TextInput` and `Button` components.

---

## 4. Code Example

```tsx
import { Footer } from "@aurora/webkit";

const links = [
  { title: "Shop", items: [{ label: "Rings", href: "/rings" }] },
  { title: "Support", items: [{ label: "FAQ", href: "/faq" }] }
];

<Footer linkGroups={links} />
```
