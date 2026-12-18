"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LayoutGrid,
  MousePointer2,
  Plus,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { cn } from "@/lib/utils";
import type { VisualTheme } from "@/types/cms";

function DiscoveryBoardArtifact() {
  const columns = [
    {
      title: "Workflow friction",
      count: 9,
      tone: "bg-amber-100/90 text-amber-950 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-100 dark:border-amber-700/50",
      notes: [
        {
          quote: '"Nobody alerts us early when a submission stalls."',
          meta: "Ops Lead · Mumbai",
        },
        {
          quote: '"I check two sheets twice before trusting numbers."',
          meta: "Manager · Dubai",
        },
      ],
    },
    {
      title: "Manual handoffs",
      count: 7,
      tone: "bg-sky-100/90 text-sky-950 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-100 dark:border-sky-700/50",
      notes: [
        {
          quote: '"Reporting eats up my entire Friday afternoon."',
          meta: "Finance · Bengaluru",
        },
        {
          quote: '"Everyone maintains their own CSV tracker."',
          meta: "Analyst · New Delhi",
        },
      ],
    },
    {
      title: "Approval bottlenecks",
      count: 6,
      tone: "bg-rose-100/90 text-rose-950 border-rose-200/80 dark:bg-rose-950/60 dark:text-rose-100 dark:border-rose-700/50",
      notes: [
        {
          quote: '"Teams fall back to chat threads to sign off."',
          meta: "Partner · London",
        },
      ],
    },
  ];

  return (
    <div className="rounded-xl border border-border/80 bg-surface p-4 sm:p-5 shadow-sm text-text-primary space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-medium text-text-primary">
          <LayoutGrid className="h-3.5 w-3.5 text-text-muted" />
          <span>Discovery board · Week 1</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {[
              { label: "KS", bg: "bg-violet-500" },
              { label: "SS", bg: "bg-blue-600" },
              { label: "MS", bg: "bg-amber-600" },
              { label: "SH", bg: "bg-emerald-600" },
            ].map((chip) => (
              <span
                key={chip.label}
                className={cn(
                  "inline-flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold text-white ring-2 ring-surface",
                  chip.bg
                )}
              >
                {chip.label}
              </span>
            ))}
          </div>
          <span className="text-[11px] font-medium text-text-muted">
            12 interviews
          </span>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {columns.map((col, idx) => (
          <div key={col.title} className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-text-primary truncate">
                {col.title}
              </span>
              <span className="text-text-muted tabular-nums">{col.count}</span>
            </div>
            <div className="space-y-2">
              {col.notes.map((n) => (
                <div
                  key={n.meta}
                  className={cn(
                    "rounded-lg border p-2.5 text-[11px] leading-snug",
                    col.tone
                  )}
                >
                  <div className="font-medium">{n.quote}</div>
                  <div className="mt-1 text-[10px] opacity-75">{n.meta}</div>
                </div>
              ))}
              {idx === 2 && (
                <div className="rounded-lg border border-dashed border-border bg-bg/50 px-2.5 py-2.5 text-center text-[11px] text-text-muted flex items-center justify-center gap-1">
                  <Plus className="h-3 w-3" />
                  <span>Add note</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-[11px] text-text-muted">
        <div className="flex items-center gap-3">
          <span>Top theme: workflow friction</span>
          <span className="inline-flex items-center gap-1 text-accent font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            3 open questions
          </span>
        </div>
        <span>Edited 5 min ago</span>
      </div>
    </div>
  );
}

function PrototypeReviewArtifact() {
  return (
    <div className="rounded-xl border border-border/80 bg-surface p-4 sm:p-5 shadow-sm text-text-primary space-y-3.5">
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>Mobile review · Frame 14</span>
        <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
          Thursday demo
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-[0.68fr_1.32fr] items-center">
        {/* Compact Phone Frame */}
        <div className="mx-auto w-full max-w-[168px] rounded-[22px] border-[3px] border-text-primary/85 bg-bg p-2.5 shadow-sm space-y-2">
          <div className="mx-auto h-1 w-8 rounded-full bg-border-strong" />
          <div className="rounded-lg bg-text-primary text-on-primary p-2.5 space-y-1">
            <div className="text-[9px] uppercase tracking-wider opacity-75">
              Active flow
            </div>
            <div className="text-xs font-semibold leading-tight">
              Approval Queue
            </div>
            <div className="text-[10px] opacity-80">Ready · 2 taps</div>
          </div>
          <div className="space-y-1 text-[10px] text-text-muted px-0.5">
            <div>Records: 14 of 14 synced</div>
            <div>Consent: DPDP verified</div>
          </div>
          <div className="rounded-lg bg-[#1C2A4A] text-white py-1.5 text-center text-[11px] font-medium">
            Confirm &amp; submit
          </div>
        </div>

        {/* Threaded Prototype Comments */}
        <div className="space-y-2.5">
          <div className="rounded-xl border border-border bg-bg/65 p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[9px] font-bold">
                CL
              </span>
              <span className="font-semibold text-text-primary">Founder</span>
              <span className="text-[10px] text-text-muted">
                Client · 10:12
              </span>
            </div>
            <p className="text-[11px] text-text-body leading-relaxed">
              Ops asked for one clear confirmation step. Can we test this flow on Thursday?
            </p>
          </div>

          <div className="rounded-xl border border-border bg-bg/65 p-3 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft text-accent text-[9px] font-bold">
                KS
              </span>
              <span className="font-semibold text-text-primary">Kabir</span>
              <span className="text-[10px] text-text-muted">
                Insiton · 10:15
              </span>
            </div>
            <p className="text-[11px] text-text-body leading-relaxed">
              Yes. Five moderated user sessions are locked for Thursday morning.
            </p>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px]">
                👍 3
              </span>
              <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px]">
                🎉 2
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-text-muted px-1">
            <span className="inline-flex items-center gap-1.5 text-success font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Resolved
            </span>
            <span>2 replies · Design review</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LaunchInspectArtifact() {
  const specs = [
    { key: "Padding", val: "12 · 12" },
    { key: "Radius", val: "radius/md" },
    { key: "Surface", val: "token/card" },
    { key: "Accent", val: "brand/500" },
  ];

  return (
    <div className="rounded-xl border border-border/80 bg-surface p-4 sm:p-5 shadow-sm text-text-primary space-y-3">
      <div className="flex items-center justify-between text-xs border-b border-border pb-2.5">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="rounded-md bg-surface-muted px-2 py-0.5 text-text-primary border border-border">
            Inspect
          </span>
          <span className="px-2 py-0.5 text-text-muted">Specs</span>
          <span className="px-2 py-0.5 text-text-muted">Release</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-[10px] font-medium text-success">
          <CheckCircle2 className="h-3 w-3" />
          Ready to ship
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1.25fr_0.95fr] items-start">
        {/* Annotated UI Blueprint Card */}
        <div className="relative rounded-xl border border-border bg-bg/70 p-4 space-y-3 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--color-border-strong) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }}
          />
          <div className="relative rounded-lg border-2 border-accent/70 bg-surface p-3 shadow-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold text-text-primary">
                OPS-482
              </span>
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[9px] font-medium text-accent">
                Automated
              </span>
            </div>
            <div className="text-[11px] text-text-muted">
              Pipeline → Verified · Zero downtime
            </div>
          </div>
          <div className="relative inline-flex items-center gap-1 rounded bg-accent px-2 py-0.5 text-[10px] font-medium text-white">
            <MousePointer2 className="h-2.5 w-2.5" />
            <span>StatusCard · 188 × 84</span>
          </div>
        </div>

        {/* Semantic Token & Deployment Spec Column */}
        <div className="space-y-2 text-[11px]">
          <div className="rounded-lg border border-border bg-bg/60 p-2.5 space-y-1.5">
            <div className="font-medium text-text-muted text-[10px] uppercase tracking-wider">
              System Specs
            </div>
            {specs.map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between border-t border-border/60 pt-1"
              >
                <span className="text-text-muted">{row.key}</span>
                <span className="font-mono text-text-primary">{row.val}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#14171F] text-zinc-100 p-2.5 font-mono text-[10px] leading-relaxed">
            <div className="text-zinc-400">deploy/status-worker</div>
            <div>
              mode=<span className="text-emerald-400">&quot;private&quot;</span>{" "}
              checks=<span className="text-sky-300">&quot;passing&quot;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProcessStep {
  title: string;
  desc: string;
  href: string;
  theme: VisualTheme;
  zClass: string;
  topClass: string;
  scaleDown: boolean;
  renderVisual: () => React.ReactNode;
}

const STEPS: ProcessStep[] = [
  {
    title: "Research and strategy",
    desc: "Week one: we interview your users, audit analytics and operations, and align with your leadership on the highest-impact roadmap.",
    href: "/journal/running-week-one-our-discovery-playbook",
    theme: "lilac",
    zClass: "lg:z-10",
    topClass: "lg:top-[88px]",
    scaleDown: true,
    renderVisual: () => <DiscoveryBoardArtifact />,
  },
  {
    title: "Design and prototype",
    desc: "Iterative clickable prototypes and system tokens reviewed weekly with real users—removing ambiguity before engineering locks in.",
    href: "/services/product-design",
    theme: "cobalt",
    zClass: "lg:z-20",
    topClass: "lg:top-[108px]",
    scaleDown: true,
    renderVisual: () => <PrototypeReviewArtifact />,
  },
  {
    title: "Launch and support",
    desc: "Production web, mobile, and private AI engineering backed by analytics reporting, DPDP compliance, pitch decks, and launch videos.",
    href: "/services/product-development",
    theme: "slate",
    zClass: "lg:z-30",
    topClass: "lg:top-[128px]",
    scaleDown: false,
    renderVisual: () => <LaunchInspectArtifact />,
  },
];

function StickyProcessCard({ step }: { step: ProcessStep }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });
  const cardScale = useTransform(
    scrollYProgress,
    [0, 1],
    step.scaleDown ? [1, 0.965] : [1, 1]
  );

  return (
    <div
      ref={cardRef}
      className={cn("lg:sticky", step.topClass, step.zClass)}
    >
      <motion.div
        style={
          prefersReduced || !step.scaleDown ? undefined : { scale: cardScale }
        }
        className="origin-top rounded-3xl border border-border bg-surface p-4 sm:p-5 lg:p-6 shadow-[0_24px_60px_-28px_rgba(17,17,19,0.14)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
      >
        <div className="grid gap-6 lg:gap-10 lg:grid-cols-[1.28fr_0.86fr] items-center">
          <FlutedGlassFrame theme={step.theme} diagonal padding="lg">
            {step.renderVisual()}
          </FlutedGlassFrame>

          <div className="space-y-4 px-2 pb-2 lg:px-4">
            <h3 className="text-h3-serif">{step.title}</h3>
            <p className="text-body leading-relaxed">{step.desc}</p>
            <div className="pt-1">
              <Link
                href={step.href}
                className="group inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors"
              >
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProcessTimeline() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 md:py-28 space-y-12">
      <div className="max-w-md">
        <BlurTextReveal
          as="h2"
          text="Kickoff to launch in 8 to 16 weeks"
          className="text-h2"
        />
      </div>

      <div className="space-y-6 lg:space-y-8">
        {STEPS.map((step) => (
          <StickyProcessCard key={step.title} step={step} />
        ))}
      </div>
    </section>
  );
}
