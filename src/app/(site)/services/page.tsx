import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getFaqs, getServices } from "@/sanity/lib/data";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ClosingCta } from "@/components/layout/ClosingCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Eight capabilities across product design, full-stack development, private local AI automations, data analytics, DPDP Act compliance, and launch production.",
};

export default async function ServicesPage() {
  const [services, faqs] = await Promise.all([
    getServices(),
    getFaqs("services"),
  ]);

  const steps = [
    {
      num: "01",
      title: "Intro call",
      desc: "A 25-minute conversation with a founding partner to inspect your product, constraints, and target launch window.",
    },
    {
      num: "02",
      title: "Research",
      desc: "Week-one discovery with 8 to 12 moderated customer calls and an analytics audit so we fix real bottlenecks first.",
    },
    {
      num: "03",
      title: "Design sprints",
      desc: "Interactive Figma or code prototypes shipped every Thursday afternoon, tested with users and refined immediately.",
    },
    {
      num: "04",
      title: "Build, launch & support",
      desc: "Production web, mobile, and backend engineering, launch assets, and live support alongside your team.",
    },
  ];

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl space-y-4">
          <BlurTextReveal
            as="h1"
            text="Eight capabilities, one senior team"
            className="text-h1"
            immediate
          />
          <p className="text-lead">
            Every engagement runs on clear deliverables, fixed weekly milestones, and direct access to the practitioners designing your software.
          </p>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {services.map((service, i) => (
            <FadeInSection key={service.slug} delay={i * 0.04}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-6 py-8 lg:grid-cols-[1.15fr_1fr_auto] items-center hover:bg-surface-muted/40 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
              >
                <div className="space-y-1.5">
                  <h2 className="text-h3-serif group-hover:text-accent transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-body max-w-lg">{service.shortSummary}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-caption mb-0.5">Deliverables</div>
                    <div className="text-text-primary font-medium line-clamp-2">
                      {service.deliverables}
                    </div>
                  </div>
                  <div>
                    <div className="text-caption mb-0.5">Timeline</div>
                    <div className="text-text-primary font-medium">
                      {service.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="text-caption mb-0.5">Engagement</div>
                    <div className="text-text-primary font-medium">
                      {service.startingPrice}
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-label text-text-primary group-hover:text-accent transition-colors">
                  <span>Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* 4-Step Process Grid */}
      <section className="border-t border-border bg-surface-muted/45 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-10">
          <h2 className="text-h2">From first call to launch</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-border bg-surface p-6 space-y-3"
              >
                <div className="font-mono text-xs text-accent">{step.num}</div>
                <h3 className="text-h3">{step.title}</h3>
                <p className="text-body">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 pb-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
          <h2 className="text-h2">Questions about how we work</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
