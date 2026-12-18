"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  submitContactForm,
  type ContactActionState,
} from "@/app/actions/contact";
import { ActionButton } from "@/components/ui/Button";

const initialState: ContactActionState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }

      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
        if (announce && announcerRef.current) {
          const errEl = el.dataset.error
            ? document.getElementById(el.dataset.error)
            : null;
          if (errEl) {
            clearTimeout(timer);
            announcerRef.current.textContent = "";
            timer = setTimeout(() => {
              if (announcerRef.current) {
                announcerRef.current.textContent =
                  errEl.textContent?.trim() || "";
              }
            }, 350);
          }
        }
      } else if (
        flagged.has(el) ||
        el.getAttribute("aria-invalid") !== "true"
      ) {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
      }
    };

    const controls = form.querySelectorAll("input, select, textarea");
    controls.forEach((c) => c.setAttribute("aria-invalid", "false"));

    const onBlur = (e: Event) => {
      if (
        !CSS.supports("selector(:user-invalid)") &&
        (e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLSelectElement ||
          e.target instanceof HTMLTextAreaElement)
      ) {
        e.target.classList.toggle(
          "user-invalid-fallback",
          !e.target.validity.valid
        );
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      if (
        !CSS.supports("selector(:user-invalid)") &&
        (e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLSelectElement ||
          e.target instanceof HTMLTextAreaElement) &&
        e.target.classList.contains("user-invalid-fallback")
      ) {
        e.target.classList.toggle(
          "user-invalid-fallback",
          !e.target.validity.valid
        );
      }
      syncAria(e.target, false);
    };

    const onInvalid = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        if (!CSS.supports("selector(:user-invalid)")) {
          e.target.classList.add("user-invalid-fallback");
        }
        syncAria(e.target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(timer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10 space-y-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="text-h3-serif">Message received</h2>
        <p className="text-body">{state.message}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
      <h2 className="text-large mb-6">Project details</h2>

      <form ref={formRef} action={formAction} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-label">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Alex Rivera"
              data-error="fullName-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
            />
            <p
              id="fullName-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Please enter your full name.</span>
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="workEmail" className="block text-label">
              Work email
            </label>
            <input
              id="workEmail"
              name="workEmail"
              type="email"
              required
              autoComplete="email"
              placeholder="alex@company.com"
              data-error="workEmail-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
            />
            <p
              id="workEmail-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Enter an email in the format name@company.com.</span>
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="company" className="block text-label">
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              required
              autoComplete="organization"
              placeholder="Northgate Software"
              data-error="company-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
            />
            <p
              id="company-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Please enter your company name.</span>
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="website" className="block text-label">
              Website <span className="text-text-muted font-normal">(optional)</span>
            </label>
            <input
              id="website"
              name="website"
              type="url"
              autoComplete="url"
              placeholder="https://company.com"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="serviceNeed" className="block text-label">
              What do you need?
            </label>
            <select
              id="serviceNeed"
              name="serviceNeed"
              required
              defaultValue=""
              data-error="serviceNeed-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="" disabled>
                Select scope
              </option>
              <option value="Product design">Product design</option>
              <option value="Product development (Web, Mobile & Backend)">
                Product development (Web, Mobile &amp; Backend)
              </option>
              <option value="Private AI automation & local in-house tools">
                Private AI automation &amp; local in-house tools
              </option>
              <option value="Data analytics & performance reporting">
                Data analytics &amp; performance reporting
              </option>
              <option value="DPDP Act compliance">DPDP Act compliance</option>
              <option value="System architecture & automations">
                System architecture &amp; automations
              </option>
              <option value="Brand & website">Brand &amp; website</option>
              <option value="Pitch decks & launch videos">
                Pitch decks &amp; launch videos
              </option>
              <option value="Full product build (Design + Dev + Launch)">
                Full product build (Design + Dev + Launch)
              </option>
            </select>
            <p
              id="serviceNeed-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <span>Select a capability.</span>
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="budget" className="block text-label">
              Budget
            </label>
            <select
              id="budget"
              name="budget"
              required
              defaultValue=""
              data-error="budget-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="" disabled>
                Select range
              </option>
              <option value="Under $15k">Under $15k</option>
              <option value="$15k – $40k">$15k – $40k</option>
              <option value="$40k – $100k">$40k – $100k</option>
              <option value="$100k+">$100k+</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
            <p
              id="budget-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <span>Select a budget range.</span>
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="timeline" className="block text-label">
              Timeline
            </label>
            <select
              id="timeline"
              name="timeline"
              required
              defaultValue=""
              data-error="timeline-error"
              className="insiton-field w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="" disabled>
                Select start
              </option>
              <option value="Immediately">Immediately</option>
              <option value="Next 2–4 weeks">Next 2–4 weeks</option>
              <option value="Next quarter">Next quarter</option>
            </select>
            <p
              id="timeline-error"
              className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
            >
              <span>Select a timeline.</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="details" className="block text-label">
            About your project
          </label>
          <textarea
            id="details"
            name="details"
            rows={4}
            required
            minLength={10}
            placeholder="Tell us about your product, current team, and what you want to ship..."
            data-error="details-error"
            className="insiton-field w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
          />
          <p
            id="details-error"
            className="insiton-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400 pt-0.5"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Please share at least a short sentence about your project.</span>
          </p>
        </div>

        {state.status === "error" && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{state.message}</span>
          </div>
        )}

        <ActionButton
          type="submit"
          variant="primary"
          size="lg"
          disabled={isPending}
          className="w-full"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending…</span>
            </>
          ) : (
            <span>Send message</span>
          )}
        </ActionButton>
      </form>
    </div>
  );
}
