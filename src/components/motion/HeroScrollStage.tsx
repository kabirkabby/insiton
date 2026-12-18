"use client";

import { useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const emptySubscribe = () => () => {};

function getFallbackNeeded() {
  if (typeof window === "undefined" || typeof CSS === "undefined") {
    return false;
  }
  return !CSS.supports("(animation-timeline: scroll()) and (animation-range: entry)");
}

export function HeroScrollStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const needsJsFallback = useSyncExternalStore(
    emptySubscribe,
    getFallbackNeeded,
    () => false
  );

  const { scrollY } = useScroll();
  const rawRotateX = useTransform(scrollY, [0, 440], [14, 0]);
  const rawScale = useTransform(scrollY, [0, 440], [0.94, 1]);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 28, mass: 0.5 });
  const scale = useSpring(rawScale, { stiffness: 180, damping: 28, mass: 0.5 });

  return (
    <motion.div
      className="hero-scroll-tilt origin-center"
      style={
        needsJsFallback && !prefersReduced
          ? {
              transformPerspective: 1200,
              rotateX,
              scale,
            }
          : undefined
      }
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          delay: 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
