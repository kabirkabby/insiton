import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { StatCounter } from "@/components/motion/StatCounter";
import { ProjectVisual } from "@/components/mockups/ProductMockups";
import { ClosingCta } from "@/components/layout/ClosingCta";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.clientName} Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) notFound();

  const moreProjects = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <div>
      <article className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All work</span>
        </Link>

        <div className="max-w-3xl space-y-4">
          <div className="text-caption font-medium uppercase tracking-wider text-accent">
            {project.clientName}
          </div>
          <BlurTextReveal
            as="h1"
            text={project.tagline}
            className="text-h1"
            immediate
          />
          <p className="text-lead">{project.summary}</p>
          {project.liveUrl && (
            <div className="pt-1">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:border-border-strong hover:text-accent transition-colors"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        {/* 5-Column Metadata Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 border-y border-border py-6">
          <div>
            <div className="text-caption mb-1">Industry</div>
            <div className="text-label">{project.industry}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Services</div>
            <div className="text-label">{project.services.join(", ")}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Year</div>
            <div className="text-label">{project.year}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Timeline</div>
            <div className="text-label">{project.timeline}</div>
          </div>
          <div>
            <div className="text-caption mb-1">Platform</div>
            <div className="text-label">{project.platform}</div>
          </div>
        </div>

        {/* Hero Fluted-Glass Showcase */}
        <div className="mt-10">
          <ProjectVisual
            slug={project.slug}
            visualTheme={project.visualTheme}
            heroImageUrl={project.heroImageUrl}
            padding="lg"
          />
        </div>

        {/* 3-Column KPI Highlight Row (only when metrics exist) */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-3 rounded-2xl border border-border bg-surface p-7 sm:p-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-stat">
                  <StatCounter value={m.value} />
                </div>
                <div className="text-small mt-1.5">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Editorial Split Sections */}
        <div className="mt-16 space-y-14">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] border-t border-border pt-10">
            <h2 className="text-h3-serif">{project.challengeTitle}</h2>
            <p className="text-body leading-relaxed text-[17px]">
              {project.challengeBody}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] border-t border-border pt-10">
            <h2 className="text-h3-serif">{project.approachTitle}</h2>
            <div className="space-y-6">
              <p className="text-body leading-relaxed text-[17px]">
                {project.approachBody}
              </p>
              <div className="rounded-2xl border border-border bg-surface-muted/60 p-6 space-y-3">
                <div className="text-h4">What we shipped</div>
                <ul className="space-y-2.5">
                  {project.deliverablesHighlight.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-body"
                    >
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Behance-Style Visual Gallery Slides */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="mt-20 border-t border-border pt-14 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-h3-serif">Product &amp; Visual Showcase</h2>
              <span className="text-caption">
                {project.galleryImages.length} showcase boards
              </span>
            </div>

            <div className="space-y-5 sm:space-y-7">
              {project.galleryImages.map((src, idx) => {
                const caption = project.galleryCaptions?.[idx];
                return (
                  <figure
                    key={src}
                    className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
                  >
                    <Image
                      src={src}
                      alt={caption || `${project.clientName} showcase board ${idx + 1}`}
                      width={1920}
                      height={1080}
                      unoptimized
                      sizes="(max-width: 1200px) 100vw, 1136px"
                      className="w-full h-auto block"
                    />
                    {caption && (
                      <figcaption className="border-t border-border bg-surface-muted/45 px-4 sm:px-5 py-3 text-caption text-text-muted">
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* More Projects */}
        <div className="mt-20 border-t border-border pt-14 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-h3-serif">More projects</h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-label hover:text-accent transition-colors"
            >
              <span>All work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {moreProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/work/${other.slug}`}
                className="group rounded-2xl border border-border bg-surface p-5 hover:border-border-strong transition-colors"
              >
                <ProjectVisual
                  slug={other.slug}
                  visualTheme={other.visualTheme}
                  heroImageUrl={other.heroImageUrl}
                  compact
                  padding="sm"
                />
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <div className="text-h3 group-hover:text-accent transition-colors">
                      {other.clientName}
                    </div>
                    <div className="text-small">{other.industry}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-text-muted group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <ClosingCta />
    </div>
  );
}
