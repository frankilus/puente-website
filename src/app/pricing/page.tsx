import type { Metadata } from "next";
import { TIERS, DISCLAIMER } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { ConsultCTA } from "@/components/ui/ConsultCTA";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, all-in pricing for Puente's three service tiers. Connect, Concierge, and White-Glove — framed against the savings, not the cost.",
};

const COMPARISON_ROWS = [
  { feature: "Vetted provider match", connect: true, concierge: true, wg: true },
  { feature: "Credential verification", connect: true, concierge: true, wg: true },
  { feature: "Appointment booking", connect: true, concierge: true, wg: true },
  { feature: "Pre-trip video with provider", connect: true, concierge: true, wg: true },
  { feature: "Trip-prep guide", connect: true, concierge: true, wg: true },
  { feature: "Bilingual email support", connect: true, concierge: true, wg: true },
  { feature: "Airport pickup & drop-off", connect: false, concierge: true, wg: true },
  { feature: "Vetted accommodation coordination", connect: false, concierge: true, wg: true },
  { feature: "Private local transport", connect: false, concierge: true, wg: true },
  { feature: "On-ground bilingual coordinator", connect: false, concierge: true, wg: true },
  { feature: "Full day-by-day itinerary", connect: false, concierge: true, wg: true },
  { feature: "WhatsApp support throughout trip", connect: false, concierge: true, wg: true },
  { feature: "Coordinator at every appointment", connect: false, concierge: false, wg: true },
  { feature: "Recovery-optimized lodging", connect: false, concierge: false, wg: true },
  { feature: "Companion handling", connect: false, concierge: false, wg: true },
  { feature: "US aftercare coordination", connect: false, concierge: false, wg: true },
  { feature: "24/7 priority support", connect: false, concierge: false, wg: true },
];

const Check = () => (
  <svg className="w-5 h-5 text-accent mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const Dash = () => (
  <span className="block w-4 h-0.5 bg-border mx-auto rounded-full" />
);

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            Transparent pricing. Extraordinary value.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Puente&apos;s fee covers coordination and concierge only. Medical and
            dental fees go directly to your clinic. No markup on clinical care — ever.
          </p>
        </div>
      </section>

      {/* Savings illustration */}
      <section className="py-14 bg-gold-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
              Illustrative example — Smile makeover (≈20 veneers)
            </p>
            <h2 className="text-2xl font-bold text-primary">
              The numbers that make this an obvious decision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <p className="text-xs text-muted uppercase tracking-wide mb-2">US price</p>
              <p className="text-3xl font-bold text-slate/50 line-through decoration-coral">~$40,000</p>
              <p className="text-xs text-muted mt-1">National average for 20 porcelain veneers</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-accent/30 shadow-md">
              <p className="text-xs text-muted uppercase tracking-wide mb-2">All-in through Puente</p>
              <p className="text-3xl font-bold text-accent">~$11–12K</p>
              <p className="text-xs text-muted mt-1">Colombia clinical fee + Concierge tier + flights + stay</p>
            </div>
            <div className="bg-primary rounded-2xl p-6 text-white shadow-lg">
              <p className="text-xs text-white/60 uppercase tracking-wide mb-2">You keep</p>
              <p className="text-3xl font-bold text-gold">~$28,000</p>
              <p className="text-xs text-white/50 mt-1">Savings even after the full trip</p>
            </div>
          </div>

          <p className="text-center text-xs text-muted mt-5 italic">
            Illustrative estimate. Actual savings vary by case, provider, and tier chosen.
          </p>
        </div>
      </section>

      {/* Tier cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Tiers</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-3">
              Choose how much support you want
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {TIERS.map((tier) => (
              <div
                key={tier.id}
                className={[
                  "relative rounded-2xl p-8 flex flex-col",
                  tier.popular
                    ? "bg-primary text-white shadow-2xl shadow-primary/20 scale-[1.02] border-2 border-accent"
                    : "bg-white text-slate border border-border shadow-sm",
                ].join(" ")}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center px-4 py-1 rounded-full text-xs font-bold bg-gold text-primary shadow-sm uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-sm font-semibold uppercase tracking-wider mb-1 ${tier.popular ? "text-accent" : "text-muted"}`}>
                    {tier.name}
                  </p>
                  <p className={`text-3xl font-bold mb-1 ${tier.popular ? "text-white" : "text-primary"}`}>
                    {tier.priceRange}
                  </p>
                  <p className={`text-sm ${tier.popular ? "text-white/70" : "text-muted"}`}>
                    {tier.headline}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${tier.popular ? "text-accent" : "text-accent"}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className={tier.popular ? "text-white/85" : "text-slate"}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button href="/contact" variant={tier.popular ? "gold" : "outline"} fullWidth>
                  {tier.cta}
                </Button>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted max-w-lg mx-auto">
            Medical and dental fees are paid by you directly to the clinic.
            Puente&apos;s fee covers coordination and concierge only.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 lg:py-20 bg-bg-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary text-center mb-10">
            Full feature comparison
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-4 font-semibold text-primary">Feature</th>
                  <th className="text-center px-4 py-4 font-semibold text-primary w-28">Connect</th>
                  <th className="text-center px-4 py-4 font-semibold text-accent w-32 bg-accent/5">
                    Concierge
                    <span className="block text-xs font-normal text-muted">Most Popular</span>
                  </th>
                  <th className="text-center px-4 py-4 font-semibold text-primary w-32">White-Glove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-bg-soft/40 transition-colors">
                    <td className="px-6 py-3 text-slate">{row.feature}</td>
                    <td className="px-4 py-3 text-center">{row.connect ? <Check /> : <Dash />}</td>
                    <td className="px-4 py-3 text-center bg-accent/5">{row.concierge ? <Check /> : <Dash />}</td>
                    <td className="px-4 py-3 text-center">{row.wg ? <Check /> : <Dash />}</td>
                  </tr>
                ))}
                <tr className="bg-bg-soft font-semibold">
                  <td className="px-6 py-4 text-primary">Price range</td>
                  <td className="px-4 py-4 text-center text-slate">$300–$500</td>
                  <td className="px-4 py-4 text-center text-accent bg-accent/5">$1,200–$2,000</td>
                  <td className="px-4 py-4 text-center text-slate">$3,000–$5,000+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-xs text-muted leading-relaxed border border-border rounded-xl p-4 bg-bg-soft">
          {DISCLAIMER}
        </p>
      </div>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <ConsultCTA
          heading="Get your exact, all-in quote."
          subtext="The free consult is where we show you a real provider, a real plan, and exactly what you'd pay — all three numbers."
        />
      </div>
    </>
  );
}
