import { Button } from "./Button";

interface ConsultCTAProps {
  heading?: string;
  subtext?: string;
  className?: string;
}

export function ConsultCTA({
  heading = "Ready to see what you'd save?",
  subtext = "Free, no-obligation consult. We'll show you the clinic, the plan, and exactly what you'll save.",
  className = "",
}: ConsultCTAProps) {
  return (
    <section
      className={`bg-primary text-white rounded-3xl px-8 py-14 text-center ${className}`}
    >
      <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-3">
        Free Consultation
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 max-w-xl mx-auto leading-tight">
        {heading}
      </h2>
      <p className="text-white/70 text-lg mb-8 max-w-md mx-auto leading-relaxed">
        {subtext}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button href="/contact" variant="gold" size="lg">
          Book your free consult
        </Button>
        <Button href="/how-it-works" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 hover:text-white">
          See how it works
        </Button>
      </div>
    </section>
  );
}
