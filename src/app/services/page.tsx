import type { Metadata } from "next";
import { DENTAL_PROCEDURES, DISCLAIMER, BRAND } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { ConsultCTA } from "@/components/ui/ConsultCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Dental implants, veneers, All-on-4 restorations, and more — fully coordinated in Colombia. Plus wellness, medical, and stays coming soon.",
};

const COMING_SOON = [
  {
    name: "Wellness",
    description:
      "Curated retreats, IV therapy, aesthetic treatments, and more with vetted practitioners in Colombia's leading wellness destinations.",
    items: ["Wellness retreats", "IV therapy", "Aesthetic treatments", "Functional medicine consults"],
  },
  {
    name: "Medical",
    description:
      "Access to board-certified Colombian specialists at a fraction of US costs, for consultations and elective procedures.",
    items: ["Specialist consultations", "Orthopedic procedures", "Ophthalmology", "Elective procedures"],
  },
  {
    name: "Stays & Transport",
    description:
      "Vetted recovery-suitable accommodations and private transport in Medellín, Bogotá, and Cartagena.",
    items: ["Recovery apartments", "Boutique hotels", "Airport transfers", "Private transport"],
  },
  {
    name: "Curated Products",
    description:
      "High-quality Colombian goods — health, wellness, artisan, and more — that are hard to find or overpriced in the US.",
    items: ["Health supplements", "Artisan goods", "Specialty foods", "Beauty products"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>Services</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            Starting with dental. Expanding to everything.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Dental care has the deepest, most provable savings — which is why we
            started here. But Puente&apos;s mission is broader: bridging Americans to
            everything Colombia can offer.
          </p>
        </div>
      </section>

      {/* Dental — fully built */}
      <section id="dental" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <SectionLabel>Available now</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
              Dental care
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Colombia&apos;s top dental clinics train to international standards
              and serve patients from across North America and Europe. The
              quality is real — and the savings are extraordinary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {DENTAL_PROCEDURES.map((proc) => (
              <div
                key={proc.name}
                className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <h3 className="font-bold text-primary text-base mb-2">{proc.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">{proc.description}</p>

                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-muted">US price</span>
                    <span className="text-sm font-semibold text-slate/70 line-through decoration-coral">
                      {proc.usRange}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-muted">Colombia price</span>
                    <span className="text-sm font-bold text-accent">{proc.coRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gold-light rounded-2xl border border-gold/30 p-6 mb-8 max-w-2xl">
            <p className="text-sm font-semibold text-primary mb-1">Important</p>
            <p className="text-sm text-slate leading-relaxed">
              All dental treatment is performed by independent, licensed clinics.
              You pay the clinic directly. Puente coordinates your experience and
              charges only its own concierge fee.
            </p>
          </div>

          <Button href="/contact" size="lg">
            Book a dental consult — free
          </Button>
        </div>
      </section>

      {/* Coming soon categories */}
      <section className="py-20 lg:py-28 bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionLabel variant="coral">Expanding soon</SectionLabel>
            <h2 className="text-3xl font-bold text-primary mt-4 mb-3">
              More categories on the way
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Register your interest below and be first to know when each
              category launches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {COMING_SOON.map((cat) => (
              <div
                key={cat.name}
                className="bg-white rounded-2xl p-6 border border-border shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-primary text-lg">{cat.name}</h3>
                  <span className="text-xs font-medium text-muted bg-border/60 px-2 py-0.5 rounded-full flex-shrink-0 ml-3">
                    Coming soon
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {cat.description}
                </p>
                <ul className="grid grid-cols-2 gap-1.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-xs text-muted">
                      <div className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interest capture */}
          <div className="bg-primary rounded-2xl p-8 text-white text-center max-w-xl mx-auto">
            <h3 className="font-bold text-xl mb-2">Interested in a specific category?</h3>
            <p className="text-white/70 text-sm mb-5">
              Tell us what you&apos;re looking for and we&apos;ll reach out as soon as it&apos;s available — or sooner if we can help by request.
            </p>
            <Button href={`mailto:${BRAND.email}?subject=Interest in upcoming Puente services`} variant="gold">
              Send us a note
            </Button>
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
          heading="Not sure which procedure is right for you?"
          subtext="Book a free consult and we'll walk you through your options and what you'd realistically save."
        />
      </div>
    </>
  );
}
