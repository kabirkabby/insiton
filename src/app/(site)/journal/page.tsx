import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getJournalArticles } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { ClosingCta } from "@/components/layout/ClosingCta";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes from the Insiton studio on user research, design systems, weekly prototypes, and design engineering.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function JournalPage() {
  const articles = await getJournalArticles();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured?.slug);

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl space-y-4">
          <BlurTextReveal
            as="h1"
            text="Notes from the studio"
            className="text-h1"
            immediate
          />
          <p className="text-lead">
            Field notes on SaaS product design, customer discovery, and working cleanly alongside engineering teams.
          </p>
        </div>

        {/* Featured Article Card */}
        {featured && (
          <FadeInSection className="mt-12">
            <Link
              href={`/journal/${featured.slug}`}
              className="group grid gap-8 lg:grid-cols-[1fr_1.1fr] items-center rounded-3xl border border-border bg-surface p-6 sm:p-8 hover:border-border-strong transition-colors"
            >
              <FlutedGlassFrame theme={featured.coverTheme} padding="md">
                <div className="rounded-lg bg-surface p-6 sm:p-8 space-y-3">
                  <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                    Featured · {featured.category}
                  </span>
                  <div className="font-serif text-2xl sm:text-3xl leading-snug text-text-primary">
                    {featured.title}
                  </div>
                </div>
              </FlutedGlassFrame>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-caption">
                  <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-medium text-text-primary">
                    {featured.category}
                  </span>
                  <span>{formatDate(featured.publishedDate)}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="text-h3-serif group-hover:text-accent transition-colors">
                  {featured.title}
                </h2>
                <p className="text-body">{featured.excerpt}</p>
                <div className="pt-2 inline-flex items-center gap-1.5 text-label text-text-primary group-hover:text-accent transition-colors">
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          </FadeInSection>
        )}

        {/* Remaining Articles Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, i) => (
            <FadeInSection key={article.slug} delay={i * 0.04}>
              <Link
                href={`/journal/${article.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 hover:border-border-strong transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-caption">
                    <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-medium text-text-primary">
                      {article.category}
                    </span>
                    <span>{formatDate(article.publishedDate)}</span>
                  </div>
                  <h2 className="text-large group-hover:text-accent transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-body">{article.excerpt}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm">
                  <span className="text-text-muted">{article.authorName}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-text-primary group-hover:text-accent transition-colors">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
