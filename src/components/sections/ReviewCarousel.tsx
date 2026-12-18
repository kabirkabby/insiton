"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { ReviewItem } from "@/types/cms";
import { cn } from "@/lib/utils";

export function ReviewCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const [centerIndex, setCenterIndex] = useState(0);

  if (reviews.length === 0) return null;

  const prevIndex = (centerIndex - 1 + reviews.length) % reviews.length;
  const nextIndex = (centerIndex + 1) % reviews.length;

  const visible = [
    { item: reviews[prevIndex], pos: "left" as const },
    { item: reviews[centerIndex], pos: "center" as const },
    { item: reviews[nextIndex], pos: "right" as const },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
            <span className="ml-2 text-small text-text-muted">4.9 / 5.0 average</span>
          </div>
          <h2 className="text-h2">Rated 4.9 by founders and businesses</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCenterIndex(prevIndex)}
            aria-label="Previous review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-primary hover:border-border-strong hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCenterIndex(nextIndex)}
            aria-label="Next review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-primary hover:border-border-strong hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3-Up Responsive Cards with Center Card Emphasis */}
      <div className="grid gap-5 lg:grid-cols-[0.88fr_1.15fr_0.88fr] items-stretch">
        {visible.map(({ item, pos }) => {
          const isCenter = pos === "center";
          return (
            <article
              key={`${item._id}-${pos}`}
              onClick={() => {
                if (pos === "left") setCenterIndex(prevIndex);
                if (pos === "right") setCenterIndex(nextIndex);
              }}
              className={cn(
                "rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200",
                isCenter
                  ? "border-border-strong bg-surface shadow-[0_18px_40px_-20px_rgba(17,17,19,0.14)]"
                  : "hidden lg:flex border-border bg-surface-muted/60 opacity-85 hover:opacity-100 cursor-pointer"
              )}
            >
              <blockquote
                className={cn(
                  "text-text-primary leading-relaxed",
                  isCenter ? "font-serif text-[22px] sm:text-[25px] leading-[1.32] tracking-[-0.015em]" : "text-body"
                )}
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="mt-7 pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <div className="text-label">{item.authorName}</div>
                  <div className="text-caption">
                    {item.authorRole ? `${item.authorRole}, ${item.companyName}` : item.companyName}
                  </div>
                </div>
                <span className="rounded-full bg-surface-muted border border-border px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                  {item.companyName}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
