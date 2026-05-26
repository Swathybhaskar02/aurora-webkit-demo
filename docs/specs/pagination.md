# Design System Specification: Pagination Component

This document defines the visual contracts and developer guidelines for the `Pagination` component in the Aurora Webkit.

---

## 1. Visual Contract & Colors

The `Pagination` component uses secondary button styling for inactive pages and primary accent styling for the active page.

| State | CSS Variable Map | Description |
| :--- | :--- | :--- |
| **Inactive Page** | Text: `var(--foreground)`, Bg: `transparent` | Standard page number |
| **Hover Page** | Text: `var(--accent)`, Bg: `transparent` | Hover state |
| **Active Page** | Bg: `var(--accent)`, Text: `var(--background)` | Current page |
| **Disabled Chevron**| Opacity: `0.5`, Pointer-events: `none` | Previous/Next buttons at bounds |

---

## 2. Core CSS Contract

```css
.pagination-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.pagination-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  font-family: inherit;
  font-weight: 500;
  border-radius: var(--btn-border-radius, 0.375rem);
  color: var(--foreground);
  transition: all 0.2s var(--transition-timing-function-vault);
  cursor: pointer;
  border: 1px solid transparent;
}

.pagination-item:hover:not(:disabled) {
  color: var(--accent);
  border-color: var(--border);
}

.pagination-item-active {
  background-color: var(--accent);
  color: var(--background);
  border-color: var(--accent);
}

.pagination-item-active:hover {
  /* Active item doesn't change on hover */
  color: var(--background);
}
```

---

## 3. Developer Rules

1. **Dumb Component**: The component must not fetch data or manage the URL query parameters. It receives `currentPage`, `totalPages`, and an `onPageChange` callback.
2. **Ellipsis Logic**: If `totalPages` is large (e.g., > 7), the component should render an ellipsis (`...`) to truncate the middle pages (e.g., `1 2 ... 8 9 10 ... 20`).
3. **Accessibility**: Use `<nav aria-label="Pagination">` wrapper. Active page should have `aria-current="page"`.

---

## 4. Code Example

```tsx
import { Pagination } from "@aurora/webkit";

<Pagination 
  currentPage={3} 
  totalPages={12} 
  onPageChange={(page) => handlePageChange(page)} 
/>
```
