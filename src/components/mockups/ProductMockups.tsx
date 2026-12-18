"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Building2,
  CheckCircle2,
  Film,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import type { VisualTheme } from "@/types/cms";
import { cn } from "@/lib/utils";

function FloatingCursors() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-1.5 absolute -left-3 top-14 z-20"
        animate={{ x: [0, 14, 4, 0], y: [0, -10, 6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer2 className="h-4 w-4 fill-[#3346D3] text-white drop-shadow" />
        <span className="rounded-full bg-[#3346D3] px-2.5 py-1 text-[11px] font-medium text-white shadow-md whitespace-nowrap">
          Design · Insiton
        </span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-1.5 absolute -right-3 bottom-16 z-20"
        animate={{ x: [0, -16, -5, 0], y: [0, 8, -8, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <MousePointer2 className="h-4 w-4 fill-[#1F8A5B] text-white drop-shadow" />
        <span className="rounded-full bg-[#1F8A5B] px-2.5 py-1 text-[11px] font-medium text-white shadow-md whitespace-nowrap">
          Founder · ReXruiters
        </span>
      </motion.div>
    </>
  );
}

export function KeystonMockup() {
  const units = [
    { unit: "BV-1402", tower: "Marina Crest · 2BR", price: "AED 2.85M", status: "Available", tone: "ok" },
    { unit: "BV-1804", tower: "Marina Crest · 3BR", price: "AED 4.10M", status: "Reserved", tone: "warn" },
    { unit: "PH-02", tower: "Skyline Penthouse", price: "AED 12.4M", status: "Form F Signed", tone: "blue" },
  ];

  return (
    <div className="rounded-lg bg-surface text-text-primary border border-border/80 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-surface-muted/60">
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-accent" />
          <span className="text-xs font-semibold">Keyston · Real Estate OS</span>
        </div>
        <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
          RERA EN/AR Ready
        </span>
      </div>
      <div className="grid gap-3 p-3.5 sm:grid-cols-[1.45fr_1fr]">
        <div className="rounded-lg border border-border divide-y divide-border text-xs">
          {units.map((u) => (
            <div
              key={u.unit}
              className="grid grid-cols-[62px_1fr_76px_88px] items-center gap-1.5 px-2.5 py-2 bg-surface"
            >
              <span className="font-mono text-[10px] text-text-muted">{u.unit}</span>
              <span className="font-medium text-text-primary truncate">{u.tower}</span>
              <span className="text-[11px] tabular-nums text-text-body">{u.price}</span>
              <span className="text-right">
                <span
                  className={cn(
                    "inline-flex rounded px-1.5 py-0.5 text-[10px] font-medium",
                    u.tone === "ok" && "bg-success/15 text-success",
                    u.tone === "warn" && "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                    u.tone === "blue" && "bg-accent-soft text-accent"
                  )}
                >
                  {u.status}
                </span>
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-bg/60 p-3 flex flex-col justify-between text-xs space-y-2.5">
          <div>
            <div className="text-[11px] text-text-muted">1-Click Branded Proposal</div>
            <div className="font-semibold text-text-primary mt-0.5">Viewed 2m ago · QR Lead</div>
          </div>
          <div className="space-y-1 text-[11px] text-text-body border-t border-border pt-2">
            <div className="flex items-center justify-between">
              <span>RERA Forms A / B / F</span>
              <span className="text-success font-medium">Bilingual</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Portal webhook</span>
              <span className="text-accent font-medium">Auto-routed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FilmylogMockup() {
  const talent = [
    { name: "Rohan Mehta", role: "Cinematographer · Mumbai", credits: "14 features", status: "Available" },
    { name: "Ananya Rao", role: "Production Designer", credits: "9 series", status: "Shortlisted" },
  ];

  return (
    <div className="rounded-lg bg-surface text-text-primary border border-border/80 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-surface-muted/60">
        <div className="flex items-center gap-2">
          <Film className="h-3.5 w-3.5 text-accent" />
          <span className="text-xs font-semibold">Filmylog · iOS &amp; Android Talent Network</span>
        </div>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
          Mobile UX
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 p-3.5 text-xs">
        <div className="rounded-xl border border-border bg-bg/60 p-3 space-y-2">
          <div className="text-[11px] font-medium text-text-muted">Talent Discovery</div>
          {talent.map((t) => (
            <div
              key={t.name}
              className="rounded-lg border border-border bg-surface px-2.5 py-2 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="font-semibold text-text-primary truncate">{t.name}</div>
                <div className="text-[10px] text-text-muted truncate">
                  {t.role} · {t.credits}
                </div>
              </div>
              <span className="rounded bg-success/15 px-1.5 py-0.5 text-[10px] font-medium text-success shrink-0">
                {t.status}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-bg/60 p-3 flex flex-col justify-between space-y-2">
          <div>
            <div className="text-[11px] font-medium text-text-muted">Casting Call Match</div>
            <div className="font-semibold text-text-primary mt-0.5">
              Feature Film · Principal Crew
            </div>
            <p className="text-[11px] text-text-body mt-1">
              Verified reels, union credits, and direct studio shortlist messaging.
            </p>
          </div>
          <div className="border-t border-border pt-2 flex items-center justify-between text-[11px]">
            <span className="text-text-muted">Applicant portfolio</span>
            <span className="font-medium text-accent">1-tap invite</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RexruitersMockup({
  showCursors = false,
}: {
  showCursors?: boolean;
} = {}) {
  const candidates = [
    {
      role: "Product Engineer · Full-Stack",
      skills: "Next.js · Go · Systems",
      readiness: "Job-ready",
      score: "96% match",
    },
    {
      role: "Applied AI Designer",
      skills: "Figma · Prototypes · UX",
      readiness: "Verified",
      score: "92% match",
    },
    {
      role: "Growth Operations Lead",
      skills: "CRM · Workflows · Data",
      readiness: "Shortlisted",
      score: "89% match",
    },
  ];

  return (
    <div className="relative">
      {showCursors && <FloatingCursors />}
      <div className="rounded-lg bg-surface text-text-primary border border-border/80 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-surface-muted/60">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs font-semibold">ReXruiters · AI Talent OS</span>
          </div>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
            Skills-First Match
          </span>
        </div>

        <div className="p-3.5 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-border bg-bg/60 p-2.5">
              <div className="text-[11px] text-text-muted">Readiness Score</div>
              <div className="text-sm font-semibold text-success mt-0.5">AI Validated</div>
            </div>
            <div className="rounded-lg border border-border bg-bg/60 p-2.5">
              <div className="text-[11px] text-text-muted">Verified Skills</div>
              <div className="text-sm font-semibold text-text-primary mt-0.5">Capability Matrix</div>
            </div>
            <div className="rounded-lg border border-border bg-bg/60 p-2.5">
              <div className="text-[11px] text-text-muted">Blind Screening</div>
              <div className="text-sm font-semibold text-accent mt-0.5">Zero Resumes</div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1.45fr_1fr]">
            <div className="rounded-lg border border-border divide-y divide-border text-xs">
              {candidates.map((c) => (
                <div
                  key={c.role}
                  className="flex items-center justify-between gap-2 px-3 py-2 bg-surface"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-text-primary truncate">{c.role}</div>
                    <div className="text-[10px] text-text-muted truncate">{c.skills}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-medium tabular-nums text-text-muted">
                      {c.score}
                    </span>
                    <span className="rounded bg-success/15 px-1.5 py-0.5 text-[10px] font-medium text-success">
                      {c.readiness}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-border bg-bg/60 p-3 flex flex-col justify-between text-xs space-y-2.5">
              <div>
                <div className="text-[11px] text-text-muted">Brand Ecosystem</div>
                <div className="font-semibold text-text-primary mt-0.5">
                  Mascot, Launch Film &amp; Investor Deck
                </div>
              </div>
              <div className="space-y-1 text-[11px] text-text-body border-t border-border pt-2">
                <div className="flex items-center justify-between">
                  <span>Brand identity</span>
                  <span className="text-success font-medium">Rebranded</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Design system</span>
                  <span className="text-accent font-medium">0-to-1 SaaS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({
  slug,
  visualTheme,
  heroImageUrl,
  showCursors = false,
  padding = "md",
  className,
}: {
  slug: string;
  visualTheme: VisualTheme;
  heroImageUrl?: string | null;
  showCursors?: boolean;
  compact?: boolean;
  padding?: "sm" | "md" | "lg";
  className?: string;
}) {
  if (heroImageUrl) {
    return (
      <FlutedGlassFrame theme={visualTheme} padding={padding} className={className}>
        <div className="relative">
          <div className="overflow-hidden rounded-lg bg-surface">
            <Image
              src={heroImageUrl}
              alt={`${slug} showcase`}
              width={2400}
              height={1500}
              unoptimized
              className="w-full h-auto block object-cover"
            />
          </div>
          {showCursors && <FloatingCursors />}
        </div>
      </FlutedGlassFrame>
    );
  }

  return (
    <FlutedGlassFrame theme={visualTheme} padding={padding} className={className}>
      {slug === "rexruiters" && <RexruitersMockup showCursors={showCursors} />}
      {slug === "keyston" && <KeystonMockup />}
      {slug === "filmylog" && <FilmylogMockup />}
      {!["rexruiters", "keyston", "filmylog"].includes(slug) && (
        <RexruitersMockup showCursors={showCursors} />
      )}
    </FlutedGlassFrame>
  );
}

export function CapabilityMiniPreview({
  kind,
}: {
  kind:
    | "product"
    | "development"
    | "ai"
    | "analytics"
    | "compliance"
    | "brand";
}) {
  if (kind === "product") {
    return (
      <FlutedGlassFrame theme="terracotta" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-text-primary">Sprint Prototype v4</span>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
              Tested Thu
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded border border-border bg-bg/60 p-2">
              <div className="h-2 w-12 rounded bg-border-strong mb-1.5" />
              <div className="h-3 w-16 rounded bg-text-primary/80" />
            </div>
            <div className="rounded border border-border bg-bg/60 p-2">
              <div className="h-2 w-10 rounded bg-border-strong mb-1.5" />
              <div className="h-3 w-14 rounded bg-accent/80" />
            </div>
          </div>
          <div className="h-8 rounded border border-border bg-bg/40 px-2.5 flex items-center justify-between text-[11px] text-text-muted">
            <span>Design tokens &amp; flows</span>
            <span className="font-semibold text-text-primary">100% synced</span>
          </div>
        </div>
      </FlutedGlassFrame>
    );
  }

  if (kind === "development") {
    return (
      <FlutedGlassFrame theme="cobalt" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-text-primary">System Architecture</span>
            <span className="font-mono text-[10px] text-success">18ms · Live</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {["Web Apps", "Mobile", "Cloud APIs", "Databases"].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-bg/70 px-2 py-1 font-medium text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="h-8 rounded border border-border bg-bg/40 px-2.5 flex items-center justify-between text-[11px] text-text-muted">
            <span>APIs, mobile apps &amp; automations</span>
            <span className="font-mono text-[10px] text-accent">CI Passing</span>
          </div>
        </div>
      </FlutedGlassFrame>
    );
  }

  if (kind === "ai") {
    return (
      <FlutedGlassFrame theme="slate" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-text-primary">Private AI · Local Server</span>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
              0 bytes external
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {["On-Prem LLM", "In-House Tools", "Private VPC"].map((node) => (
              <span
                key={node}
                className="rounded-md border border-border bg-bg/70 px-2 py-1 font-medium text-text-primary"
              >
                {node}
              </span>
            ))}
          </div>
          <div className="h-8 rounded border border-border bg-bg/40 px-2.5 flex items-center justify-between text-[11px] text-text-muted">
            <span>Full data privacy &amp; control</span>
            <span className="font-mono text-[10px] text-accent">Self-hosted</span>
          </div>
        </div>
      </FlutedGlassFrame>
    );
  }

  if (kind === "analytics") {
    return (
      <FlutedGlassFrame theme="emerald" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-text-primary">Product &amp; Business Analytics</span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
              Report Ready
            </span>
          </div>
          <div className="grid grid-cols-4 items-end gap-1.5 h-9 rounded border border-border bg-bg/60 px-2.5 py-1.5">
            <div className="h-3 rounded-xs bg-border-strong" />
            <div className="h-5 rounded-xs bg-accent/60" />
            <div className="h-4 rounded-xs bg-accent/80" />
            <div className="h-full rounded-xs bg-success" />
          </div>
          <div className="h-8 rounded border border-border bg-bg/40 px-2.5 flex items-center justify-between text-[11px] text-text-muted">
            <span>Executive reports &amp; BI diagnostics</span>
            <span className="font-mono text-[10px] text-success">Live KPIs</span>
          </div>
        </div>
      </FlutedGlassFrame>
    );
  }

  if (kind === "compliance") {
    return (
      <FlutedGlassFrame theme="amber" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-primary">DPDP Act Readiness</span>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
              CLO Guided
            </span>
          </div>
          <div className="space-y-1 text-text-body">
            <div className="flex items-center gap-1.5 rounded border border-border bg-bg/50 px-2 py-1">
              <CheckCircle2 className="h-3 w-3 text-success shrink-0" />
              <span>Consent &amp; Notice UX</span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-border bg-bg/50 px-2 py-1">
              <CheckCircle2 className="h-3 w-3 text-success shrink-0" />
              <span>Data Fiduciary Audit</span>
            </div>
          </div>
          <div className="text-[10px] text-text-muted">Legal + engineering compliance</div>
        </div>
      </FlutedGlassFrame>
    );
  }

  return (
    <FlutedGlassFrame theme="lilac" padding="sm">
      <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2">
        <div className="flex items-center justify-between text-[11px] text-text-muted">
          <span>Brand, Decks &amp; Launch Video</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
            GTM Kit
          </span>
        </div>
        <div className="font-serif text-xl leading-none text-text-primary tracking-tight">
          Built to launch and raise.
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] text-text-muted">Pitch deck · 01:15 reel</span>
          <span className="rounded bg-text-primary px-2 py-0.5 text-[10px] text-on-primary">
            Live site →
          </span>
        </div>
      </div>
    </FlutedGlassFrame>
  );
}

export function ProcessMiniPreview({
  step,
}: {
  step: "research" | "design" | "launch";
}) {
  if (step === "research") {
    return (
      <FlutedGlassFrame theme="emerald" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-primary">Week 1 · Discovery</span>
            <span className="text-success font-medium">10 / 10 calls</span>
          </div>
          <div className="rounded border border-border bg-bg/50 px-2.5 py-1.5 text-text-body">
            &ldquo;I check WhatsApp twice before trusting the table.&rdquo;
          </div>
          <div className="flex items-center justify-between text-text-muted">
            <span>Synthesis doc ready</span>
            <span className="font-mono">Fri 16:00</span>
          </div>
        </div>
      </FlutedGlassFrame>
    );
  }

  if (step === "design") {
    return (
      <FlutedGlassFrame theme="amber" padding="sm">
        <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-primary">Weeks 2–10 · Sprints</span>
            <span className="rounded bg-accent-soft text-accent px-1.5 py-0.5 text-[10px] font-medium">
              Thursday demo
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {["W2", "W4", "W6", "W8"].map((w, i) => (
              <div
                key={w}
                className={cn(
                  "rounded border px-2 py-1.5 text-center font-medium",
                  i < 3
                    ? "border-success/40 bg-success/10 text-success"
                    : "border-accent/40 bg-accent-soft text-accent"
                )}
              >
                {w}
              </div>
            ))}
          </div>
          <div className="text-text-muted">Clickable prototype + 5 user tests</div>
        </div>
      </FlutedGlassFrame>
    );
  }

  return (
    <FlutedGlassFrame theme="slate" padding="sm">
      <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-2 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-text-primary">Build &amp; Launch · PR #482</span>
          <span className="rounded-full bg-success/15 text-success px-2 py-0.5 text-[10px] font-medium">
            Shipped
          </span>
        </div>
        <div className="space-y-1 text-text-body">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-success" />
            <span>Production web, mobile &amp; APIs live</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-success" />
            <span>Launch deck &amp; rollout verified</span>
          </div>
        </div>
      </div>
    </FlutedGlassFrame>
  );
}
