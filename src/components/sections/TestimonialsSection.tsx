import { SectionLabel } from "@/components/ui/SectionLabel";

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel variant="gold">Client stories</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
            Real people, real savings.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            We're just getting started. Our first client stories are coming soon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Placeholder testimonial cards */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-bg-soft rounded-2xl p-8 border border-border"
              aria-label="Testimonial placeholder"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-gold" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote placeholder */}
              <div className="space-y-2 mb-6">
                <div className="h-4 bg-border rounded-full w-full" />
                <div className="h-4 bg-border rounded-full w-5/6" />
                <div className="h-4 bg-border rounded-full w-4/5" />
                <div className="h-4 bg-border rounded-full w-3/4" />
              </div>

              {/* Photo + name placeholder */}
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="w-10 h-10 rounded-full bg-border flex-shrink-0" />
                <div className="space-y-1.5">
                  <div className="h-3 bg-border rounded-full w-24" />
                  <div className="h-2.5 bg-border/60 rounded-full w-32" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted mt-8 italic">
          Placeholder — first client testimonials will appear here.
          Are you an early client?{" "}
          <a href="mailto:hello@puente.health" className="text-accent underline underline-offset-2">
            We&apos;d love to feature your story.
          </a>
        </p>
      </div>
    </section>
  );
}
