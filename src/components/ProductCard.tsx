import clsx from "clsx";
import React, { type ElementType, type HTMLAttributes } from "react";
import { Badge } from "./Badge";
import { Image } from "./Image";

export interface ProductCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Product title */
  title: React.ReactNode;
  /** Secondary details (e.g. material description) */
  subtitle?: React.ReactNode;
  /** Product price */
  price?: React.ReactNode;
  /** Image source URL */
  imageUrl?: string;
  /** Accessibility text for the image */
  imageAlt?: string;
  /** Navigation link URL */
  href?: string;
  /** Text for the status pill badge overlay on the bottom-left of the image */
  badgeText?: string;
  /** Text or number to display inside the circular counter badge on the bottom-right of the image */
  counterText?: string | number;
  /** Action node displayed in an overlay on hover (e.g., Quick Shop, Add to Cart) */
  actionOverlay?: React.ReactNode;
  /** Custom routing integration component (e.g., Next.js Link) */
  LinkComponent?: ElementType;
  /** Slot to override default img tag */
  imageElement?: React.ReactNode;
  /** Layout orientation of the card */
  layout?: "vertical" | "horizontal";
  /** If layout is horizontal, position of the image */
  imagePosition?: "left" | "right";
  /** If true, the image will be loaded eagerly for better LCP. Defaults to false. */
  priority?: boolean;
  /** Object-fit mode for the image. Defaults to 'cover'. */
  imageObjectFit?: "cover" | "contain" | "fill" | "none";
  /** If true, the image wrapper will have a transparent background. Defaults to false. */
  imageTransparent?: boolean;
}

export const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  (
    {
      title,
      subtitle,
      price,
      imageUrl,
      imageAlt,
      href,
      badgeText,
      counterText,
      actionOverlay,
      LinkComponent = "a",
      imageElement,
      className,
      layout = "vertical",
      imagePosition = "right",
      priority = false,
      imageObjectFit = "cover",
      imageTransparent = false,
      ...rest
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "card-base card-product group relative",
          layout === "horizontal" && "card-product--horizontal",
          layout === "horizontal" && `card-product--img-${imagePosition}`,
          className
        )}
        {...rest}
      >
        <div className="card-product-img-container">
          {imageElement
            ? imageElement
            : imageUrl && (
                <Image
                  src={imageUrl}
                  alt={imageAlt || (typeof title === "string" ? title : "Product image")}
                  className="card-product-img"
                  priority={priority}
                  objectFit={imageObjectFit}
                  transparent={imageTransparent}
                />
              )}

          {badgeText && (
            <Badge variant="pill" className="card-badge-position-pill">
              {badgeText}
            </Badge>
          )}

          {actionOverlay && (
            <div className="card-product-overlay" onClick={e => e.stopPropagation()}>
              {actionOverlay}
            </div>
          )}
        </div>

        <div className="card-product-info">
          <div className="card-product-title-row">
            <h3 className="card-product-title">
              {href
                ? React.createElement(
                    LinkComponent,
                    { href, className: "card-stretched-link" },
                    title
                  )
                : title}
            </h3>
            {counterText !== undefined && counterText !== "" && (
              <Badge
                variant="counter"
                count={counterText}
                className="card-badge-position-counter"
              />
            )}
          </div>
          {subtitle && <p className="card-product-subtitle">{subtitle}</p>}
          {price && <div className="card-product-price">{price}</div>}
        </div>
      </div>
    );
  }
);

ProductCard.displayName = "ProductCard";
export default ProductCard;
