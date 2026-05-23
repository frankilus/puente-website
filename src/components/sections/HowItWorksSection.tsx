import { HOW_IT_WORKS } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
            Four steps from curious to cared for
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            We designed every step to remove the unknowns that make cross-border
            care feel risky.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line on desktop */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-border"
          />

          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="relative text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-bg-soft border-2 border-accent/20 mb-5 relative z-10">
                <span className="text-2xl font-bold text-accent">{i + 1}</span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/how-it-works" variant="outline" size="lg">
            Full walkthrough →
          </Button>
        </div>
      </div>
    </section>
  );
}
