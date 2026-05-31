import React from "react";

/**
 * Custom hook to manage seamless infinite scrolling natively.
 * It dynamically calculates the offset between duplicated sets and resets
 * the scrollbar position without interrupting scroll momentum.
 *
 * @param trackRef Reference to the scrolling container
 * @param speed Speed of the auto-scroll
 */
export function useInfiniteScrollLoop(
  trackRef: React.RefObject<HTMLDivElement | null>,
  speed: number = 0.5
) {
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let jumpDistance = 0;
    let isPaused = false;
    let isUserScrolling = false;
    let scrollTimeout: ReturnType<typeof setTimeout>;
    let animationFrameId: number;
    let exactScrollLeft = 0;

    const calculateDistance = () => {
      const set1First = track.querySelector('[data-set="1"]') as HTMLElement;
      const set2First = track.querySelector('[data-set="2"]') as HTMLElement;
      if (set1First && set2First) {
        jumpDistance = set2First.offsetLeft - set1First.offsetLeft;
      }
    };

    const centerInitial = () => {
      calculateDistance();
      if (jumpDistance > 0 && track.scrollLeft === 0) {
        track.scrollLeft = jumpDistance;
        exactScrollLeft = jumpDistance;
      }
    };

    // Allow DOM to paint before jumping to the center set
    const timeout = setTimeout(centerInitial, 150);

    const handleScroll = () => {
      if (jumpDistance === 0) calculateDistance();

      const scrollLeft = track.scrollLeft;

      // Use 'scroll' event instead of 'scrollend' to seamlessly loop
      // even while the user is actively scrolling/swiping!
      if (scrollLeft < jumpDistance * 0.2) {
        track.scrollLeft = scrollLeft + jumpDistance;
        exactScrollLeft = track.scrollLeft;
      } else if (scrollLeft > jumpDistance * 1.8) {
        track.scrollLeft = scrollLeft - jumpDistance;
        exactScrollLeft = track.scrollLeft;
      }

      // If user is actively scrolling natively, extend the debounce timeout
      if (isUserScrolling) {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          isUserScrolling = false;
        }, 150);
      }
    };

    const autoScroll = () => {
      if (!track || track.offsetParent === null || speed === 0) {
        animationFrameId = requestAnimationFrame(autoScroll);
        return;
      }
      // Only auto-scroll if not paused, user isn't swiping/scrolling, and distance is valid
      if (!isPaused && !isUserScrolling && jumpDistance > 0) {
        exactScrollLeft += speed;
        track.scrollLeft = exactScrollLeft;
      } else {
        // Keep our exact variable synced with reality if paused or user is scrolling
        exactScrollLeft = track.scrollLeft;
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    // Start auto-scroll loop
    animationFrameId = requestAnimationFrame(autoScroll);

    const pause = () => {
      isPaused = true;
    };
    const play = () => {
      isPaused = false;
    };

    const handleTouchStart = () => {
      isUserScrolling = true;
      isPaused = true;
    };

    const handleTouchEnd = () => {
      isPaused = false;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false;
      }, 150);
    };

    const handleWheel = () => {
      isUserScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false;
      }, 150);
    };

    // Passive listener for maximum scroll performance
    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", play);
    track.addEventListener("touchstart", handleTouchStart, { passive: true });
    track.addEventListener("touchend", handleTouchEnd, { passive: true });
    track.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("resize", calculateDistance);

    return () => {
      clearTimeout(timeout);
      clearTimeout(scrollTimeout);
      cancelAnimationFrame(animationFrameId);
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", play);
      track.removeEventListener("touchstart", handleTouchStart);
      track.removeEventListener("touchend", handleTouchEnd);
      track.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", calculateDistance);
    };
  }, [trackRef, speed]);
}
