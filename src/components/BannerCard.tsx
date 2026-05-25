import clsx from "clsx";
import React, { type ElementType, type HTMLAttributes, type ReactNode } from "react";

export interface BannerCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The primary heading of the banner */
  title: ReactNode;
  /** Optional supporting text below the title */
  description?: ReactNode;
  /** The background or split image to display */
  imageUrl?: string;
  /** Accessibility text for the image */
  imageAlt?: string;
  /** The visual layout variant */
  variant?: "hero" | "split" | "promo";
  /** A slot for passing an action button component */
  actionButton?: ReactNode;
  /** Makes the banner a clickable link (if actionButton is not provided, or uses a stretched link if actionButton is provided) */
  href?: string;
  /** Custom link component (e.g., Next.js Link) for routing integration */
  LinkComponent?: ElementType;
  /** If true, the image will be loaded eagerly for better LCP. Defaults to false. */
  priority?: boolean;
}

export const BannerCard = React.forwardRef<HTMLElement, BannerCardProps>(
  (
    {
      title,
      description,
      imageUrl,
      imageAlt,
      variant = "hero",
      actionButton,
      href,
      LinkComponent = "a",
      className,
      priority = false,
      ...rest
    },
    ref
  ) => {
    const wrapWithLink = href && !actionButton;

    const sharedClassName = clsx(
      "card-base card-banner group relative",
      `card-banner-${variant}`,
      wrapWithLink && "card-banner-clickable",
      className
    );

    const innerContent = (
      <>
        {(variant === "hero" || variant === "split") && (
          <div className="card-banner-img-container">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={imageAlt || (typeof title === "string" ? title : "Banner image")}
                className="card-banner-img"
                loading={priority ? "eager" : "lazy"}
              />
            ) : (
              <div className="card-banner-img-fallback" />
            )}
            {variant === "hero" && <div className="card-banner-overlay" />}
          </div>
        )}

        <div className="card-banner-content">
          <div className="card-banner-text">
            <h2 className="card-banner-title">
              {href && actionButton ? (
                <LinkComponent
                  href={href}
                  className="card-stretched-link"
                >
                  {title}
                </LinkComponent>
              ) : (
                title
              )}
            </h2>
            {description && <p className="card-banner-desc">{description}</p>}
          </div>
          
          {actionButton && (
            <div className="card-banner-action">
              {actionButton}
            </div>
          )}
        </div>
      </>
    );

    if (wrapWithLink) {
      return React.createElement(
        LinkComponent,
        { ref, href, className: sharedClassName, ...rest },
        innerContent
      );
    }

    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        className={sharedClassName}
        {...rest}
      >
        {innerContent}
      </div>
    );
  }
);

BannerCard.displayName = "BannerCard";
export default BannerCard;
