import type { CSSProperties } from "react";
import React from "react";

export type ColumnConfig = {
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xxl?: number;
};

/**
 * Hook to convert a column number or object configuration into CSS variables
 * for grid layout generation.
 *
 * @param prefix The prefix for the CSS variables (e.g., 'gallery' -> '--gallery-cols-sm')
 * @param columns Number or ColumnConfig object defining grid layouts
 * @param baseStyle Optional base style object to extend
 * @returns CSSProperties object enriched with column variables
 */
export function useGridColumns(
  prefix: string,
  columns?: number | ColumnConfig,
  baseStyle?: CSSProperties
): CSSProperties {
  return React.useMemo(() => {
    const customStyles = { ...baseStyle } as React.CSSProperties & Record<string, unknown>;

    if (typeof columns === "number") {
      customStyles[`--${prefix}-cols-sm`] = columns;
      customStyles[`--${prefix}-cols-md`] = columns;
      customStyles[`--${prefix}-cols-lg`] = columns;
      customStyles[`--${prefix}-cols-xl`] = columns;
      customStyles[`--${prefix}-cols-xxl`] = columns;
    } else if (columns) {
      if (columns.sm !== undefined) customStyles[`--${prefix}-cols-sm`] = columns.sm;
      if (columns.md !== undefined) customStyles[`--${prefix}-cols-md`] = columns.md;
      if (columns.lg !== undefined) customStyles[`--${prefix}-cols-lg`] = columns.lg;
      if (columns.xl !== undefined) customStyles[`--${prefix}-cols-xl`] = columns.xl;
      if (columns.xxl !== undefined) customStyles[`--${prefix}-cols-xxl`] = columns.xxl;
    }

    return customStyles;
  }, [prefix, columns, baseStyle]);
}
