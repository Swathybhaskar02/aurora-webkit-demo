import React from "react";

/**
 * Returns true when the viewport matches the given media query (mobile by
 * default). SSR-safe: starts as `false` and resolves on mount.
 *
 * @param query A CSS media query. Defaults to `(max-width: 767px)`.
 */
export function useIsMobile(query: string = "(max-width: 767px)"): boolean {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);

    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
