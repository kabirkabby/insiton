"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  KeyRound,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/types/cms";
import { ProjectVisual } from "@/components/mockups/ProductMockups";
import { cn } from "@/lib/utils";

function getMobileTabLabel(project: Project): string {
  switch (project.slug) {
    case "aurex-privy-estate":
      return "Aurex";
    case "nextgen-healthtech-academy":
      return "NextGen";
    default:
      return project.clientName;
  }
}

function TabIcon({ slug }: { slug: string }) {
  const cls = "h-4 w-4 shrink-0";
  switch (slug) {
    case "rexruiters":
      return <Sparkles className={cls} />;
    case "aurex-privy-estate":
      return <Building2 className={cls} />;
    case "keyston":
      return <KeyRound className={cls} />;
    case "nextgen-healthtech-academy":
      return <GraduationCap className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export function WorkTabs({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featuredOnHome).slice(0, 4);
  const items = featured.length > 0 ? featured : projects.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  const active = items[activeIndex] ?? items[0];
  if (!active) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="space-y-6"
    >
      {/* 4-Tab Segmented Pill Bar */}
      <div
        role="tablist"
        aria-label="Featured client projects"
        className="flex w-full sm:w-auto sm:inline-flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-border bg-surface-muted p-1 sm:p-1.5"
      >
        {items.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={(e) => {
                setActiveIndex(idx);
                e.currentTarget.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                });
              }}
              className={cn(
                "relative flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg px-2 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                isActive
                  ? "text-text-primary"
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="work-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-surface border border-border shadow-xs"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <span className="hidden sm:inline-flex">
                  <TabIcon slug={project.slug} />
                </span>
                <span className="sm:hidden">{getMobileTabLabel(project)}</span>
                <span className="hidden sm:inline">{project.clientName}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Split Case Card */}
      <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.18fr]"
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="inline-flex rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-text-muted">
                  {active.industry}
                </span>
                <h3 className="text-h3-serif">{active.tagline}</h3>
                <p className="text-body">{active.summary}</p>
              </div>

              <ul className="space-y-2.5 border-t border-border pt-5">
                {active.keyOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-text-body"
                  >
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  href={`/work/${active.slug}`}
                  className="group inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors"
                >
                  <span>View case study</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div>
              <ProjectVisual
                slug={active.slug}
                visualTheme={active.visualTheme}
                heroImageUrl={active.heroImageUrl}
                compact
                padding="md"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
