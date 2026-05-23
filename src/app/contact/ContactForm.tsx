"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(data: FormData) {
    const errs: Record<string, string> = {};
    if (!data.get("name")) errs.name = "Name is required.";
    const email = data.get("email") as string;
    if (!email) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address.";
    }
    if (!data.get("interest")) errs.interest = "Please select an area of interest.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="bg-white rounded-2xl border border-accent/30 shadow-sm p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-5">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-primary mb-3">We&apos;ll be in touch soon!</h2>
        <p className="text-muted leading-relaxed mb-6">
          Thank you for reaching out. We&apos;ll review your note and get back to you within 24 hours — usually much faster. Check your inbox (and your spam folder just in case).
        </p>
        <Button href="/" variant="outline">
          Back to home
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-border shadow-sm p-8 space-y-5"
    >
      <h2 className="text-xl font-bold text-primary mb-1">Tell us about yourself</h2>
      <p className="text-sm text-muted">
        We&apos;ll read your note carefully and reach out within 24 hours.
      </p>

      {/* Name */}
      <Field label="Full name" id="name" error={errors.name} required>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Jane Smith"
          className={fieldClass(!!errors.name)}
        />
      </Field>

      {/* Email */}
      <Field label="Email address" id="email" error={errors.email} required>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className={fieldClass(!!errors.email)}
        />
      </Field>

      {/* Phone */}
      <Field label="Phone number" id="phone" hint="Optional — for a faster response">
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+1 (555) 000-0000"
          className={fieldClass(false)}
        />
      </Field>

      {/* Interest */}
      <Field label="What are you interested in?" id="interest" error={errors.interest} required>
        <select id="interest" name="interest" className={fieldClass(!!errors.interest)}>
          <option value="">Select an area...</option>
          <option value="dental">Dental care</option>
          <option value="wellness">Wellness</option>
          <option value="medical">Medical procedures</option>
          <option value="stays">Stays &amp; Transport</option>
          <option value="products">Curated Products</option>
          <option value="unsure">Not sure yet — just exploring</option>
        </select>
      </Field>

      {/* US quote */}
      <Field label="Do you have a US quote?" id="us-quote" hint="Optional — helps us give you a faster savings estimate">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm">$</span>
          <input
            id="us-quote"
            name="usQuote"
            type="number"
            min="0"
            placeholder="e.g. 32000"
            className={`${fieldClass(false)} pl-8`}
          />
        </div>
      </Field>

      {/* Message */}
      <Field label="Anything else we should know?" id="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your situation — procedure, timeline, any concerns..."
          className={fieldClass(false)}
        />
      </Field>

      {state === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          Something went wrong. Please try again or email us directly.
        </p>
      )}

      <Button
        type="submit"
        fullWidth
        size="lg"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? "Sending..." : "Send my free consult request"}
      </Button>

      <p className="text-xs text-muted text-center">
        Free &amp; no obligation. We&apos;ll never share your information without your permission.
      </p>
    </form>
  );
}

function fieldClass(hasError: boolean) {
  return [
    "w-full border rounded-xl px-4 py-3 text-sm text-slate bg-white focus:outline-none focus:ring-2 focus:ring-accent transition-shadow",
    hasError ? "border-red-400 focus:ring-red-400" : "border-border",
  ].join(" ");
}

function Field({
  label,
  id,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate mb-1">
        {label}
        {required && <span className="text-coral ml-1" aria-hidden>*</span>}
      </label>
      {hint && <p className="text-xs text-muted mb-1.5">{hint}</p>}
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
