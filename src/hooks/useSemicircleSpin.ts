import React from "react";
import { animate, useMotionValue, type MotionValue } from "framer-motion";

interface SemicircleSpinParams<T> {
  collection: T;
  categories: T[] | null;
  enabled: boolean;
  scrollProgress: MotionValue<number> | null;
}

interface SemicircleSpinState<T> {
  rotate: MotionValue<number>;
  gemsCollapsed: boolean;
  currentIdx: number;
  frontCollection: T;
  backCollection: T;
  heroTitle: React.ReactNode;
  frontTitle: React.ReactNode;
  backTitle: React.ReactNode;
  onTap: () => void;
}

/**
 * Drives the mobile "spinning semicircle" disc. The disc accumulates half-turns
 * (`step` is absolute, never reset) and the collection on each face is derived
 * from it. Tap (infinite, via `onTap`) and scroll (bounded, via `scrollProgress`)
 * both feed a single target that `reconcile` spins toward, so they compose.
 */
export function useSemicircleSpin<T extends { title?: React.ReactNode }>({
  collection,
  categories,
  enabled,
  scrollProgress,
}: SemicircleSpinParams<T>): SemicircleSpinState<T> {
  const len = categories ? categories.length : 1;
  const [step, setStep] = React.useState(0);
  const [pendingDir, setPendingDir] = React.useState(1);
  const [gemsCollapsed, setGemsCollapsed] = React.useState(false);
  const flippingRef = React.useRef(false);
  const stepRef = React.useRef(0);
  const targetRef = React.useRef(0);
  const rotate = useMotionValue(0);

  // Visible face shows the current category; the hidden face is preloaded with
  // the one being spun toward (pendingDir) so it's correct before it rotates in.
  const currentIdx = ((step % len) + len) % len;
  const incomingIdx = (((step + pendingDir) % len) + len) % len;
  const frontShowsVisible = step % 2 === 0;
  const frontIdx = frontShowsVisible ? currentIdx : incomingIdx;
  const backIdx = frontShowsVisible ? incomingIdx : currentIdx;

  const frontCollection = categories ? categories[frontIdx] : collection;
  const backCollection = categories ? categories[backIdx] : collection;
  const heroTitle = (categories ? categories[currentIdx] : collection).title;

  const reconcile = React.useCallback(() => {
    if (flippingRef.current) return;
    if (stepRef.current === targetRef.current) return;
    const dir = targetRef.current > stepRef.current ? 1 : -1;
    const next = stepRef.current + dir;
    setPendingDir(dir);
    flippingRef.current = true;
    setGemsCollapsed(true);
    window.setTimeout(() => setGemsCollapsed(false), 320);
    animate(rotate, next * 180, {
      duration: 0.95,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        stepRef.current = next;
        setStep(next);
        flippingRef.current = false;
        reconcile();
      },
    });
  }, [rotate]);

  const onTap = React.useCallback(() => {
    if (!categories) return;
    targetRef.current += 1;
    reconcile();
  }, [categories, reconcile]);

  const lastScrollIdxRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    if (!enabled || !scrollProgress) return;
    const apply = (latest: number) => {
      const clamped = Math.min(1, Math.max(0, latest));
      // Round (not floor): snap points rest on band boundaries, so floor would
      // sit just below the next index under the dvh/vh sub-pixel mismatch.
      const idx = Math.min(len - 1, Math.round(clamped * len));
      if (lastScrollIdxRef.current === null) {
        lastScrollIdxRef.current = idx;
        return;
      }
      const delta = idx - lastScrollIdxRef.current;
      if (delta !== 0) {
        lastScrollIdxRef.current = idx;
        targetRef.current += delta;
        reconcile();
      }
    };
    apply(scrollProgress.get());
    const unsubscribe = scrollProgress.on("change", apply);
    return () => unsubscribe();
  }, [scrollProgress, enabled, reconcile, len]);

  return {
    rotate,
    gemsCollapsed,
    currentIdx,
    frontCollection,
    backCollection,
    heroTitle,
    frontTitle: frontCollection.title,
    backTitle: backCollection.title,
    onTap,
  };
}
