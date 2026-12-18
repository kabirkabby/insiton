"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { PricingPlan } from "@/types/cms";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PricingSection({
  plans,
  heading = "One senior team, one monthly price",
  subheading,
}: {
  plans: PricingPlan[];
  heading?: string;
  subheading?: string;
}) {
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  return (
    <div className="space-y-10">
      <div className="flex flex-col items-center text-center gap-4">
        <h2 className="text-h2 max-w-xl">{heading}</h2>
        {subheading && <p className="text-lead max-w-xl">{subheading}</p>}

        {/* Segmented Monthly / Quarterly Toggle */}
        <div className="mt-2 inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
              billing === "monthly"
                ? "bg-surface text-text-primary shadow-xs border border-border"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("quarterly")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
              billing === "quarterly"
                ? "bg-surface text-text-primary shadow-xs border border-border"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            <span>Quarterly</span>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">
              Save 10%
            </span>
          </button>
        </div>
      </div>

      {/* 3-Column Pricing Cards */}
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price =
            billing === "quarterly" ? plan.quarterlyPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 overflow-hidden",
                plan.isPopular
                  ? "border-border-strong bg-surface shadow-[0_20px_40px_-20px_rgba(17,17,19,0.14)]"
                  : "border-border bg-surface"
              )}
            >
              {plan.isPopular && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#F9B88B_0%,#3346D3_52%,#9E88F3_100%)]"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-h3">{plan.name}</h3>
                  {plan.isPopular && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="text-small min-h-[42px]">{plan.description}</p>

                <div className="mt-6 mb-7 flex items-baseline gap-1.5">
                  <span className="text-price tabular-nums">{price}</span>
                  {!plan.isCustom && (
                    <span className="text-small text-text-muted">/month</span>
                  )}
                </div>

                <ul className="space-y-3 border-t border-border pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-text-body"
                    >
                      <Check
                        className="h-4 w-4 text-success shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <LinkButton
                  href="/contact"
                  variant={plan.isPopular ? "primary" : "secondary"}
                  size="lg"
                  className="w-full"
                >
                  {plan.ctaLabel}
                </LinkButton>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-center text-caption">
        Prices exclude VAT. Pause or cancel any time with 30 days&rsquo; notice.
      </p>
    </div>
  );
}
