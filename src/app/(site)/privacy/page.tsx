import type { Metadata } from "next";
import { BlurTextReveal } from "@/components/motion/BlurTextReveal";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Insiton Studio collects, processes, protects, and honours your rights regarding personal data under India's Digital Personal Data Protection Act, 2023 (DPDP Act).",
};

const SECTIONS = [
  {
    title: "1. Data Fiduciary and Scope",
    body: [
      'This Privacy Notice is issued by Insiton Studio ("Insiton", "we", "us", or "our"), based in New Delhi, India, acting as a Data Fiduciary under Section 2(i) of the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable rules.',
      "This notice explains how we collect, process, store, safeguard, and erase digital personal data submitted through our website (insiton.com), inquiry forms, emails, and scheduling links.",
    ],
  },
  {
    title: "2. Personal Data We Collect (Section 5 Notice)",
    body: [
      "We practice strict data minimisation and collect only the personal data you voluntarily provide when reaching out to us:",
    ],
    bullets: [
      "Full name, email address, and project details submitted through our contact form.",
      "Name, email address, preferred meeting slot, and optional notes if you book a discovery call through Calendly.",
      "Any information you choose to share directly when emailing hello@insiton.com or calling +91 99151 66650.",
      "Essential browser storage only (such as your light or dark theme preference in localStorage). We do not run invasive cross-site advertising cookies or sell user profiles.",
    ],
  },
  {
    title: "3. Purpose of Processing and Consent (Section 6)",
    body: [
      "Your personal data is processed strictly for specified, lawful purposes based on your free, specific, informed, unconditional, and unambiguous consent when you submit an inquiry or book a call:",
    ],
    bullets: [
      "To respond to your project inquiry, clarify scope, and share proposals.",
      "To schedule and conduct discovery calls or follow-up discussions requested by you.",
      "To deliver contracted services and maintain records required under applicable Indian law.",
    ],
    footer:
      "You may withdraw your consent at any time by writing to hello@insiton.com. Withdrawing consent does not affect the lawfulness of processing carried out before withdrawal, though it may prevent us from responding to an open inquiry.",
  },
  {
    title: "4. Data Processors and Cross-Border Transfers (Sections 8 and 16)",
    body: [
      "We never sell, rent, or trade your personal data. We share personal data solely with vetted infrastructure and communication providers acting as Data Processors under contractual safeguards:",
    ],
    bullets: [
      "Website hosting and edge delivery (Vercel).",
      "Transactional email delivery for contact inquiries (Resend).",
      "Discovery call scheduling when voluntarily used (Calendly).",
    ],
    footer:
      "Where any processor stores or processes data outside India, transfers are conducted in accordance with Section 16 of the DPDP Act, 2023 and any notifications issued by the Central Government.",
  },
  {
    title: "5. Retention and Erasure (Section 8(7))",
    body: [
      "We retain inquiry records only for as long as reasonably necessary to fulfil the purpose for which they were collected, or where retention is required by Indian law (for example, accounting or tax obligations).",
      "Once the specified purpose is no longer being served, or upon valid withdrawal of consent where no legal retention obligation applies, we erase your personal data from our active systems and direct relevant Data Processors to do the same.",
    ],
  },
  {
    title: "6. Reasonable Security Safeguards and Breach Notification (Sections 8(5) and 8(6))",
    body: [
      "We implement appropriate technical and organisational measures to prevent personal data breaches, including encrypted HTTPS/TLS transmission, least-privilege access controls, and vetted cloud infrastructure.",
      "In the unlikely event of a personal data breach, we will notify the Data Protection Board of India and each affected Data Principal in the manner and timeframe prescribed under the DPDP Act, 2023 and its rules.",
    ],
  },
  {
    title: "7. Your Rights as a Data Principal (Sections 11 to 14)",
    body: [
      "Subject to the provisions of the DPDP Act, 2023 and applicable rules, you have the following rights regarding your personal data:",
    ],
    bullets: [
      "Right to Access (Section 11): Request a summary of the personal data we process about you, the processing activities undertaken, and the identities of Data Processors with whom it has been shared.",
      "Right to Correction and Erasure (Section 12): Request correction of inaccurate or misleading data, completion or updating of incomplete records, or erasure of personal data no longer required for the purpose collected.",
      "Right of Grievance Redressal (Section 13): Raise concerns or complaints about our data handling practices directly with our Grievance Redressal Officer before approaching the Data Protection Board of India.",
      "Right to Nominate (Section 14): Nominate another individual to exercise your rights under the DPDP Act in the event of death or incapacity.",
    ],
    footer:
      "To exercise any of these rights, write to hello@insiton.com from the email address associated with your inquiry. We will verify your identity and respond within a reasonable timeframe as prescribed by law.",
  },
  {
    title: "8. Children's Personal Data (Section 9)",
    body: [
      "Insiton Studio provides business design, engineering, and advisory services intended for adults aged 18 and above. We do not knowingly collect, track, or process the personal data of individuals under 18 years of age without verifiable parental or lawful guardian consent. If you believe a minor has shared personal data with us, please write to hello@insiton.com so we can promptly erase it.",
    ],
  },
  {
    title: "9. Updates to This Notice",
    body: [
      "We may revise this Privacy Notice periodically to reflect updates in our practices, service providers, or rules notified under the DPDP Act, 2023. The updated date at the top of this page indicates the most recent revision.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
      <div className="space-y-3 pb-8 border-b border-border">
        <div className="text-caption font-medium uppercase tracking-wider text-accent">
          DPDP Act, 2023 · India
        </div>
        <BlurTextReveal
          as="h1"
          text="Privacy Notice"
          className="text-h1"
          immediate
        />
        <p className="text-small text-text-muted">
          Last updated December 19, 2026
        </p>
      </div>

      <div className="mt-10 space-y-9">
        {SECTIONS.map((sec) => (
          <section key={sec.title} className="space-y-3">
            <h2 className="text-h3">{sec.title}</h2>
            {sec.body.map((para) => (
              <p key={para} className="text-body leading-relaxed">
                {para}
              </p>
            ))}
            {sec.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-body leading-relaxed">
                {sec.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {sec.footer && (
              <p className="text-body leading-relaxed pt-1">{sec.footer}</p>
            )}
          </section>
        ))}

        {/* Section 10: Grievance Redressal Officer Box */}
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-3">
          <h2 className="text-h3">10. Grievance Redressal Officer and Contact</h2>
          <p className="text-body leading-relaxed">
            For any questions, consent withdrawal requests, Data Principal rights requests, or grievances under the Digital Personal Data Protection Act, 2023, please contact our designated Grievance Redressal Officer:
          </p>
          <div className="grid gap-3 pt-2 text-sm sm:grid-cols-2">
            <div>
              <div className="text-caption text-text-muted">Officer</div>
              <div className="font-medium text-text-primary">
                Shaina, Chief Legal Officer
              </div>
            </div>
            <div>
              <div className="text-caption text-text-muted">Data Fiduciary</div>
              <div className="font-medium text-text-primary">
                Insiton Studio, New Delhi, India
              </div>
            </div>
            <div>
              <div className="text-caption text-text-muted">Email</div>
              <a
                href="mailto:hello@insiton.com"
                className="font-medium text-text-primary hover:text-accent transition-colors"
              >
                hello@insiton.com
              </a>
            </div>
            <div>
              <div className="text-caption text-text-muted">Phone</div>
              <a
                href="tel:+919915166650"
                className="font-medium text-text-primary hover:text-accent transition-colors"
              >
                +91 99151 66650
              </a>
            </div>
          </div>
          <p className="text-small text-text-muted pt-2 border-t border-border">
            If your grievance is not resolved to your satisfaction after contacting us, you retain the right under the DPDP Act, 2023 to file a complaint with the Data Protection Board of India.
          </p>
        </section>

        <p className="text-caption text-text-muted">
          Note: This Privacy Notice is drafted to align with India&apos;s Digital Personal Data Protection Act, 2023 and should be periodically reviewed alongside newly notified DPDP Rules by qualified legal counsel.
        </p>
      </div>
    </article>
  );
}
