import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { Button } from "./Button";
import { Image } from "./Image";
import "../styles/components/carousel.css";

// --- ImageCarousel (Hero Fade) ---
export interface ImageCarouselProps {
  images: { src: string; alt: string; link?: string }[];
  autoPlayInterval?: number;
  className?: string;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  autoPlayInterval = 5000,
  className = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [images.length, autoPlayInterval, isPaused]);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsPaused(true);
    if ("touches" in e) {
      touchStartX.current = e.touches[0].clientX;
    } else {
      touchStartX.current = e.clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    setIsPaused(false);
    if (touchStartX.current === null) return;

    let touchEndX = 0;
    if ("changedTouches" in e) {
      touchEndX = e.changedTouches[0].clientX;
    } else {
      touchEndX = e.clientX;
    }

    const diff = touchStartX.current - touchEndX;
    if (diff > 50) {
      // Swiped left (next)
      setCurrentIndex(prev => (prev + 1) % images.length);
    } else if (diff < -50) {
      // Swiped right (prev)
      setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className={`carousel-fade-wrapper ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
    >
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`carousel-fade-slide ${idx === currentIndex ? "carousel-fade-slide-active" : ""}`}
        >
          {img.link ? (
            <a href={img.link} className="block w-full h-full relative">
              <Image src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </a>
          ) : (
            <div className="w-full h-full relative">
              <Image src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      ))}

      {images.length > 1 && (
        <div className="carousel-fade-indicators">
          {images.map((_, idx) => (
            <button
              key={idx}
              className={`carousel-fade-indicator ${idx === currentIndex ? "carousel-fade-indicator-active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- ProductCarousel (Snap Scroll) ---
export interface ProductCarouselProps {
  children: React.ReactNode;
  className?: string;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ children, className = "" }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const itemWidth = trackRef.current.firstElementChild?.clientWidth || 300;
    const scrollAmount = direction === "left" ? -itemWidth : itemWidth;
    trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <div className={`carousel-snap-wrapper ${className}`}>
      <div className="carousel-snap-nav carousel-snap-nav-prev">
        <Button
          variant="icon"
          shape="pill"
          icon={<ChevronLeft size={20} />}
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        />
      </div>

      <div className="carousel-snap-track" ref={trackRef}>
        {React.Children.map(children, (child, idx) => (
          <div key={idx} className="carousel-snap-item">
            {child}
          </div>
        ))}
      </div>

      <div className="carousel-snap-nav carousel-snap-nav-next">
        <Button
          variant="icon"
          shape="pill"
          icon={<ChevronRight size={20} />}
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        />
      </div>
    </div>
  );
};
