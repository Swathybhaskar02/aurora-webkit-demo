import type { Preview } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../src/components/ThemeProvider.js";
import "../dist/styles.css"; // Load compiled styles

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
  globalTypes: {
    theme: {
      description: "Select Suite & Theme",
      defaultValue: "ecom-warm",
      toolbar: {
        title: "Theme / Suite",
        icon: "circlehollow",
        items: [
          { value: "ecom-warm", title: "E-Commerce: Warm (Luxury Nude)" },
          { value: "ecom-onyx", title: "E-Commerce: Onyx (Midnight Luxury)" },
          { value: "portfolio-ivory", title: "Portfolio: Ivory (Light Elegance)" },
          { value: "portfolio-frosty", title: "Portfolio: Frosty (Cool Ice)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const selected = context.globals.theme || "ecom-warm";
      const [suite, theme] = selected.split("-");
      const isGallery = context.id.includes("allvariantsallthemes") || context.id.includes("buttongallery");

      return (
        <ThemeProvider theme={theme as any} suite={suite as any}>
          <div style={{ padding: isGallery ? "0" : "2rem", minHeight: "100vh", background: "var(--background)", color: "var(--foreground)" }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;