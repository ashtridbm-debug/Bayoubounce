import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services#wet-dry-slides", label: "Wet/Dry Slides" },
  { href: "/services#combos", label: "Combos" },
  { href: "/services#obstacle-course", label: "Obstacle Course" },
  { href: "/services#interactive-games", label: "Interactive Games" },
];

const facebookUrl =
  "https://www.facebook.com/inflatablerentalcompanysince1997StMartinvilleLA";

export function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-display font-bold text-xl text-white"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <Image
                  src="/Bounce-logo-2024-RED.webp"
                  alt="Bayou Bounce logo"
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </span>
              <span>Bayou Bounce</span>
            </Link>
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Inflatable party rentals serving Acadiana for over 25 years.
              Brand-new equipment, sanitized weekly, delivered on time.
            </p>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bayou Bounce on Facebook"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/85 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">
              Rentals
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/85 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <p className="text-xs uppercase tracking-wider text-white/60">
                  Phone
                </p>
                <a
                  href="tel:3373945613"
                  className="font-semibold text-white hover:text-white/80 transition-colors"
                >
                  337-394-5613
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-wider text-white/60">
                  Cell
                </p>
                <a
                  href="tel:3372771012"
                  className="font-semibold text-white hover:text-white/80 transition-colors"
                >
                  337-277-1012
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-wider text-white/60">
                  Email
                </p>
                <a
                  href="mailto:rentals@bayoubounce.com"
                  className="font-semibold text-white visited:text-white hover:text-white/80 transition-colors break-words"
                >
                  rentals@bayoubounce.com
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-wider text-white/60">
                  Service area
                </p>
                <p className="font-semibold text-white">
                  St. Martinville, LA &amp; Acadiana
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} Bayou Bounce. All rights reserved.
          </p>
          <p>Family-owned. Brand-new equipment. Sanitized weekly.</p>
        </div>
      </div>
    </footer>
  );
}
