"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PhoneIcon } from "./Icons";

export function MobileBookBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      // Show once user has scrolled past most of the hero (hero is ~100vh minus navbar)
      const threshold = window.innerHeight - 200;
      setVisible(window.scrollY > threshold);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-4px_20px_-8px_rgba(0,0,0,0.15)] pb-[env(safe-area-inset-bottom)] transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-full pointer-events-none"
      }`}
      role="region"
      aria-label="Quick contact"
      aria-hidden={!visible}
    >
      <div className="mx-auto max-w-7xl px-3 py-2.5 flex items-center gap-2">
        <Link
          href="/contact?via=book"
          prefetch
          className="flex-1 inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
        >
          Book Now
        </Link>
        <a
          href="tel:3373945613"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-blue text-brand-blue hover:bg-brand-blue/5 px-4 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          aria-label="Call Bayou Bounce at 337-394-5613"
        >
          <span aria-hidden className="h-4 w-4 inline-flex">
            <PhoneIcon />
          </span>
          Call
        </a>
      </div>
    </div>
  );
}
