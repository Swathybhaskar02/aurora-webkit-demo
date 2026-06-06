import React from "react";
import type { MotionValue } from "framer-motion";

/** Publishes the pinned section's scroll progress (0..1) to the spinning disc; null = tap-only. */
export const MobileFlipScrollContext =
  React.createContext<MotionValue<number> | null>(null);
