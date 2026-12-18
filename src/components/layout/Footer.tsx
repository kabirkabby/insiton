import Link from "next/link";
import type { SiteSettings } from "@/types/cms";
import { BrandMark } from "./BrandMark";

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "x") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (platform === "linkedin") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    );
  }
  if (platform === "dribbble") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 sm:pt-14 pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2.3fr_1.15fr] lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark />
            <p className="text-small max-w-[280px]">
              Full-stack product design, engineering and launch team. New Delhi · working worldwide.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {settings.socialLinks.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Insiton on ${item.platform}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-muted hover:text-text-primary hover:border-border-strong transition-colors"
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* 3-Column Navigation Group (keeps mobile compact on a single row) */}
          <div className="grid grid-cols-3 gap-5 sm:gap-8">
            {/* Studio */}
            <div>
              <h3 className="text-caption font-medium text-text-muted mb-3">
                Studio
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/work" className="text-text-primary hover:text-accent transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-text-primary hover:text-accent transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-text-primary hover:text-accent transition-colors">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-caption font-medium text-text-muted mb-3">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/journal" className="text-text-primary hover:text-accent transition-colors">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-text-primary hover:text-accent transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-caption font-medium text-text-muted mb-3">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/privacy" className="text-text-primary hover:text-accent transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-text-primary hover:text-accent transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-border pt-7 lg:border-t-0 lg:pt-0">
            <h3 className="text-caption font-medium text-text-muted mb-3">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="font-medium text-text-primary hover:text-accent transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                  className="text-text-body hover:text-text-primary transition-colors"
                >
                  {settings.contactPhone}
                </a>
              </li>
              <li className="text-text-muted leading-relaxed">
                {settings.contactAddress}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-caption">
          <span>© 2026 Insiton Studio. All rights reserved.</span>
          <span className="text-text-muted">New Delhi · Worldwide</span>
        </div>
      </div>
    </footer>
  );
}
