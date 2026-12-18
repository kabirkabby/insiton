import { Plus } from "lucide-react";
import type { FaqItem } from "@/types/cms";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
  headingId?: string;
}

export function FaqAccordion({
  items,
  className,
  headingId,
}: FaqAccordionProps) {
  return (
    <div
      className={cn("divide-y divide-border border-y border-border", className)}
      aria-labelledby={headingId}
    >
      {items.map((item) => (
        <details
          key={item._id}
          className="faq-item group py-5 transition-colors"
        >
          <summary className="flex items-center justify-between gap-4 text-left select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md">
            <span className="text-h4 text-text-primary group-hover:text-accent transition-colors">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-transform duration-200 group-open:rotate-45"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </summary>
          <div className="pt-3 pr-10 text-body text-text-body leading-relaxed">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
