import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import {
  getFaqs,
  getProjects,
  getServiceBySlug,
  getServices,
} from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ProjectVisual } from "@/components/mockups/ProductMockups";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { CALENDLY_URL } from "@/lib/constants";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.shortSummary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, projects, faqs] = await Promise.all([
    getServiceBySlug(slug),
    getProjects(),
    getFaqs("services"),
  ]);

  if (!service) notFound();

  const related = projects
    .filter((p) => service.relatedProjectSlugs.includes(p.slug))
    .slice(0, 2);

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All services</span>
        </Link>

        <div className="max-w-3xl space-y-5">
          <BlurTextReveal
            as="h1"
            text={service.title}
            className="text-h1"
            immediate
          />
          <p className="text-lead">{service.overviewBody}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <LinkButton href={CALENDLY_URL} variant="primary" size="lg">
              Book a call
            </LinkButton>
            <LinkButton href="/work" variant="secondary" size="lg">
              See our work
            </LinkButton>
          </div>
        </div>

        {/* 3-Column Metadata Strip */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3 border-y border-border py-6">
          <div>
            <div className="text-caption mb-1">Deliverables</div>
            <div className="text-label">{service.deliverables}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Typical timeline</div>
            <div className="text-label">{service.timeline}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Engagement</div>
            <div className="text-label">{service.startingPrice}</div>
          </div>
        </div>

        {/* What You Get */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-7 sm:p-8 space-y-5">
            <h2 className="text-h3-serif">What&rsquo;s included</h2>
            <ul className="space-y-3">
              {service.includedItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body"
                >
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface-muted/60 p-7 sm:p-8 space-y-5">
            <h2 className="text-h3-serif">Good fit if</h2>
            <ul className="space-y-3">
              {service.goodFitItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Case Studies */}
        {related.length > 0 && (
          <div className="mt-20 space-y-8">
            <h2 className="text-h3-serif">Related case studies</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group rounded-2xl border border-border bg-surface p-5 hover:border-border-strong transition-colors"
                >
                  <ProjectVisual
                    slug={project.slug}
                    visualTheme={project.visualTheme}
                    heroImageUrl={project.heroImageUrl}
                    compact
                    padding="sm"
                  />
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <div className="text-h3 group-hover:text-accent transition-colors">
                        {project.clientName}
                      </div>
                      <div className="text-small">{project.tagline}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-text-muted group-hover:translate-x-0.5 transition-transform shrink-0 ml-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-surface-muted/45 py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
          <h2 className="text-h2">Common questions</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
