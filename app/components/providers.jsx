"use client";

import { MotionConfig } from "framer-motion";

// Respect the visitor's "reduce motion" setting across every animation.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
