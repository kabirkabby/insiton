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
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ProjectVisual } from "@/components/mockups/ProductMockups";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ClientLogoStrip } from "@/components/sections/ClientLogoStrip";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { WorkTabs } from "@/components/sections/WorkTabs";
import { ValueBento } from "@/components/sections/ValueBento";
import { ReviewCarousel } from "@/components/sections/ReviewCarousel";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { CALENDLY_URL } from "@/lib/constants";

export default async function HomePage() {
  const [projects, reviews, homeFaqs] = await Promise.all([
    getProjects(),
    getReviews(),
    getFaqs("home"),
  ]);

  const heroProject =
    projects.find((p) => p.slug === "rexruiters") ?? projects[0];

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
              75+ projects shipped over 5 years. We design products, engineer scalable web, mobile, and private on-premise AI systems, deliver deep data analytics &amp; DPDP Act compliance, and craft launch assets.
            </p>
          </FadeInSection>
          <FadeInSection immediate delay={0.2} y={10}>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <LinkButton href={CALENDLY_URL} variant="primary" size="lg">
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
                75+ products shipped across 5 years for global businesses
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
      <CapabilitiesSection />

      {/* 3. Process / Sticky Timeline & Mobile Swipe Deck Section */}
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
            text="Why businesses partner with Insiton"
            className="text-h2"
          />
          <p className="text-lead">
            Not just a design studio. We are a senior product building team that designs, engineers, and equips businesses to launch, or works straight alongside your engineers.
          </p>
        </div>

        <ValueBento />
      </section>

      {/* 6. Testimonials Carousel */}
      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <ReviewCarousel reviews={reviews} />
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="border-t border-border bg-bg pt-20 md:pt-28 pb-8">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
            <div className="space-y-3 lg:sticky lg:top-24">
              <BlurTextReveal
                as="h2"
                text="What founders ask on the first call"
                className="text-h2"
              />
              <p className="text-body">
                Clear answers on scoping, engineering stack, launch collateral, and how we work with your business.
              </p>
            </div>
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 8. Closing CTA */}
      <ClosingCta />
    </div>
  );
}
