import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PortableText } from "@portabletext/react";
import type { Metadata } from "next";
import {
  getJournalArticleBySlug,
  getJournalArticles,
} from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { ClosingCta } from "@/components/layout/ClosingCta";

export async function generateStaticParams() {
  const articles = await getJournalArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getJournalArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getJournalArticleBySlug(slug),
    getJournalArticles(),
  ]);

  if (!article) notFound();

  const more = allArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <div>
      <article className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All posts</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-caption mb-4">
            <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-medium text-text-primary">
              {article.category}
            </span>
            <span>{formatDate(article.publishedDate)}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          <BlurTextReveal
            as="h1"
            text={article.title}
            className="text-h1"
            immediate
          />

          <p className="text-lead mt-5">{article.excerpt}</p>

          <div className="mt-6 pb-8 border-b border-border flex items-center gap-3 text-sm">
            <span className="font-medium text-text-primary">
              Written by {article.authorName}
            </span>
            <span className="text-text-muted">· {article.authorRole}</span>
          </div>

          <div className="mt-8 mb-10">
            <FlutedGlassFrame theme={article.coverTheme} padding="md">
              <div className="rounded-lg bg-surface p-8 sm:p-10 text-center">
                <div className="text-caption uppercase tracking-widest text-accent mb-2">
                  Insiton Field Notes
                </div>
                <div className="font-serif text-2xl sm:text-3xl text-text-primary">
                  {article.category}
                </div>
              </div>
            </FlutedGlassFrame>
          </div>

          {/* Body Content (Portable Text or Structured Sections) */}
          <div className="space-y-10">
            {Array.isArray(article.body) && article.body.length > 0 ? (
              <div className="space-y-5 text-[17px] leading-relaxed text-text-body">
                <PortableText
                  value={article.body as Parameters<typeof PortableText>[0]["value"]}
                />
              </div>
            ) : (
              article.bodySections?.map((sec) => (
                <section key={sec.heading} className="space-y-4">
                  <h2 className="text-h3-serif">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-[17px] leading-[1.7] text-text-body">
                      {p}
                    </p>
                  ))}
                </section>
              ))
            )}
          </div>

          <div className="mt-14 pt-8 border-t border-border">
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-label text-text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All posts</span>
            </Link>
          </div>
        </div>

        {/* More Articles */}
        <div className="mt-20 border-t border-border pt-14 space-y-8">
          <h2 className="text-h3-serif">More articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((other) => (
              <Link
                key={other.slug}
                href={`/journal/${other.slug}`}
                className="group rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between hover:border-border-strong transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="text-caption">{other.category}</div>
                  <h3 className="text-large group-hover:text-accent transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-small line-clamp-3">{other.excerpt}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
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
