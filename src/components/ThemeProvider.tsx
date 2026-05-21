import { createContext, useContext, type ReactNode } from "react";

export type EcomThemeType = "warm" | "onyx";
export type PortfolioThemeType = "ivory" | "frosty";

export type ThemeType = EcomThemeType | PortfolioThemeType;
export type SuiteType = "ecom" | "portfolio";

interface ThemeContextProps {
  theme: ThemeType;
  suite: SuiteType;
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: "warm",
  suite: "ecom",
});

export function useThemeContext() {
  return useContext(ThemeContext);
}

export type ThemeProviderProps =
  | {
      suite?: "ecom";
      theme?: EcomThemeType;
      children: ReactNode;
    }
  | {
      suite: "portfolio";
      theme?: PortfolioThemeType;
      children: ReactNode;
    };

export function ThemeProvider({
  theme,
  suite = "ecom",
  children,
}: ThemeProviderProps) {
  const activeTheme = theme || (suite === "portfolio" ? "ivory" : "warm");

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, suite }}>
      <div className={`suite-${suite} theme-${suite}-${activeTheme} min-h-screen bg-background text-foreground transition-colors duration-300`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
export default ThemeProvider;
