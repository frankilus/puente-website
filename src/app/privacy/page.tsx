import type { Metadata } from "next";
import { BRAND } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Puente Health & Concierge collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <h1 className="text-3xl font-bold text-primary mb-3">Privacy Policy</h1>
      <p className="text-muted text-sm mb-10">Last updated: {new Date().getFullYear()}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-muted leading-relaxed text-sm">
        <section>
          <h2 className="text-lg font-bold text-primary mb-3">1. Who we are</h2>
          <p>
            {BRAND.legalName} (&quot;Puente,&quot; &quot;we,&quot; &quot;us&quot;) is an independent care-coordination and concierge service.
            This Privacy Policy explains how we collect, use, and protect information you provide when using our website or services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">2. Information we collect</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Contact information:</strong> name, email address, phone number.</li>
            <li><strong>Service information:</strong> the procedure you&apos;re interested in, any US price quotes you share, your trip preferences.</li>
            <li><strong>Communications:</strong> messages you send us through the contact form or by email.</li>
            <li><strong>Usage data:</strong> standard web analytics (page views, referrer, device type) through privacy-respecting tools. No cross-site tracking.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">3. How we use your information</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>To respond to consultation requests and provide our services.</li>
            <li>To coordinate with vetted providers on your behalf, with your explicit consent.</li>
            <li>To send you relevant updates about your trip or our services (you can opt out at any time).</li>
            <li>To improve our website and services.</li>
          </ul>
          <p className="mt-3">We do not sell your personal information to third parties. Ever.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">4. Information sharing</h2>
          <p>
            We share your information only with the vetted provider(s) you choose to engage with, and only with your explicit
            consent before any introduction is made. We may share data with service providers who help us operate (e.g., email
            delivery, CRM) under strict confidentiality agreements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">5. Data retention</h2>
          <p>
            We retain your information for as long as necessary to provide services and comply with legal obligations.
            You may request deletion of your data at any time by contacting us.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">6. Your rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. To exercise these rights,
            contact us at <a href={`mailto:${BRAND.email}`} className="text-accent underline">{BRAND.email}</a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">7. Contact</h2>
          <p>
            Questions about this policy? Email us at{" "}
            <a href={`mailto:${BRAND.email}`} className="text-accent underline">{BRAND.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
