# Aurora Webkit Development Guidelines

Welcome to the Aurora Webkit. Because this design system serves as the source of truth for all of our storefronts, we strictly enforce high standards for architecture, aesthetics, and code quality.

Please read and follow these guidelines carefully before contributing.

---

## 1. Golden Rules of Architecture

1. **No Hardcoded Values:** Components must never hardcode aesthetic properties (colors, border-radii, fonts, shadows) in their TSX or CSS files. Everything must map to a CSS variable defined in `base.css` or inherited from a `suite` or `theme`.
2. **Modularization:** Keep components modular and focused. If a component contains complex logic (e.g., infinite scrolling, layout calculations), extract that logic into a custom hook in `src/hooks/`.
3. **Typography Inheritance:** Do not hardcode specific font families (like `"Outfit"` or `"Cormorant Garamond"`) in components. Text elements should inherit naturally. Use `var(--font-family-theme)` if you absolutely must reference the current font.
4. **Zero Dependency Styling:** We rely purely on modular CSS and CSS custom properties for theming. Avoid adding unnecessary styling libraries. We utilize Tailwind CLI solely for base resets and specific utility generation at build time, but component styling should reside in raw CSS files inside `src/styles/components/`.

## 2. Documentation First

**Specs drive the code, not the other way around.** 

- Before creating a new component, write a specification document in `docs/specs/[component].md`.
- Include the layout structure, visual variants, CSS token mappings, responsive behavior, and developer rules.
- These markdown specs will eventually generate our Design System webpage. If it is not documented, it does not exist.

## 3. Working with Suites and Themes

Understand the difference between a **Suite** and a **Theme**:

- **Suites (`ecom.css`, `portfolio.css`)** handle layout, sizing, typography tracking, and geometry (e.g. sharp vs. rounded corners, full-bleed images vs. inset trays).
- **Themes (`onyx.css`, `warm.css`, `ivory.css`, `frosty.css`)** handle colors, backgrounds, shadows, and textures.

When styling a component, target the `.suite-[name]` class if you need layout differences, and map colors to semantic tokens (`var(--accent)`, `var(--foreground)`) so themes handle the rest natively.

## 4. Code Quality & Standards

1. **Strict TypeScript:** All props must be fully typed and exported.
2. **Forwarding Refs:** Always use `React.forwardRef` for your components to ensure they can be composed cleanly by consumers.
3. **Class Merging:** Use `clsx` to conditionally apply classes and merge consumer `className` props.
4. **Accessibility (a11y):** Ensure interactive elements are usable. Provide `aria-` labels where visual text is missing, handle keyboard focus, and respect `disabled` and `loading` states correctly.

## 5. Security & Publishing

**DO NOT PUBLISH THIS PACKAGE.**
This is a proprietary internal package. The `package.json` contains protections (`"private": true` and a `prepublishOnly` script) to fail local and CI publish attempts. Do not remove these protections under any circumstances.
