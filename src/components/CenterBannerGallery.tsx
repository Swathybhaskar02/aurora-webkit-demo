import clsx from "clsx";
import { motion } from "framer-motion";
import React, { type HTMLAttributes } from "react";
import BannerCard, { type BannerCardProps } from "./BannerCard";
import ProductCard, { type ProductCardProps } from "./ProductCard";
import { useInfiniteScrollLoop } from "../hooks/useInfiniteScrollLoop";
import { useIsMobile } from "../hooks/useIsMobile";
import { useSemicircleSpin } from "../hooks/useSemicircleSpin";
import { MobileFlipScrollContext } from "./MobileFlipScrollContext";
import "../styles/components/center-banner-gallery.css";

type Collection = Omit<BannerCardProps, "variant" | "className">;

/** Mobile gem layout (position, size, stacking, fan origin) as inline CSS vars. */
const ARC_GEMS = [
  { left: "30%", top: "11%", size: "21%", z: 3, originY: "360%" },
  { left: "61%", top: "23%", size: "25%", z: 4, originY: "210%" },
  { left: "80%", top: "39%", size: "30%", z: 5, originY: "80%" },
  { left: "81%", top: "61%", size: "28%", z: 5, originY: "20%" },
  { left: "61%", top: "77%", size: "25%", z: 4, originY: "-120%" },
  { left: "30%", top: "89%", size: "21%", z: 3, originY: "-270%" },
] as const;

export interface CenterBannerGalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The central featured banner collection */
  collection: Collection;
  /** The surrounding product cards */
  products: Array<Omit<ProductCardProps, "layout" | "className" | "id"> & { id: string | number }>;
  /** Optional gallery section title */
  title?: React.ReactNode;
  /** Optional gallery section description/subtitle */
  subtitle?: React.ReactNode;
  /** Mobile-only: collection banners cycled by the spinning semicircle disc */
  flipCategories?: Collection[];
}

