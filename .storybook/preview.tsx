import type { Preview } from "@storybook/react";
import React from "react";
import { useGlobals } from "storybook/preview-api";
import { ThemeProvider } from "../src/components/ThemeProvider.js";
import "../dist/styles.css"; // Load compiled styles

const SUITE_THEMES = {
  ecom: ["warm", "onyx"],
  portfolio: ["ivory", "frosty"],
};

interface ThemeSyncProviderProps {
  Story: any;
  context: any;
  globals: any;
  updateGlobals: any;
}

function ThemeSyncProvider({ Story, context, globals, updateGlobals }: ThemeSyncProviderProps) {
  const suite = (globals && globals.suite) || "ecom";
  const theme = (globals && globals.theme) || "warm";

  const validThemes = SUITE_THEMES[suite as keyof typeof SUITE_THEMES] || SUITE_THEMES.ecom;
  const isValidTheme = validThemes.includes(theme);

  React.useEffect(() => {
    if (!isValidTheme && typeof updateGlobals === "function") {
      const defaultTheme = suite === "portfolio" ? "ivory" : "warm";
      updateGlobals({ theme: defaultTheme });
    }
  }, [suite, theme, isValidTheme, updateGlobals]);

  const activeTheme = isValidTheme ? theme : (suite === "portfolio" ? "ivory" : "warm");
  const isGallery = context.id.includes("allvariantsallthemes") || context.id.includes("buttongallery");

  return (
    <ThemeProvider theme={activeTheme as any} suite={suite as any}>
      <div style={{ padding: isGallery ? "0" : "2rem", minHeight: "100vh", background: "var(--background)", color: "var(--foreground)" }}>
        <Story />
      </div>
    </ThemeProvider>
  );
}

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
      const [globals, updateGlobals] = useGlobals();
      return (
        <ThemeSyncProvider
          Story={Story}
          context={context}
          globals={globals}
          updateGlobals={updateGlobals}
        />
      );
    },
  ],
};

export default preview;