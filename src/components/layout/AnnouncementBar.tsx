"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

interface AnnouncementBarProps {
  enabled: boolean;
  badge: string;
  text: string;
  href: string;
}

export function AnnouncementBar({
  enabled,
  badge,
  text,
  href,
}: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(false);

  if (!enabled || dismissed) return null;

  return (
    <div className="relative bg-surface-dark text-on-image border-b border-white/10">
      <div className="mx-auto flex max-w-[1200px] items-center justify-center px-10 py-2 text-xs sm:text-[13px]">
        {href.startsWith("http") ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-colors"
          >
            <span className="rounded-full bg-white text-[#141416] px-2 py-0.5 text-[11px] font-semibold leading-none">
              {badge}
            </span>
            <span className="truncate">{text}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </a>
        ) : (
          <Link
            href={href}
            className="group inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-colors"
          >
            <span className="rounded-full bg-white text-[#141416] px-2 py-0.5 text-[11px] font-semibold leading-none">
              {badge}
            </span>
            <span className="truncate">{text}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close announcement"
          className="absolute right-3 sm:right-5 inline-flex h-6 w-6 items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
