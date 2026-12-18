import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import {
  getFaqs,
  getProjects,
  getReviews,
} from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { HeroScrollStage } from "@/components/motion/HeroScrollStage";
import { StatCounter } from "@/components/motion/StatCounter";
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  CapabilityMiniPreview,
  ProjectVisual,
} from "@/components/mockups/ProductMockups";
import { ClientLogoStrip } from "@/components/sections/ClientLogoStrip";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { WorkTabs } from "@/components/sections/WorkTabs";
import { ValueBento } from "@/components/sections/ValueBento";
import { ReviewCarousel } from "@/components/sections/ReviewCarousel";
import { ClosingCta } from "@/components/layout/ClosingCta";

export default async function HomePage() {
  const [projects, reviews, homeFaqs] = await Promise.all([
    getProjects(),
    getReviews(),
    getFaqs("home"),
  ]);

  const heroProject =
    projects.find((p) => p.slug === "rexruiters") ?? projects[0];
  const spotlight =
    projects.find((p) => p.slug === "aurex-privy-estate") ?? projects[0];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-14 sm:pt-20 pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <BlurTextReveal
            as="h1"
            text="Product design, engineering & launch in one team."
            className="text-display"
            immediate
          />
          <FadeInSection immediate delay={0.12} y={10}>
            <p className="text-lead mx-auto max-w-2xl">
              100+ projects shipped over 5 years. We design products, engineer scalable web, mobile, and private on-premise AI systems, deliver deep data analytics &amp; DPDP Act compliance, and craft launch assets.
            </p>
          </FadeInSection>
          <FadeInSection immediate delay={0.2} y={10}>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <LinkButton href="/contact" variant="primary" size="lg">
                Book a call
              </LinkButton>
              <LinkButton href="/work" variant="secondary" size="lg">
                See our work
              </LinkButton>
            </div>
          </FadeInSection>
          <FadeInSection immediate delay={0.28} y={8}>
            <div className="flex items-center justify-center gap-2 pt-1 text-small">
              <span className="inline-flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span className="text-text-muted">
                100+ products shipped across 5 years for global teams
              </span>
            </div>
          </FadeInSection>
        </div>

        <div className="mt-12 sm:mt-14">
          <HeroScrollStage>
            <ProjectVisual
              slug={heroProject?.slug ?? "rexruiters"}
              visualTheme={heroProject?.visualTheme ?? "lilac"}
              heroImageUrl="/images/projects/rexruiters/hero-dashboard.webp"
              showCursors
              padding="lg"
            />
          </HeroScrollStage>
        </div>

        {/* Notable Client Credibility Strip */}
        <ClientLogoStrip />
      </section>

      {/* 2. Capabilities Section */}
      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-12">
          <div className="mx-auto max-w-2xl text-center">
            <BlurTextReveal
              as="h2"
              text="Product design, development and launch from one team."
              className="text-h2"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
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
            ].map((card, i) => (
              <FadeInSection key={card.title} delay={i * 0.05} scale={0.98}>
                <Link
                  href={card.href}
                  className="group h-full rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between gap-5 hover:border-border-strong hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-5">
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
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Process / Sticky Timeline Section */}
      <ProcessTimeline />

      {/* 4. Featured Work Interactive Tabs */}
      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <BlurTextReveal
              as="h2"
              text="Selected products we've designed & shipped"
              className="text-h2 max-w-xl"
            />
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors shrink-0"
            >
              <span>View all work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <FadeInSection scale={0.985}>
            <WorkTabs projects={projects} />
          </FadeInSection>
        </div>
      </section>

      {/* 5. Bento Value Grid */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 md:py-28 space-y-12">
        <div className="max-w-2xl space-y-3">
          <BlurTextReveal
            as="h2"
            text="Why product teams partner with Insiton"
            className="text-h2"
          />
          <p className="text-lead">
            Not just a design studio—a senior product-building team that designs, engineers, and equips you to launch, or integrates straight alongside your engineers.
          </p>
        </div>

        <ValueBento />
      </section>

      {/* 6. Featured Case Study Spotlight */}
      {spotlight && (
        <section className="border-t border-border bg-surface-muted/45 py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <FadeInSection scale={0.985}>
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:p-12">
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
                  <ProjectVisual
                    slug={spotlight.slug}
                    visualTheme={spotlight.visualTheme}
                    heroImageUrl={spotlight.heroImageUrl}
                    padding="sm"
                  />

                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="text-caption font-medium uppercase tracking-wider text-accent">
                        Featured case study · Dubai, UAE
                      </div>
                      <h2 className="text-h2">
                        {spotlight.clientName}
                      </h2>
                      <p className="text-quote">
                        {spotlight.tagline}
                      </p>
                      <p className="text-body">
                        {spotlight.summary}
                      </p>
                    </div>

                    {spotlight.metrics && spotlight.metrics.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-border py-6">
                        {spotlight.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div className="text-stat">
                              <StatCounter value={metric.value} />
                            </div>
                            <div className="text-small mt-1">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div>
                      <Link
                        href={`/work/${spotlight.slug}`}
                        className="group inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors"
                      >
                        <span>Read the {spotlight.clientName} case study</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* 7. Testimonials Carousel */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 md:py-28">
        <ReviewCarousel reviews={reviews} />
      </section>

      {/* 8. FAQ Section */}
      <section className="border-t border-border bg-surface-muted/45 pt-20 md:pt-28 pb-8">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
            <div className="space-y-3 lg:sticky lg:top-24">
              <BlurTextReveal
                as="h2"
                text="What founders ask on the first call"
                className="text-h2"
              />
              <p className="text-body">
                Clear answers on scoping, engineering stack, launch collateral, and how we work with your team.
              </p>
            </div>
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 9. Closing CTA */}
      <ClosingCta />
    </div>
  );
}
