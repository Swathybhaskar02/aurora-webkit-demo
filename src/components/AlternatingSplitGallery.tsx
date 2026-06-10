import React from "react";
import { BannerCard } from "./BannerCard";
import { Button } from "./Button";
import { ProductCard } from "./ProductCard";

export interface SplitGalleryProduct {
  title: string;
  subtitle: string;
  price: string;
  imageUrl: string;
  badgeText?: string;
}

export interface SplitGalleryCollection {
  id: string;
  title: string;
  description: string;
  bannerImage: string;
  products: SplitGalleryProduct[];
}

export interface AlternatingSplitGalleryProps {
  collections: SplitGalleryCollection[];
  onProductClick: (product: SplitGalleryProduct) => void;
}

export const AlternatingSplitGallery: React.FC<AlternatingSplitGalleryProps> = ({
  collections,
  onProductClick,
}) => {
  return (
    <div className="tg-thali-gallery">
      {collections.map((col, index) => {
        const isReversed = index % 2 !== 0;
        return (
          <div
            key={col.id}
            className={`tg-thali-row ${isReversed ? "tg-thali-row--reversed" : ""}`}
          >
            {/* Banner Section (50% Width) */}
            <div className="tg-thali-banner-wrapper">
              <BannerCard
                variant="hero"
                title={col.title}
                description={col.description}
                imageUrl={col.bannerImage}
                actionButton={<Button variant="primary">Explore</Button>}
                className="w-full h-full"
              />
            </div>

            {/* Products Section (50% Width) */}
            <div className="tg-thali-products-wrapper">
              {/* Desktop list of horizontal cards */}
              <div className="tg-thali-products-desktop-list">
                {col.products.map((prod, pIdx) => (
                  <div key={pIdx} className="tg-thali-product-item">
                    <ProductCard
                      layout="horizontal"
                      imagePosition="left"
                      title={prod.title}
                      subtitle={prod.subtitle}
                      price={prod.price}
                      imageUrl={prod.imageUrl}
                      badgeText={prod.badgeText}
                      imageObjectFit="contain"
                      onClick={() => onProductClick(prod)}
                    />
                  </div>
                ))}
              </div>

              {/* Mobile scrolling track of vertical cards */}
              <div className="tg-thali-products-mobile-track">
                {col.products.map((prod, pIdx) => (
                  <div key={`mob-${pIdx}`} className="tg-thali-products-mobile-item">
                    <ProductCard
                      layout="vertical"
                      title={prod.title}
                      subtitle={prod.subtitle}
                      price={prod.price}
                      imageUrl={prod.imageUrl}
                      badgeText={prod.badgeText}
                      imageObjectFit="contain"
                      onClick={() => onProductClick(prod)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlternatingSplitGallery;
