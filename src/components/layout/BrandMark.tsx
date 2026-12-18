import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 text-text-primary hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md",
        className
      )}
      aria-label="Insiton home"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-text-primary text-on-primary">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <rect x="1.75" y="2.25" width="2.4" height="9.5" rx="0.9" fill="currentColor" />
          <rect x="5.8" y="2.25" width="2.4" height="9.5" rx="0.9" fill="currentColor" />
          <rect x="9.85" y="2.25" width="2.4" height="9.5" rx="0.9" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-serif text-[22px] leading-none tracking-[-0.03em] text-text-primary">
          Insiton
        </span>
      )}
    </Link>
  );
}
