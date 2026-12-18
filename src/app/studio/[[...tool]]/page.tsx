import Link from "next/link";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "@/components/studio/StudioClient";

export const metadata = {
  title: "Insiton Studio CMS",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-bg text-text-body flex items-center justify-center px-6 py-20">
        <div className="max-w-xl w-full rounded-2xl border border-border bg-surface p-8 md:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent mb-5">
            Sanity CMS Ready
          </div>
          <h1 className="text-h3-serif mb-3">Connect your Sanity project</h1>
          <p className="text-body mb-6">
            The Insiton website is running with built-in starter content. To
            launch the embedded Sanity Studio here, create a Sanity project and
            add your project ID to <code className="px-1.5 py-0.5 rounded bg-surface-muted text-text-primary text-sm">.env.local</code>.
          </p>
          <div className="rounded-xl bg-surface-muted border border-border p-4 text-sm font-mono text-text-primary space-y-1 mb-6 overflow-x-auto">
            <div>NEXT_PUBLIC_SANITY_PROJECT_ID=&quot;your-project-id&quot;</div>
            <div>NEXT_PUBLIC_SANITY_DATASET=&quot;production&quot;</div>
            <div>SANITY_API_WRITE_TOKEN=&quot;your-write-token&quot;</div>
          </div>
          <p className="text-small mb-6">
            Once configured, run <code className="px-1.5 py-0.5 rounded bg-surface-muted text-text-primary">npx tsx src/sanity/seed.ts</code> to populate all 7 schemas (Projects, Services, Journal, Reviews, FAQs, Team, and Site Settings).
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-text-primary px-5 py-2.5 text-nav text-on-primary hover:bg-accent transition-colors"
          >
            Back to Insiton home
          </Link>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
