import clsx from "clsx";
import React, { type HTMLAttributes } from "react";
import { useGridColumns } from "../hooks/useGridColumns";

export interface SplitCardGalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Elements/Cards to display on the left side of the split layout */
  leftChildren: React.ReactNode;
  /** Elements/Cards to display on the right side of the split layout */
  rightChildren: React.ReactNode;
  /** Optional gallery section title */
  title?: React.ReactNode;
  /** Optional gallery section description/subtitle */
  subtitle?: React.ReactNode;
  /** Optional header title displayed above the left pane */
  leftTitle?: React.ReactNode;
  /** Optional header title displayed above the right pane */
  rightTitle?: React.ReactNode;
  /** Columns configuration for the left side (Default: 3 on desktop) */
  leftColumns?: number | { sm?: number; md?: number; lg?: number; xl?: number; xxl?: number };
  /** Columns configuration for the right side (Default: 3 on desktop) */
  rightColumns?: number | { sm?: number; md?: number; lg?: number; xl?: number; xxl?: number };
  /** Layout style on mobile/tablet viewports: 'stack' or 'carousel' (Default: 'carousel') */
  mobileLayout?: "stack" | "carousel";
  /** Toggle premium reflection effect below cards (Default: true) */
  enableReflection?: boolean;
}

export const SplitCardGallery = React.forwardRef<HTMLDivElement, SplitCardGalleryProps>(
  (
    {
      leftChildren,
      rightChildren,
      title,
      subtitle,
      leftTitle,
      rightTitle,
      leftColumns = { sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 },
      rightColumns = { sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 },
      mobileLayout = "carousel",
      enableReflection = true,
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const leftStyles = useGridColumns("split", leftColumns);
    const rightStyles = useGridColumns("split", rightColumns);

    const galleryContent = (
      <div className="gallery-split-container">
        {/* Left pane */}
        <div className="gallery-split-pane-wrapper">
          {leftTitle && <h3 className="gallery-split-pane-title">{leftTitle}</h3>}
          <div
            className={clsx(
              "gallery-split-pane",
              mobileLayout === "carousel" && "gallery-split-pane-carousel"
            )}
            style={leftStyles}
          >
            {leftChildren}
          </div>
        </div>

        {/* Right pane */}
        <div className="gallery-split-pane-wrapper">
          {rightTitle && <h3 className="gallery-split-pane-title">{rightTitle}</h3>}
          <div
            className={clsx(
              "gallery-split-pane",
              mobileLayout === "carousel" && "gallery-split-pane-carousel"
            )}
            style={rightStyles}
          >
            {rightChildren}
          </div>
        </div>
      </div>
    );

    return (
      <div
        ref={ref}
        className={clsx("gallery-container", className)}
        style={style}
        {...rest}
      >
        {(title || subtitle) && (
          <div className="gallery-header">
            {title && <h2 className="gallery-title">{title}</h2>}
            {subtitle && <p className="gallery-subtitle">{subtitle}</p>}
          </div>
        )}

        {enableReflection ? (
          <div className="luxury-reflection-wrapper">
            <div className="luxury-reflection-track">
              {galleryContent}
            </div>
            <div className="luxury-reflection-fade" />
          </div>
        ) : (
          galleryContent
        )}
      </div>
    );
  }
);

SplitCardGallery.displayName = "SplitCardGallery";
export default SplitCardGallery;
