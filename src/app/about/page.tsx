import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ConsultCTA } from "@/components/ui/ConsultCTA";
import { BRAND } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Puente was built to make cross-border healthcare trustworthy. Learn about our mission, vetting standards, and the bilingual team behind every trip.",
};

const VETTING_STEPS = [
  {
    step: "01",
    title: "License verification",
    description:
      "We verify each provider's professional license with Colombia's Secretaría de Salud and relevant professional boards.",
  },
  {
    step: "02",
    title: "Malpractice history check",
    description:
      "We review professional history for complaints, sanctions, or disciplinary actions before any recommendation.",
  },
  {
    step: "03",
    title: "Portfolio review",
    description:
      "We collect before/after portfolios specific to the procedures we refer — not general marketing materials.",
  },
  {
    step: "04",
    title: "Facility inspection",
    description:
      "We evaluate infection-control standards, sterilization protocols, and equipment — especially for surgical procedures.",
  },
  {
    step: "05",
    title: "International patient references",
    description:
      "We collect and verify references from prior North American and European patients before adding a provider to our network.",
  },
  {
    step: "06",
    title: "Ongoing monitoring",
    description:
      "Any complaint from a Puente client triggers an immediate review. Providers are removed if standards slip.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>About Puente</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            Built to make the scary decision safe.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Puente exists because getting quality, affordable care in Colombia
            is genuinely possible — but navigating it alone, from 2,000 miles
            away, without speaking the language, is hard. We remove all of that.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel>Our mission</SectionLabel>
              <h2 className="text-3xl font-bold text-primary mt-4 mb-5">
                Bridging Americans to care that&apos;s both excellent and accessible.
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Colombia has world-class dentists, specialists, and wellness
                  practitioners who trained internationally and work to
                  international standards. Their fees — because of cost-of-living
                  differences, not quality differences — are a fraction of US prices.
                </p>
                <p>
                  The problem has never been the quality of care. It&apos;s been the
                  uncertainty of navigating it: Is this clinic real? Who do I call
                  if something goes wrong? What if I can&apos;t communicate?
                </p>
                <p>
                  {BRAND.name} answers all of those questions before they come up,
                  with one accountable bilingual human who has your back from the
                  first conversation through recovery.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-4">
              {[
                {
                  title: "Trust is the product",
                  body: "Anyone can make a referral. We do the hard work of vetting providers and standing behind every recommendation. If a client has a problem, we have a problem.",
                },
                {
                  title: "One accountable human",
                  body: "No chatbots, no ticket queues, no anonymous customer service. One bilingual coordinator knows your name, your case, and is reachable throughout your experience.",
                },
                {
                  title: "You pay the clinic directly",
                  body: "This is non-negotiable. You contract with and pay your provider directly. Puente never handles medical funds — period. This keeps our incentives aligned with yours.",
                },
                {
                  title: "Transparency first",
                  body: "We tell you the real all-in cost before you commit to anything. No hidden fees, no surprise upgrades, no misleading headline prices.",
                },
              ].map((v) => (
                <div key={v.title} className="bg-bg-soft rounded-xl p-5 border border-border">
                  <h3 className="font-bold text-primary mb-2">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vetting standard */}
      <section className="py-20 lg:py-28 bg-bg-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionLabel>Provider vetting</SectionLabel>
            <h2 className="text-3xl font-bold text-primary mt-4 mb-3">
              Our vetting standard
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              We only recommend providers we&apos;d send our own family to. Here&apos;s
              exactly what that means.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VETTING_STEPS.map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-border shadow-sm">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 text-accent text-sm font-bold mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bilingual / bicultural advantage */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-bg-soft rounded-2xl p-8 border border-border">
                <h3 className="font-bold text-primary text-lg mb-4">What bilingual coordination actually means</h3>
                <ul className="space-y-3">
                  {[
                    "Your coordinator reads and explains every document in English before you sign anything",
                    "All clinical communication with your provider runs through us — no miscommunication risk",
                    "If you have a concern mid-treatment, you can articulate it clearly and get a clear answer",
                    "Post-trip follow-up and aftercare coordination happen in your language",
                    "You are never alone in a clinical setting without someone who speaks your language",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                      <svg
                        className="w-4 h-4 text-accent flex-shrink-0 mt-0.5"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionLabel variant="coral">Bilingual & bicultural</SectionLabel>
              <h2 className="text-3xl font-bold text-primary mt-4 mb-5">
                We live in both worlds.
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  The Puente team is bilingual and bicultural — native to both the
                  US and Colombia. We don&apos;t just translate language; we translate
                  the healthcare system, the cultural context, and the unwritten
                  rules of navigating care in a different country.
                </p>
                <p>
                  That means fewer misunderstandings, faster problem-solving, and
                  a guide who already knows the answers before you have to ask.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <ConsultCTA
          heading="Have a question? We&apos;d love to talk."
          subtext="The free consult is low-stakes. Ask us anything — no commitment required."
        />
      </div>
    </>
  );
}
