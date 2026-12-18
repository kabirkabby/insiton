import type { Metadata } from "next";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Insiton Studio handles your personal information and inquiries.",
};

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information we collect",
      body: "When you submit our project inquiry form or email hello@insiton.com, we collect your name, work email, company name, and the project details you choose to share.",
    },
    {
      title: "2. How we use your information",
      body: "We use your contact details solely to respond to your inquiry, prepare project proposals, and communicate during an active engagement. We never sell, rent, or trade your data.",
    },
    {
      title: "3. Analytics and cookies",
      body: "We store only essential local browser state, such as your light or dark theme preference in localStorage, without invasive cross-site advertising trackers.",
    },
    {
      title: "4. Data retention and rights",
      body: "Under GDPR and applicable privacy regulations, you may request access to, correction of, or deletion of your inquiry records at any time by writing to hello@insiton.com.",
    },
    {
      title: "5. Contact",
      body: "Insiton Studio · New Delhi, India · hello@insiton.com.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
      <BlurTextReveal as="h1" text="Privacy Policy" className="text-h1" immediate />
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
