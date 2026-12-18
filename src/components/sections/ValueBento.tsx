import {
  Check,
  Cpu,
  FileCode2,
  FileImage,
  FileText,
  Lock,
  Presentation,
} from "lucide-react";
import { StatCounter } from "@/components/motion/StatCounter";
import { FadeInSection } from "@/components/motion/FadeInSection";

const STACK_NODES = [
  { name: "Web & Mobile", role: "Product Apps" },
  { name: "Backend & APIs", role: "Cloud & Scale" },
  { name: "Local AI", role: "On-Prem Tools" },
  { name: "Data Analytics", role: "Performance" },
  { name: "DPDP Act", role: "Compliance" },
  { name: "Launch Kit", role: "Decks & Video" },
];

const FILES = [
  { name: "ProductSystem.fig", size: "48 MB", icon: FileImage },
  { name: "private-ai-service.yml", size: "42 KB", icon: FileCode2 },
  { name: "performance-report.pdf", size: "4.2 MB", icon: FileText },
  { name: "dpdpa-audit.pdf", size: "1.8 MB", icon: Presentation },
];

export function ValueBento() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Card 1: 100+ projects shipped */}
      <FadeInSection delay={0.02}>
        <div className="h-full rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between gap-8">
          <div className="rounded-xl border border-border bg-surface-muted/70 p-6 flex items-end justify-between">
            <div>
              <div className="text-stat text-text-primary">
                <StatCounter value="100+" />
              </div>
              <div className="text-small mt-1.5">
                products &amp; systems shipped over 5 years
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-primary">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span>5+ years</span>
            </div>
          </div>

          <div>
            <h3 className="text-h3 mb-1.5">Proven across 100+ launches</h3>
            <p className="text-body">
              From national media platforms and government initiatives to fast-moving consumer apps and healthcare startups—we know what survives production.
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Card 2: Full-stack engineering depth */}
      <FadeInSection delay={0.06}>
        <div className="h-full rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between gap-8">
          <div className="rounded-xl border border-border bg-surface-muted/70 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                <Cpu className="h-3.5 w-3.5 text-accent" />
                Production Stack &amp; Architecture
              </span>
              <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-medium text-success">
                End-to-end
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STACK_NODES.map((node) => (
                <div
                  key={node.name}
                  className="rounded-lg border border-border bg-surface px-3 py-2"
                >
                  <div className="text-xs font-medium text-text-primary truncate">
                    {node.name}
                  </div>
                  <div className="text-[11px] text-text-muted">{node.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-h3 mb-1.5">Full-stack product engineering</h3>
            <p className="text-body">
              We build complex backends, web and mobile apps, and automations end to end—so your product ships cleanly without hiring separate agencies.
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Card 3: You own every repo & file */}
      <FadeInSection delay={0.1}>
        <div className="h-full rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between gap-8">
          <div className="rounded-xl border border-border bg-surface-muted/70 divide-y divide-border overflow-hidden">
            {FILES.map((file) => {
              const Icon = file.icon;
              return (
                <div
                  key={file.name}
                  className="flex items-center justify-between px-4 py-2.5 bg-surface/65 text-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 text-text-muted shrink-0" />
                    <span className="font-medium text-text-primary truncate">
                      {file.name}
                    </span>
                    <span className="text-xs text-text-muted shrink-0">
                      {file.size}
                    </span>
                  </div>
                  <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-medium text-success shrink-0">
                    Yours
                  </span>
                </div>
              );
            })}
          </div>

          <div>
            <h3 className="text-h3 mb-1.5">You own every repo &amp; asset</h3>
            <p className="text-body">
              Every Figma library, system architecture doc, production codebase, performance report, and launch video lives in your workspace from day one.
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Card 4: Private AI & in-house tools on your own servers */}
      <FadeInSection delay={0.14}>
        <div className="h-full rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between gap-8">
          <div className="rounded-xl border border-border bg-surface-muted/70 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
                <Lock className="h-4 w-4 text-accent" />
                <span>Private AI Node · Client VPC</span>
              </div>
              <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-medium text-success">
                Local-only
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-text-body">
              {[
                "Zero third-party LLM data egress or external retention",
                "Custom in-house workflow tools hosted on your servers",
                "DPDP Act consent & data residency baked into architecture",
              ].map((check) => (
                <div key={check} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success/15 text-success shrink-0">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                  </span>
                  <span>{check}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-border text-[11px] text-text-muted">
              Your infrastructure · Full data privacy &amp; control
            </div>
          </div>

          <div>
            <h3 className="text-h3 mb-1.5">
              Private AI &amp; in-house tools on your servers
            </h3>
            <p className="text-body">
              We deploy AI automations and custom internal software directly on your local infrastructure so sensitive company and customer data stays strictly under your control.
            </p>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
