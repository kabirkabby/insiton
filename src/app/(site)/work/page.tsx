import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { getProjects, getReviews, getWebsites } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { ProjectVisual } from "@/components/mockups/ProductMockups";
import { ReviewCarousel } from "@/components/sections/ReviewCarousel";
import { ClosingCta } from "@/components/layout/ClosingCta";

export const metadata: Metadata = {
  title: "Work",
  description:
    "100+ projects shipped over 5 years. Explore product design, engineering, launch case studies, and B2B websites.",
};

export default async function WorkPage() {
  const [projects, websites, reviews] = await Promise.all([
    getProjects(),
    getWebsites(),
    getReviews(),
  ]);

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-16">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <BlurTextReveal
            as="h1"
            text="100+ projects shipped over 5 years"
            className="text-h1"
            immediate
          />
          <p className="text-lead">
            Selected web apps, mobile tools, design systems, and brand ecosystems built alongside founding product and engineering teams.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {projects.map((project, i) => (
            <FadeInSection key={project.slug} delay={i * 0.04}>
              <Link
                href={`/work/${project.slug}`}
                className="group block h-full rounded-3xl border border-border bg-surface p-5 sm:p-6 hover:border-border-strong transition-colors"
              >
                <ProjectVisual
                  slug={project.slug}
                  visualTheme={project.visualTheme}
                  heroImageUrl={project.heroImageUrl}
                  compact
                  padding="sm"
                />
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-h3 group-hover:text-accent transition-colors">
                      {project.clientName}
                    </h2>
                    <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
                      {project.industry}
                    </span>
                  </div>
                  <p className="text-body">{project.summary}</p>
                  <div className="pt-2 inline-flex items-center gap-1.5 text-label text-text-primary group-hover:text-accent transition-colors">
                    <span>View case study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>

        {/* Websites We've Built */}
        <div className="mt-20 border-t border-border pt-16 space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-h2">Websites we&rsquo;ve built</h2>
            <p className="text-lead">
              Conversion-focused B2B, advisory, and commerce websites built for teams across the US, India, New Zealand, and worldwide.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {websites.map((site, i) => (
              <FadeInSection key={site._id} delay={i * 0.04}>
                <a
                  href={site.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-4 sm:p-5 hover:border-border-strong transition-colors"
                >
                  <div className="space-y-4">
                    <FlutedGlassFrame theme={site.visualTheme ?? "charcoal"} padding="sm">
                      <div className="aspect-[16/10] overflow-hidden rounded-lg bg-surface">
                        <Image
                          src={site.screenshotUrl}
                          alt={`${site.name} live website`}
                          width={2400}
                          height={1500}
                          unoptimized
                          className="w-full h-full block object-cover"
                        />
                      </div>
                    </FlutedGlassFrame>

                    <div className="space-y-2 px-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-h3 group-hover:text-accent transition-colors">
                            {site.name}
                          </h3>
                          <div className="text-caption mt-0.5">
                            {site.industry} · {site.location}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-text-primary">
                          {site.tag}
                        </span>
                      </div>
                      <p className="text-small text-text-body leading-relaxed">
                        {site.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 px-1 pt-3 border-t border-border flex items-center justify-between text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                    <span>Visit live site</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <ReviewCarousel reviews={reviews} />
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
