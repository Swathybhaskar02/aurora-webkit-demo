import { useScroll, useTransform, motion } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { MobileFlipScrollContext } from "./MobileFlipScrollContext";
import "../styles/components/timeline-gallery.css";

export interface TimelineNode {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TimelineGalleryProps {
  nodes: TimelineNode[];
  className?: string;
  /** Mobile-only: collapse the horizontal scroll-through into one pinned panel */
  mobileFlip?: boolean;
}

export const TimelineGallery: React.FC<TimelineGalleryProps> = ({
  nodes,
  className = "",
  mobileFlip = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobilePinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile();
  const useMobilePin = mobileFlip && isMobile;

  // Calculate vertical height needed: e.g., 100vh per node

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scroll progress of the pinned section, published via context to drive the disc.
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobilePinRef,
    offset: ["start start", "end end"],
  });

  // Enable mandatory scroll-snap only while the pinned section covers the viewport,
  // so each flick lands on exactly one category.
  useEffect(() => {
    if (!useMobilePin) return;
    const el = mobilePinRef.current;
    if (!el) return;
    const html = document.documentElement;
    const update = () => {
      const r = el.getBoundingClientRect();
      const covering = r.top <= 0 && r.bottom >= window.innerHeight;
      html.style.scrollSnapType = covering ? "y mandatory" : "";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      html.style.scrollSnapType = "";
    };
  }, [useMobilePin]);

  // Track scroll progress to update active index and toggle html scroll snapping dynamically
  useEffect(() => {
    if (useMobilePin) return;
    const unsubscribe = scrollYProgress.onChange(latest => {
      const mapped = latest * (nodes.length - 1);
      const index = Math.round(mapped);
      setActiveIndex(index);

      // Enable scroll snapping by default for the upper page sections (under 85% scrolled) to guarantee snapping on Slide 1
      const html = document.documentElement;
      if (latest < 0.85) {
        html.style.scrollSnapType = "y mandatory";
      } else {
        html.style.scrollSnapType = "";
      }
    });

    return () => {
      unsubscribe();
      document.documentElement.style.scrollSnapType = "";
    };
  }, [scrollYProgress, nodes.length, useMobilePin]);

  // Translate X horizontally. For 3 nodes, width is 300%.
  // We need to move from 0% to -66.66% to show the 3rd node.
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(100 * (nodes.length - 1)) / nodes.length}%`]
  );

  const handleNodeClick = (index: number) => {
    if (!containerRef.current) return;
    const snapPoints = containerRef.current.querySelectorAll(".timeline-snap-points > div");
    if (snapPoints[index]) {
      snapPoints[index].scrollIntoView({ behavior: "smooth" });
    }
  };

  // Mobile + flip mode: pin the single panel and let its scroll progress spin the disc.
  if (useMobilePin) {
    return (
      <div
        ref={mobilePinRef}
        className={`timeline-gallery-container timeline-gallery-mobile-flip ${className}`}
        /* One viewport segment per category, plus a trailing segment so the last dwells */
        style={{ height: `${(nodes.length + 1) * 100}vh` }}
      >
        {/* Snap points: one per category (+ a release point) */}
        {Array.from({ length: nodes.length + 1 }).map((_, i) => (
          <div
            key={`cbg-snap-${i}`}
            aria-hidden="true"
            className="timeline-gallery-mobile-snap"
            style={{ top: `${i * 100}vh` }}
          />
        ))}
        <div className="timeline-gallery-mobile-sticky">
          <div className="timeline-gallery-panel">
            <MobileFlipScrollContext.Provider value={mobileProgress}>
              {nodes[0]?.content}
            </MobileFlipScrollContext.Provider>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`timeline-gallery-container ${className}`} ref={containerRef}>
        {/* Normal flow snap points to guarantee browser scroll-snap support and set perfect container height */}
        <div className="timeline-snap-points">
          {nodes.map((_, i) => (
            <div
              key={`snap-${i}`}
              style={{
                height: "100vh",
                width: "100%",
                scrollSnapAlign: "start"
              }}
            />
          ))}
        </div>

        {/* Absolute wrapper to overlay the sticky header without altering the 300vh parent height */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: "none",
          }}
        >
          <div className="timeline-gallery-sticky" style={{ pointerEvents: "auto" }}>
            {/* Horizontal Timeline Header */}
            <nav className="timeline-gallery-nav">
              <div className="timeline-gallery-nav-track">
                {nodes.map((node, idx) => (
                  <button
                    key={node.id}
                    className={`timeline-gallery-nav-item ${idx === activeIndex ? "active" : ""}`}
                    onClick={() => handleNodeClick(idx)}
                    aria-label={`Scroll to ${node.label}`}
                  >
                    <div className="timeline-gallery-nav-dot" />
                    <span className="timeline-gallery-nav-label">{node.label}</span>
                  </button>
                ))}
              </div>
            </nav>

            {/* Horizontal Sliding Track */}
            <motion.div
              className="timeline-gallery-track"
              style={{
                x,
                width: `${nodes.length * 100}%`,
              }}
            >
              {nodes.map(node => (
                <div
                  key={node.id}
                  className="timeline-gallery-panel"
                  style={{ width: `${100 / nodes.length}%` }}
                >
                  {node.content}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};
