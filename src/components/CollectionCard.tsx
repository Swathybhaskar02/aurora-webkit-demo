import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import React, { type ElementType, type HTMLAttributes } from "react";
import { Image } from "./Image";

export interface CollectionCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Title of the collection */
  title: React.ReactNode;
  /** Optional subtitle or label below the title */
  subtitle?: React.ReactNode;
  /** Image source URL */
  imageUrl?: string;
  /** Accessibility text for the image */
  imageAlt?: string;
  /** URL reference for navigation */
  href?: string;
  /** Custom link component (e.g., Next.js Link) for routing integration */
  LinkComponent?: ElementType;
  /** Custom image element slot to override default img element */
  imageElement?: React.ReactNode;
  /** Framing style for the collection image */
  frameVariant?: "dome" | "circle" | "square" | "raw";
  /** Layout orientation */
  layout?: "horizontal" | "vertical";
}

export const CollectionCard = React.forwardRef<HTMLDivElement, CollectionCardProps>(
  (
    {
      title,
      subtitle,
      imageUrl,
      imageAlt,
      href,
      LinkComponent = "a",
      imageElement,
      frameVariant = "raw",
      layout = "horizontal",
      className,
      ...rest
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "card-base card-collection group relative",
          layout === "vertical" && "card-collection--vertical",
          className
        )}
        {...rest}
      >
        <div className="card-collection-content flex flex-col justify-between h-full pr-2">
          <div>
            <h3 className="card-collection-title">
              {href
                ? React.createElement(
                    LinkComponent,
                    { href, className: "card-stretched-link" },
                    title
                  )
                : title}
            </h3>
            {subtitle && <div className="card-collection-subtitle">{subtitle}</div>}
          </div>
          <div>
            <span className="card-collection-btn" aria-hidden="true">
              <ChevronRight size={18} />
            </span>
          </div>
        </div>
        <div className={clsx("card-collection-img-wrapper", `frame-${frameVariant}`)}>
          {imageElement
            ? imageElement
            : imageUrl && (
                <Image
                  src={imageUrl}
                  alt={imageAlt || (typeof title === "string" ? title : "Collection image")}
                  className="card-collection-img"
                  transparent={frameVariant === "raw"}
                  objectFit={frameVariant === "raw" ? "contain" : "cover"}
                />
              )}
        </div>
      </div>
    );
  }
);

CollectionCard.displayName = "CollectionCard";
export default CollectionCard;
