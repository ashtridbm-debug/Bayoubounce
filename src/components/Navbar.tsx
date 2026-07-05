"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
  { href: "/service-area", label: "Service area" },
  { href: "/faq", label: "FAQ" },
];

function NavbarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const cameFromBookNow = searchParams.get("via") === "book";
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/contact" && pathname === "/contact" && cameFromBookNow) {
      return false;
    }
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-blue border-b border-brand-blue-dark/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-display font-bold text-lg sm:text-xl text-white min-w-0"
            onClick={() => setOpen(false)}
          >
            <span className="inline-flex h-10 sm:h-12 shrink-0 items-center justify-center">
              <Image
                src="/finallogo.png"
                alt="Bayou Bounce logo"
                width={300}
                height={195}
                className="h-full w-auto object-contain [filter:brightness(0)_invert(1)]"
                priority
              />
            </span>
            <span className="hidden sm:inline truncate">Bayou Bounce</span>
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact?via=book"
              prefetch
              className="ml-1 sm:ml-2 inline-flex items-center rounded-full bg-brand-red hover:bg-brand-red-dark px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-base font-semibold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {open ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.href)
                    ? "text-white bg-white/15"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={null}>
      <NavbarInner />
    </Suspense>
  );
}
