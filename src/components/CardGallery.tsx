import clsx from "clsx";
import React, { type HTMLAttributes } from "react";
import { useGridColumns } from "../hooks/useGridColumns";

export type GalleryLayout = "grid" | "asymmetric" | "carousel";
export type GalleryGap = "sm" | "md" | "lg" | "xl";

export interface CardGalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The cards to display in the gallery */
  children: React.ReactNode;
  /** Layout style of the gallery */
  layout?: GalleryLayout;
  /** Optional gallery section title */
  title?: React.ReactNode;
  /** Optional gallery section description/subtitle */
  subtitle?: React.ReactNode;
  /** Custom columns mapping for responsive adjustments (Grid layout only) */
  columns?: number | { sm?: number; md?: number; lg?: number };
  /** Gap size between cards */
  gap?: GalleryGap;
}

export const CardGallery = React.forwardRef<HTMLDivElement, CardGalleryProps>(
  (
    {
      children,
      layout = "grid",
      title,
      subtitle,
      columns,
      gap = "lg",
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const customStyles = useGridColumns("gallery", columns, style);

    return (
      <div
        ref={ref}
        className={clsx("gallery-container", className)}
        style={customStyles}
        {...rest}
      >
        {(title || subtitle) && (
          <div className="gallery-header">
            {title && <h2 className="gallery-title">{title}</h2>}
            {subtitle && <p className="gallery-subtitle">{subtitle}</p>}
          </div>
        )}
        <div
          className={clsx(
            "gallery-track",
            `gallery-${layout}`,
            `gap-${gap}`
          )}
        >
          {children}
        </div>
      </div>
    );
  }
);

CardGallery.displayName = "CardGallery";
export default CardGallery;
