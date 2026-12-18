import type { Metadata } from "next";
import { getFaqs, getSiteSettings } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your product. A founding partner at Insiton will reply within one business day.",
};

export default async function ContactPage() {
  const [settings, faqs] = await Promise.all([
    getSiteSettings(),
    getFaqs("contact"),
  ]);

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <BlurTextReveal
                as="h1"
                text="Tell us about your product"
                className="text-h1"
                immediate
              />
              <p className="text-lead">
                Two project slots are open for January. Share a few details and a founding partner will respond within one business day.
              </p>
            </div>

            <div className="space-y-4 border-t border-border pt-6 text-sm">
              <div>
                <div className="text-caption mb-0.5">Email</div>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-label hover:text-accent transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </div>
              <div>
                <div className="text-caption mb-0.5">Phone</div>
                <a
                  href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                  className="text-label hover:text-accent transition-colors"
                >
                  {settings.contactPhone}
                </a>
              </div>
              <div>
                <div className="text-caption mb-0.5">Studio</div>
                <div className="text-label">{settings.contactAddress}</div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted/45 py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
          <h2 className="text-h2">Common questions</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
