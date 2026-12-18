"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  value: string;
  className?: string;
}

function parseNumericToken(raw: string) {
  const match = raw.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const target = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { prefix, target, suffix, decimals };
}

export function StatCounter({ value, className }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseNumericToken(value);
    if (!isInView || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startVal = parsed.target > 1000 ? parsed.target - 20 : 0;
    const controls = animate(startVal, parsed.target, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        const formatted =
          parsed.decimals > 0
            ? latest.toFixed(parsed.decimals)
            : Math.round(latest).toString();
        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      },
      onComplete() {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}