export const CenterBannerGallery = React.forwardRef<HTMLDivElement, CenterBannerGalleryProps>(
  ({ collection, products, title, subtitle, className, flipCategories, ...rest }, ref) => {
    const trackRef = React.useRef<HTMLDivElement>(null);

    // Infinite loop wrapping on swipe, but no auto-scroll (speed 0)
    useInfiniteScrollLoop(trackRef, 0);

    const isMobile = useIsMobile();
    const categories =
      flipCategories && flipCategories.length > 1 ? flipCategories : null;
    const useFlip = isMobile && !!categories;

    const scrollProgress = React.useContext(MobileFlipScrollContext);
    const {
      rotate,
      gemsCollapsed,
      currentIdx,
      frontCollection,
      backCollection,
      heroTitle,
      frontTitle,
      backTitle,
      onTap: handleFlip,
    } = useSemicircleSpin({
      collection,
      categories,
      enabled: useFlip,
      scrollProgress,
    });
    const headingUid = React.useId();

    return (
      <div ref={ref} className={clsx("gallery-container", className)} {...rest}>
        {(title || subtitle) && (
          <div className="gallery-header">
            {title && <h2 className="gallery-title">{title}</h2>}
            {subtitle && <p className="gallery-subtitle">{subtitle}</p>}
          </div>
        )}

        <div className="center-banner-gallery">
          {/* Hero: spinning disc on mobile, static banner on desktop/tablet */}
          {useFlip ? (
            <div
              className="center-banner-hero center-banner-hero-flip"
              style={{ "--hero-span": 2 } as React.CSSProperties}
            >
              <motion.div
                className="center-banner-flip"
                style={{ rotate }}
                onClick={handleFlip}
                role="button"
                tabIndex={0}
                aria-label="Show next collection"
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleFlip();
                  }
                }}
              >
                <div className="center-banner-flip-face center-banner-flip-front">
                  <BannerCard
                    variant="hero"
                    priority={true}
                    className="w-full h-full"
                    {...frontCollection}
                  />
                </div>
                <div className="center-banner-flip-face center-banner-flip-back">
                  <BannerCard
                    variant="hero"
                    priority={true}
                    className="w-full h-full"
                    {...backCollection}
                  />
                </div>
              </motion.div>

              {/* Position indicator dots */}
              <div className="center-banner-flip-dots" aria-hidden="true">
                {categories!.map((_, i) => (
                  <span key={i} className={i === currentIdx ? "active" : ""} />
                ))}
              </div>

              {/* Titles ride the disc's rotation so they travel with the spin */}
              <motion.div
                className="center-banner-heading-wheel"
                style={{ rotate }}
                aria-hidden="true"
              >
                {[
                  { face: "front", title: frontTitle },
                  { face: "back", title: backTitle },
                ].map(({ face, title }) => {
                  const arcId = `cbgHeadingArc-${headingUid}-${face}`;
                  return (
                    <svg
                      key={face}
                      className={clsx(
                        "center-banner-heading",
                        `center-banner-heading-${face}`
                      )}
                      viewBox="0 0 100 200"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        {/* Arc just outside the disc rim */}
                        <path
                          id={arcId}
                          d="M28 -3 A 108 108 0 0 1 28 203"
                          fill="none"
                        />
                      </defs>
                      <text>
                        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
                          {typeof title === "string" ? title : ""}
                        </textPath>
                      </text>
                    </svg>
                  );
                })}
              </motion.div>
            </div>
          ) : (
            <div
              className="center-banner-hero"
              style={{ "--hero-span": 2 } as React.CSSProperties}
            >
              <BannerCard variant="hero" priority={true} className="w-full h-full" {...collection} />
            </div>
          )}

          {/* Static heading for non-flip galleries */}
          {!useFlip && (
            <svg
              className="center-banner-heading"
              viewBox="0 0 56 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={`cbgHeadingArc-${headingUid}`}
                  d="M1 -2 A 44 52 0 0 1 1 102"
                  fill="none"
                />
              </defs>
              <text>
                <textPath
                  href={`#cbgHeadingArc-${headingUid}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {typeof heroTitle === "string" ? heroTitle : ""}
                </textPath>
              </text>
            </svg>
          )}

          {/* Desktop Grid Products */}
          <div className="center-banner-grid-items">
            {products.slice(0, 7).map((product, index) => {
              const { id, ...productProps } = product;
              const isPriority = index < 4;
              const rowIdx = Math.floor(index / 2);
              const imgPos = rowIdx % 2 === 0 ? "left" : "right";

              return (
                <div key={id} className="center-banner-item">
                  <ProductCard
                    layout="horizontal"
                    imagePosition={imgPos}
                    priority={isPriority}
                    {...productProps}
                  />
                </div>
              );
            })}
          </div>

          {/* Mobile-only: products fanned in a semicircle arc around the disc */}
          <div
            className={clsx("center-banner-arc", gemsCollapsed && "is-collapsed")}
            aria-hidden="true"
          >
            {/* Strand the gems are strung along */}
            <svg
              className="center-banner-arc-strand"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M26 13 A 80 39 0 0 1 26 87" />
            </svg>

            {products.slice(0, ARC_GEMS.length).map((product, i) => {
              const { id, ...productProps } = product;
              const gem = ARC_GEMS[i];
              return (
                <div
                  key={`arc-${id}`}
                  className="center-banner-arc-item"
                  style={
                    {
                      "--gem-left": gem.left,
                      "--gem-top": gem.top,
                      "--gem-size": gem.size,
                      "--gem-z": gem.z,
                      "--gem-origin-y": gem.originY,
                      "--gem-delay": `${i * 0.05}s`,
                    } as React.CSSProperties
                  }
                >
                  <div className="center-banner-arc-gem">
                    <ProductCard layout="vertical" {...productProps} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile/Tablet Carousel Products (Infinite Loop) */}
          <div className="center-banner-carousel-wrapper">
            <div className="center-banner-carousel-track" ref={trackRef}>
              {/* Set 1: Left Clones */}
              {products.slice(0, 7).map((product, index) => {
                const { id, ...productProps } = product;
                return (
                  <div
                    key={`clone-left-${id}`}
                    data-set="1"
                    className="center-banner-carousel-item"
                  >
                    <ProductCard layout="vertical" {...productProps} />
                  </div>
                );
              })}
              {/* Set 2: Real Items */}
              {products.slice(0, 7).map((product, index) => {
                const { id, ...productProps } = product;
                return (
                  <div key={`real-${id}`} data-set="2" className="center-banner-carousel-item">
                    <ProductCard layout="vertical" {...productProps} />
                  </div>
                );
              })}
              {/* Set 3: Right Clones */}
              {products.slice(0, 7).map((product, index) => {
                const { id, ...productProps } = product;
                return (
                  <div
                    key={`clone-right-${id}`}
                    data-set="3"
                    className="center-banner-carousel-item"
                  >
                    <ProductCard layout="vertical" {...productProps} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CenterBannerGallery.displayName = "CenterBannerGallery";
export default CenterBannerGallery;
