import { createContext, useContext, type ReactElement, type ReactNode } from "react";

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

export function useThemeContext(): ThemeContextProps {
  return useContext(ThemeContext);
}

export interface ThemeProviderProps {
  suite?: SuiteType;
  theme?: ThemeType;
  children: ReactNode;
}

export function ThemeProvider({
  theme,
  suite = "ecom",
  children,
}: ThemeProviderProps): ReactElement {
  const activeTheme = theme || (suite === "portfolio" ? "ivory" : "warm");

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, suite }}>
      <div
        className={`suite-${suite} theme-${suite}-${activeTheme} min-h-screen bg-background text-foreground transition-colors duration-300`}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
export default ThemeProvider;
