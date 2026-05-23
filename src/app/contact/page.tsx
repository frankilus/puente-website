import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "./ContactForm";
import { BRAND } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Free Consult",
  description:
    "Book your free, no-obligation consultation with Puente. Tell us what you need and we'll show you the clinic, the plan, and exactly what you'd save.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>Free Consultation</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            Let&apos;s show you what you&apos;d save.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Free, no-obligation. We&apos;ll walk you through real provider options,
            a realistic plan, and your exact all-in number. No pressure, no sales
            pitch — just clarity.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-bg-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
                <h3 className="font-bold text-primary mb-4">What happens next</h3>
                <ol className="space-y-4">
                  {[
                    "We read your note and reach out within 24 hours (usually much faster).",
                    "We schedule a 30-minute video call at your convenience.",
                    "On the call, we walk through real options, realistic savings, and answer every question.",
                    "If you want to proceed, we start vetting and matching. If not, no problem.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-2xl border border-border shadow-sm p-6 space-y-4">
                <h3 className="font-bold text-primary">Prefer to reach us directly?</h3>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors"
                >
                  <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {BRAND.email}
                </a>
                <a
                  href={`tel:${BRAND.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors"
                >
                  <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {BRAND.phone}
                </a>
              </div>

              <div className="bg-gold-light rounded-2xl border border-gold/30 p-6">
                <p className="text-sm font-semibold text-primary mb-1">
                  Free &amp; no obligation
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  There is no cost to the consult and no commitment to proceed.
                  We want you to have all the information you need to make the
                  right decision — for yourself.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
