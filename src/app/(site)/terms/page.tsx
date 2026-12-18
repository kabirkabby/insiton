import type { Metadata } from "next";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Standard terms governing use of the Insiton website and client engagements.",
};

export default function TermsPage() {
  const sections = [
    {
      title: "1. Scope of website content",
      body: "All case studies, service overviews, and editorial articles on insiton.com are provided for informational purposes. Specific project deliverables are governed by your signed Statement of Work.",
    },
    {
      title: "2. Intellectual property",
      body: "Upon settlement of applicable invoices under a client agreement, clients receive full ownership of bespoke Figma design files, design tokens, and production code created for their engagement.",
    },
    {
      title: "3. Retainers and cancellation",
      body: "Monthly design retainers may be paused or canceled with 30 days' written notice. Quarterly agreements cover a committed 12-week term at a discounted rate.",
    },
    {
      title: "4. Confidentiality",
      body: "We treat all pre-release product screenshots, metrics, and roadmaps shared during discovery calls as strictly confidential, and gladly execute mutual NDAs prior to review.",
    },
    {
      title: "5. Governing law",
      body: "These terms are governed by the laws of India, with disputes subject to the courts of New Delhi unless otherwise agreed in a signed client contract.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
      <BlurTextReveal as="h1" text="Terms of Service" className="text-h1" immediate />
      <p className="text-small mt-3 pb-8 border-b border-border">
        Last updated November 4, 2026
      </p>

      <div className="mt-10 space-y-8">
        {sections.map((sec) => (
          <section key={sec.title} className="space-y-2.5">
            <h2 className="text-h3">{sec.title}</h2>
            <p className="text-body leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
