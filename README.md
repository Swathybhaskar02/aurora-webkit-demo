# Aurora Webkit 🌌

Aurora Webkit is a zero-dependency, highly reusable, and strictly typed React UI design system built specifically for Aurora Storefronts. 

It provides luxury, modern, and high-performance components specifically designed for two primary storefront types ("suites"): **E-Commerce** and **Portfolio**.

## ⚠️ Private Package Warning
**This package is proprietary and strictly private.** It must **never** be published to any remote NPM registry. The `package.json` is configured with `"private": true` and a failing `prepublishOnly` script to prevent accidental publication.

## 🚀 Getting Started

### Development
We use [Storybook](https://storybook.js.org/) for isolated component development and visual testing.

```bash
# Install dependencies
npm install

# Start Storybook locally
npm run storybook
```

### Build & Testing
```bash
# Build JS/TS and CSS
npm run build

# Run unit tests via Vitest
npm run test
```

## 🎨 Theming & Suites
Aurora Webkit components are stateless to styling; their visual appearance is entirely driven by CSS Custom Properties (variables) through a robust theming architecture. 

**Suites** define the structural geometry (e.g. padding, border-radius, layout paradigms):
- **E-Commerce**: Rich, soft, luxurious. Geared towards product purchasing.
- **Portfolio**: Sharp, minimal, editorial. Geared towards case studies and brand storytelling.

**Themes** define the color palettes and typography:
- `onyx` (Dark mode, gold accents, rich textures)
- `warm` (Light mode, champagne/cream, warm luxury)
- `ivory` (Light mode, high-contrast monochrome, sharp)
- `frosty` (Light mode, cool tones, technical)

Use the `ThemeProvider` to wrap your application:
```tsx
import { ThemeProvider, Button } from "@aurora/webkit";

function App() {
  return (
    <ThemeProvider suite="ecom" theme="onyx">
      <Button variant="primary">Shop Collection</Button>
    </ThemeProvider>
  );
}
```

## 📖 Component Specifications
Detailed architectural specs and design rules can be found in the `docs/specs/` directory. All components strictly adhere to these guidelines.

## 🤝 Contributing & Guidelines
Please read the [CONTRIBUTING.md](./CONTRIBUTING.md) file for the strict architectural and design guidelines you must follow before modifying or creating new components.
