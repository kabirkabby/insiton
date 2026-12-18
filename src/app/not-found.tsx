import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-bg flex items-center justify-center px-6 py-24">
      <div className="max-w-md text-center space-y-5">
        <div className="text-caption uppercase tracking-widest text-accent">
          404
        </div>
        <h1 className="text-h1">Page not found</h1>
        <p className="text-lead">
          The page you are looking for doesn&rsquo;t exist or has been moved.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <LinkButton href="/" variant="primary" size="lg">
            Back to home
          </LinkButton>
          <LinkButton href="/work" variant="secondary" size="lg">
            See our work
          </LinkButton>
        </div>
      </div>
    </main>
  );
}
