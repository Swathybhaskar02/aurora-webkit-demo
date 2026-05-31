import clsx from "clsx";
import React, { type HTMLAttributes } from "react";
import BannerCard, { type BannerCardProps } from "./BannerCard";
import ProductCard, { type ProductCardProps } from "./ProductCard";
import "../styles/components/center-banner-gallery.css";

export interface CenterBannerGalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The central featured banner collection */
  collection: Omit<BannerCardProps, "variant" | "className">;
  /** The surrounding product cards */
  products: Array<Omit<ProductCardProps, "layout" | "className" | "id"> & { id: string | number }>;
  /** Optional gallery section title */
  title?: React.ReactNode;
  /** Optional gallery section description/subtitle */
  subtitle?: React.ReactNode;
}

import { useInfiniteScrollLoop } from "../hooks/useInfiniteScrollLoop";

export const CenterBannerGallery = React.forwardRef<HTMLDivElement, CenterBannerGalleryProps>(
  ({ collection, products, title, subtitle, className, ...rest }, ref) => {
    const trackRef = React.useRef<HTMLDivElement>(null);

    // Infinite loop wrapping on swipe, but no auto-scroll (speed 0)
    useInfiniteScrollLoop(trackRef, 0);

    return (
      <div ref={ref} className={clsx("gallery-container", className)} {...rest}>
        {(title || subtitle) && (
          <div className="gallery-header">
            {title && <h2 className="gallery-title">{title}</h2>}
            {subtitle && <p className="gallery-subtitle">{subtitle}</p>}
          </div>
        )}

        <div className="center-banner-gallery">
          {/* Hero Banner is placed first in the DOM, CSS Grid dense flow will position it */}
          <div className="center-banner-hero" style={{ "--hero-span": 2 } as React.CSSProperties}>
            <BannerCard variant="hero" priority={true} className="w-full h-full" {...collection} />
          </div>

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
