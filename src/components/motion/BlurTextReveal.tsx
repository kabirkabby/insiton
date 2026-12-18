"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  delayOffset?: number;
}

export function BlurTextReveal({
  text,
  as = "h2",
  className,
  immediate = false,
  delayOffset = 0,
}: BlurTextRevealProps) {
  const words = text.split(" ");
  const Tag = motion[as];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.035,
        delayChildren: delayOffset,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 8,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <Tag
      className={cn(className)}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.2 } })}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={wordVariants}
          className="inline-block will-change-[transform,opacity,filter]"
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
