import { TIERS } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function TiersSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel>Service tiers</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
            Choose how much support you want
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Every tier includes vetted providers and full bilingual coordination.
            Upgrade for more hands-on support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={[
                "relative rounded-2xl p-8 flex flex-col transition-shadow duration-200",
                tier.popular
                  ? "bg-primary text-white shadow-2xl shadow-primary/20 scale-[1.02] border-2 border-accent"
                  : "bg-white text-slate border border-border shadow-sm hover:shadow-md",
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
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className={tier.popular ? "text-white/85" : "text-slate"}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {tier.note && (
                <p className={`text-xs mb-4 italic ${tier.popular ? "text-white/50" : "text-muted/60"}`}>
                  {tier.note}
                </p>
              )}

              <Button
                href="/contact"
                variant={tier.popular ? "gold" : "outline"}
                fullWidth
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted mt-8 max-w-lg mx-auto">
          Medical and dental fees are paid by you directly to the clinic.
          Puente&apos;s fee covers coordination and concierge only.
        </p>
      </div>
    </section>
  );
}
