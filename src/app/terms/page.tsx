import type { Metadata } from "next";
import { BRAND, DISCLAIMER } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing your use of the Puente Health & Concierge website and services.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <h1 className="text-3xl font-bold text-primary mb-3">Terms of Service</h1>
      <p className="text-muted text-sm mb-10">Last updated: {new Date().getFullYear()}</p>

      <div className="space-y-8 text-muted leading-relaxed text-sm">
        <section>
          <h2 className="text-lg font-bold text-primary mb-3">1. Nature of services</h2>
          <p className="bg-gold-light border border-gold/30 rounded-xl px-5 py-4 text-slate">
            {DISCLAIMER}
          </p>
          <p className="mt-4">
            {BRAND.name} provides care-coordination and concierge services only. We help you identify, vet, and engage with independent, licensed healthcare providers in Colombia. We do not practice medicine or dentistry, employ clinicians, or guarantee clinical outcomes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">2. Payment</h2>
          <p>
            Puente&apos;s fees cover coordination and concierge services only. All clinical and dental fees are paid by you directly to the independent provider you engage. Puente does not hold, process, or intermediate medical payments.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">3. Provider relationships</h2>
          <p>
            Providers recommended by Puente are independent licensed professionals. Your engagement with a provider is a direct relationship between you and that provider. Puente is not a party to that clinical relationship and assumes no liability for clinical outcomes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">4. Illustrative pricing</h2>
          <p>
            All price ranges shown on this website are illustrative market estimates and do not constitute quotes or guarantees. Actual costs vary by case, provider, and timing. Obtain a formal quote from your provider before committing to treatment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">5. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, Puente&apos;s liability for any claim arising from use of our services is limited to the fees paid to Puente for the specific engagement giving rise to the claim.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">6. Governing law</h2>
          <p>
            These terms are governed by the laws of the United States. Any disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-primary mb-3">7. Contact</h2>
          <p>
            Questions? Contact us at{" "}
            <a href={`mailto:${BRAND.email}`} className="text-accent underline">{BRAND.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
