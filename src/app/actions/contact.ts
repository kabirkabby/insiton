"use server";

import { z } from "zod";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  workEmail: z.string().trim().email("Enter a valid email address."),
  details: z
    .string()
    .trim()
    .min(10, "Please share a short note about your project."),
});

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const parsed = ContactSchema.safeParse({
    fullName: formData.get("fullName"),
    workEmail: formData.get("workEmail"),
    details: formData.get("details"),
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return {
      status: "error",
      message: firstIssue || "Please review the highlighted fields and try again.",
    };
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@insiton.com";

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Insiton Inquiries <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: parsed.data.workEmail,
          subject: `New project inquiry from ${parsed.data.fullName}`,
          text: [
            `Name: ${parsed.data.fullName}`,
            `Email: ${parsed.data.workEmail}`,
            "",
            parsed.data.details,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return {
          status: "error",
          message: "Could not deliver your message right now. Please email hello@insiton.com directly.",
        };
      }
    } catch {
      return {
        status: "error",
        message: "Network error while sending. Please email hello@insiton.com directly.",
      };
    }
  } else {
    console.info("[Insiton Contact Inquiry - Dev Mode]", parsed.data);
  }

  return {
    status: "success",
    message:
      "Thanks for reaching out. A founding partner will reply within one business day.",
  };
}
