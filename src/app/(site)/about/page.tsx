import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { getSiteSettings, getTeamMembers } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { StatCounter } from "@/components/motion/StatCounter";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { HangingTeamCards } from "@/components/sections/HangingTeamCards";
import { ClosingCta } from "@/components/layout/ClosingCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "A full-stack product design, engineering, and launch team based in New Delhi, working with companies worldwide.",
};

export default async function AboutPage() {
  const [team, settings] = await Promise.all([
    getTeamMembers(),
    getSiteSettings(),
  ]);

  const rules = [
    {
      title: "Users first",
      theme: "terracotta" as const,
      body: "Every engagement starts with 8–12 conversations with your real users. Opinions stay secondary to observed friction.",
    },
    {
      title: "Progress every week",
      theme: "cobalt" as const,
      body: "We deliver a tested clickable prototype every Thursday so your team sees tangible momentum from week one.",
    },
    {
      title: "Built to last",
      theme: "emerald" as const,
      body: "Clean semantic tokens, accessible states, and organized Figma libraries your engineers enjoy maintaining years later.",
    },
  ];

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-16">
        <div className="max-w-3xl space-y-4">
          <BlurTextReveal
            as="h1"
            text="A full-stack product & launch team"
            className="text-h1"
            immediate
          />
          <p className="text-lead">
            Founded in 2021 and based in New Delhi, Insiton brings strategy, product design, full-stack engineering, private AI, data analytics, legal compliance, and launch production together in one senior team—with 100+ projects shipped worldwide.
          </p>
        </div>

        {/* 3-Photo Studio Collage */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="relative aspect-[16/10] md:col-span-2 md:aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface-muted">
            <Image
              src="/images/studio-1.jpg"
              alt="Insiton main studio workspace"
              fill
              className="object-cover"
            />
          </div>
          <div className="grid gap-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-muted">
              <Image
                src="/images/studio-2.jpg"
                alt="Designers collaborating at Insiton"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-muted">
              <Image
                src="/images/studio-office.jpg"
                alt="Insiton studio exterior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Studio Stats */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-border py-8">
          {settings.studioStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-stat">
                <StatCounter value={stat.value} />
              </div>
              <div className="text-label pt-1">{stat.label}</div>
              <p className="text-small">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Rules We Work By */}
      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-10">
          <h2 className="text-h2">Three rules we work by</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {rules.map((rule, i) => (
              <FadeInSection key={rule.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6 space-y-5">
                  <FlutedGlassFrame theme={rule.theme} padding="sm">
                    <div className="rounded-lg bg-surface p-4 text-center">
                      <span className="font-serif text-2xl text-text-primary">
                        0{i + 1}
                      </span>
                    </div>
                  </FlutedGlassFrame>
                  <div className="space-y-2">
                    <h3 className="text-h3">{rule.title}</h3>
                    <p className="text-body">{rule.body}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Hanging Team Cards */}
      <section
        id="team"
        className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 md:py-24"
      >
        <HangingTeamCards team={team} />
      </section>

      {/* Visit Our Studio */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pb-8">
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-muted">
            <Image
              src="/images/studio-office.jpg"
              alt="Insiton studio in New Delhi"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-h3-serif">Our studio</h2>
            <p className="text-body">
              Based in New Delhi and collaborating daily with product, engineering, and leadership teams across India, the UAE, Europe, and North America.
            </p>
            <div className="text-label pt-1">{settings.contactAddress}</div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
