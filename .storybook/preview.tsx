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
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    }
  },
  globalTypes: {
    theme: {
      description: "Global theme for components",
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
    suite: {
      description: "Global suite mode for components",
      defaultValue: "ecom",
      toolbar: {
        title: "Suite",
        icon: "grid",
        items: [
          { value: "ecom", title: "E-Commerce" },
          { value: "portfolio", title: "Portfolio" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const { theme, suite } = context.globals;
      let activeTheme = theme;
      if (suite === "portfolio" && theme !== "ivory" && theme !== "frosty") {
        activeTheme = "ivory";
      } else if (suite === "ecom" && theme !== "warm" && theme !== "onyx") {
        activeTheme = "warm";
      }
      return (
        <ThemeProvider theme={activeTheme} suite={suite}>
          <div style={{ padding: "2rem" }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;