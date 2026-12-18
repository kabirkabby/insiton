import { LinkButton } from "@/components/ui/Button";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { KeystonMockup } from "@/components/mockups/ProductMockups";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { CALENDLY_URL } from "@/lib/constants";

export function ClosingCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 md:py-24">
      <FadeInSection>
        <div className="overflow-hidden rounded-3xl border border-border bg-surface-muted">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] p-7 sm:p-10 md:p-12 lg:pr-0">
            <div className="max-w-md space-y-5">
              <h2 className="text-h2">Ready to build and launch?</h2>
              <p className="text-lead">
                Tell us what you are building and when you want to ship. A founding partner will reply with a practical plan and timeline within two days.
              </p>
              <div className="pt-1">
                <LinkButton href={CALENDLY_URL} variant="primary" size="lg">
                  Book a call
                </LinkButton>
              </div>
            </div>

            <div className="lg:translate-x-6 lg:translate-y-4">
              <FlutedGlassFrame theme="blue" padding="sm" className="lg:rounded-r-none">
                <KeystonMockup />
              </FlutedGlassFrame>
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
