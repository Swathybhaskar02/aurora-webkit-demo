import type { Preview } from "@storybook/react";
import React from "react";
import { useGlobals } from "storybook/preview-api";
import { ThemeProvider } from "../src/components/ThemeProvider.js";
import "../src/styles/globals.css"; // Load source styles with Tailwind and theme variables
const suiteThemeMap: Record<string, string[]> = {
  ecom: ["warm", "onyx"],
  portfolio: ["ivory", "frosty"],
};

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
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
    suite: {
      description: "Select Suite",
      defaultValue: "ecom",
      toolbar: {
        title: "Suite",
        icon: "circlehollow",
        items: [
          { value: "ecom", title: "E-Commerce" },
          { value: "portfolio", title: "Portfolio" },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Select Theme (filtered by suite)",
      defaultValue: "warm",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
  { value: "warm", title: "Warm (Luxury Nude)" },
  { value: "onyx", title: "Onyx (Midnight Luxury)" },
  { value: "ivory", title: "Ivory (Light Elegance)" },
  { value: "frosty", title: "Frosty (Cool Ice)" },
],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const [{ suite, theme }, updateGlobals] = useGlobals();
      const selectedSuite = suite;
      const allowedThemes = suiteThemeMap[selectedSuite] || [];
      let selectedTheme = theme;
      if (!allowedThemes.includes(selectedTheme)) {
        selectedTheme = allowedThemes[0] || "warm";
        updateGlobals({ theme: selectedTheme });
      }
      const isGallery = context.id.includes("allvariantsallthemes") || context.id.includes("buttongallery");
      const isFullscreen = context.parameters.layout === "fullscreen";

      return (
        <ThemeProvider theme={selectedTheme as any} suite={selectedSuite as any}>
          <div style={{ padding: isFullscreen || isGallery ? "0" : "2rem", minHeight: "100vh" }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;