import Link from "next/link";
import { BRAND, DISCLAIMER, NAV_LINKS } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-white font-bold text-sm select-none">
                P
              </span>
              <span className="font-semibold text-white text-base leading-tight">
                {BRAND.shortName}
                <span className="text-white/60 font-normal text-xs block leading-none">
                  Health &amp; Concierge
                </span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Bridging Americans to vetted, affordable healthcare in Colombia — coordinated end to end.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navigate</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-white/70 hover:text-white transition-colors">
                  Book a Consult
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services#dental" className="text-sm text-white/70 hover:text-white transition-colors">Dental</Link></li>
              <li><span className="text-sm text-white/40">Wellness <span className="text-white/30 text-xs">(soon)</span></span></li>
              <li><span className="text-sm text-white/40">Medical <span className="text-white/30 text-xs">(soon)</span></span></li>
              <li><span className="text-sm text-white/40">Stays &amp; Transport <span className="text-white/30 text-xs">(soon)</span></span></li>
              <li><span className="text-sm text-white/40">Curated Products <span className="text-white/30 text-xs">(soon)</span></span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${BRAND.email}`} className="text-sm text-white/70 hover:text-white transition-colors flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href={`tel:${BRAND.phone.replace(/\D/g, "")}`} className="text-sm text-white/70 hover:text-white transition-colors flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {BRAND.phone}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-accent text-white hover:bg-accent/90 transition-colors"
              >
                Book free consult
              </Link>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-white/40 leading-relaxed max-w-4xl">
            {DISCLAIMER}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
