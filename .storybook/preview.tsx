import type { Preview } from "@storybook/react";
import React from "react";
import { useGlobals } from "storybook/preview-api";
import { ThemeProvider } from "../src/components/ThemeProvider.js";
import "../dist/styles.css"; // Load compiled styles

const SUITE_THEMES = {
  ecom: [
    { value: "warm", label: "Warm (Luxury Nude)" },
    { value: "onyx", label: "Onyx (Midnight Luxury)" },
  ],
  portfolio: [
    { value: "ivory", label: "Ivory (Light Elegance)" },
    { value: "frosty", label: "Frosty (Cool Ice)" },
  ],
};

interface SuiteThemeSwitcherProps {
  Story: any;
  context: any;
  globals: any;
  updateGlobals: any;
}

function SuiteThemeSwitcher({ Story, context, globals, updateGlobals }: SuiteThemeSwitcherProps) {
  const suite = (globals && globals.suite) || "ecom";
  const theme = (globals && globals.theme) || "warm";

  const validThemes = SUITE_THEMES[suite as keyof typeof SUITE_THEMES] || SUITE_THEMES.ecom;
  const isValidTheme = validThemes.some((t) => t.value === theme);

  React.useEffect(() => {
    if (!isValidTheme && typeof updateGlobals === "function") {
      const defaultTheme = suite === "portfolio" ? "ivory" : "warm";
      updateGlobals({ theme: defaultTheme });
    }
  }, [suite, theme, isValidTheme, updateGlobals]);

  const activeTheme = isValidTheme ? theme : (suite === "portfolio" ? "ivory" : "warm");
  const isGallery = context.id.includes("allvariantsallthemes") || context.id.includes("buttongallery");

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {!isGallery && (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1.5rem",
            padding: "0.75rem 1.5rem",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            fontSize: "0.85rem",
            fontFamily: "Outfit, sans-serif",
            backdropFilter: "blur(8px)",
            position: "sticky",
            top: 0,
            zIndex: 100,
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.02)",
            color: "#1e293b",
          }}
        >
          {/* Suite Selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontWeight: 600, color: "#64748b" }}>Suite:</span>
            <div style={{ display: "flex", gap: "2px", background: "#f1f5f9", padding: "2px", borderRadius: "6px" }}>
              <button
                onClick={() => typeof updateGlobals === "function" && updateGlobals({ suite: "ecom" })}
                style={{
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  fontWeight: suite === "ecom" ? 600 : 400,
                  backgroundColor: suite === "ecom" ? "#ffffff" : "transparent",
                  color: suite === "ecom" ? "#0f172a" : "#64748b",
                  boxShadow: suite === "ecom" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                  transition: "all 0.2s",
                }}
              >
                E-Commerce
              </button>
              <button
                onClick={() => typeof updateGlobals === "function" && updateGlobals({ suite: "portfolio" })}
                style={{
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  fontWeight: suite === "portfolio" ? 600 : 400,
                  backgroundColor: suite === "portfolio" ? "#ffffff" : "transparent",
                  color: suite === "portfolio" ? "#0f172a" : "#64748b",
                  boxShadow: suite === "portfolio" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                  transition: "all 0.2s",
                }}
              >
                Portfolio
              </button>
            </div>
          </div>

          <div style={{ height: "1rem", width: "1px", backgroundColor: "#cbd5e1" }} />

          {/* Theme Selector (Dynamically Filtered!) */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontWeight: 600, color: "#64748b" }}>Theme:</span>
            <div style={{ display: "flex", gap: "4px" }}>
              {validThemes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => typeof updateGlobals === "function" && updateGlobals({ theme: t.value })}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    border: activeTheme === t.value ? "1px solid #94a3b8" : "1px solid #e2e8f0",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    fontWeight: activeTheme === t.value ? 600 : 400,
                    backgroundColor: activeTheme === t.value ? "#f8fafc" : "#ffffff",
                    color: activeTheme === t.value ? "#0f172a" : "#475569",
                    transition: "all 0.2s",
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Renders Story with wrapper styles */}
      <ThemeProvider theme={activeTheme} suite={suite}>
        <div style={{ padding: isGallery ? "0" : "2rem", flex: 1, background: "var(--background)", color: "var(--foreground)" }}>
          <Story />
        </div>
      </ThemeProvider>
    </div>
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
        <SuiteThemeSwitcher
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