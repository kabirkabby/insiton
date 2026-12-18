"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { CapabilityMiniPreview } from "@/components/mockups/ProductMockups";

const CAPABILITIES = [
  {
    kind: "product" as const,
    title: "Product design",
    href: "/services/product-design",
    desc: "UX research, web & mobile interfaces, design systems, and clickable prototypes tested before engineering starts.",
  },
  {
    kind: "development" as const,
    title: "Product development",
    href: "/services/product-development",
    desc: "Full-stack engineering across web applications, native mobile apps, cloud APIs, and complex backend systems.",
  },
  {
    kind: "ai" as const,
    title: "Private AI & local tools",
    href: "/services/ai-automation",
    desc: "In-house AI automations and custom internal tools deployed locally on your own servers for complete data privacy.",
  },
  {
    kind: "analytics" as const,
    title: "Data analytics & reports",
    href: "/services/data-analytics",
    desc: "Full-fledged product, funnel, and business analysis turning raw metrics into clear executive performance reports.",
  },
  {
    kind: "compliance" as const,
    title: "DPDP Act compliance",
    href: "/services/dpdp-compliance",
    desc: "Chief Legal Officer + engineering advisory to audit data flows and make your product DPDPA compliant.",
  },
  {
    kind: "brand" as const,
    title: "Brand, web & launch",
    href: "/services/brand-and-website",
    desc: "Visual identity, high-craft websites, investor pitch decks, brand presentations, and product launch videos.",
  },
];

type CapabilityItem = (typeof CAPABILITIES)[number];

function CapabilityCard({
  card,
  compactMobile = false,
}: {
  card: CapabilityItem;
  compactMobile?: boolean;
}) {
  return (
    <Link
      href={card.href}
      className={`group h-full rounded-2xl border border-border bg-surface flex flex-col justify-between hover:border-border-strong md:hover:-translate-y-1 hover:shadow-md transition-all duration-300 ${
        compactMobile ? "p-5 gap-4" : "p-6 gap-5"
      }`}
    >
      <div className={compactMobile ? "space-y-4" : "space-y-5"}>
        <CapabilityMiniPreview kind={card.kind} />
        <div>
          <h3 className="text-h3 mb-1.5 group-hover:text-accent transition-colors">
            {card.title}
          </h3>
          <p className="text-body">{card.desc}</p>
        </div>
      </div>
      <div className="inline-flex items-center gap-1.5 text-label text-text-primary group-hover:text-accent transition-colors">
        <span>Explore capability</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

function MobileHorizontalCapabilities() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslate, setMaxTranslate] = useState(1400);
  const [runwayHeight, setRunwayHeight] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const x = useTransform(smoothProgress, [0.03, 0.97], [0, -maxTranslate]);
  const progressScaleX = useTransform(smoothProgress, [0.03, 0.97], [0.08, 1]);

  useEffect(() => {
    if (prefersReduced) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(distance);
      setRunwayHeight(Math.round(window.innerHeight + distance * 1.15));
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let axis: "x" | "y" | null = null;

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      lastX = touch.clientX;
      axis = null;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const totalDx = Math.abs(touch.clientX - startX);
      const totalDy = Math.abs(touch.clientY - startY);

      if (!axis && (totalDx > 6 || totalDy > 6)) {
        axis = totalDx > totalDy * 1.25 ? "x" : "y";
      }

      if (axis === "x") {
        e.preventDefault();
        const deltaX = touch.clientX - lastX;
        lastX = touch.clientX;
        window.scrollBy(0, -deltaX * 1.15);
      }
    };

    const onTouchEnd = () => {
      axis = null;
    };

    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: false });
    viewport.addEventListener("touchend", onTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <section className="md:hidden border-t border-border bg-surface-muted/45 py-16 space-y-8 overflow-x-clip">
        <div className="px-5 mx-auto max-w-md text-center">
          <h2 className="text-h2">
            Product design, development and launch from one team.
          </h2>
        </div>
        <div className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar">
          {CAPABILITIES.map((card) => (
            <div
              key={card.title}
              className="w-[80vw] max-w-[320px] shrink-0 snap-start"
            >
              <CapabilityCard card={card} compactMobile />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      style={{
        height: runwayHeight ? `${runwayHeight}px` : "320vh",
      }}
      className="relative md:hidden border-t border-border bg-surface-muted/45"
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] flex flex-col justify-center overflow-x-clip py-6">
        <div className="px-5 mb-5 mx-auto max-w-md text-center">
          <h2 className="text-h2">
            Product design, development and launch from one team.
          </h2>
        </div>

        <div ref={viewportRef} className="w-full overflow-x-clip">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-stretch gap-4 px-5 will-change-transform"
          >
            {CAPABILITIES.map((card) => (
              <div
                key={card.title}
                className="w-[80vw] max-w-[320px] shrink-0"
              >
                <CapabilityCard card={card} compactMobile />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hairline scroll-progress indicator (no arrows) */}
        <div
          aria-hidden="true"
          className="mx-auto mt-5 h-1 w-28 overflow-hidden rounded-full bg-border"
        >
          <motion.div
            style={{ scaleX: progressScaleX }}
            className="h-full w-full origin-left rounded-full bg-text-primary"
          />
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <>
      <MobileHorizontalCapabilities />

      {/* Tablet & Desktop 6-Card Grid with Visual Previews */}
      <section className="hidden md:block border-t border-border bg-surface-muted/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-12">
          <div className="mx-auto max-w-2xl text-center">
            <BlurTextReveal
              as="h2"
              text="Product design, development and launch from one team."
              className="text-h2"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((card, i) => (
              <FadeInSection key={card.title} delay={i * 0.05} scale={0.98}>
                <CapabilityCard card={card} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
