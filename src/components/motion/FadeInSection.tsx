"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  immediate?: boolean;
}

export function FadeInSection({
  children,
  className,
  delay = 0,
  y = 14,
  scale = 1,
  immediate = false,
}: FadeInSectionProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y, scale }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, scale: 1 } }
        : {
            whileInView: { opacity: 1, y: 0, scale: 1 },
            viewport: { once: true, amount: 0.12 },
          })}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
