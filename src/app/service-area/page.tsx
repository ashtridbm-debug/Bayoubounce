import type { Metadata } from "next";
import Link from "next/link";
import { serviceAreas } from "@/data/serviceAreas";

export const metadata: Metadata = {
  title: "Service Area — Where We Deliver",
  description:
    "Bayou Bounce delivers bounce houses, water slides, and party rentals throughout Lafayette Parish and nearby cities in the Acadiana region of south Louisiana.",
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaPage() {
  const lafayette = serviceAreas.filter(
    (a) => a.parishGroup === "Lafayette Parish"
  );
  const nearby = serviceAreas.filter(
    (a) => a.parishGroup === "Nearby Cities"
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-blue py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            Service area
          </p>
          <h1 className="mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold text-white tracking-tight leading-[1.05]">
            Where we deliver
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            Based in St. Martinville, Louisiana, Bayou Bounce brings brand-new
            inflatables to families and events throughout Lafayette Parish and
            the wider Acadiana region.
          </p>
        </div>
      </section>

      {/* Two columns of cities */}
      <section className="bg-brand-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-2xl bg-white p-6 lg:p-8 ring-1 ring-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-brand-ink tracking-tight">
                Lafayette Parish
              </h2>
              <ul className="mt-5 grid gap-2">
                {lafayette.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/service-area/${a.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-brand-blue-soft transition-colors"
                    >
                      <span className="text-base font-semibold text-brand-ink group-hover:text-brand-blue">
                        {a.name}
                      </span>
                      <span
                        aria-hidden
                        className="text-brand-red font-bold group-hover:translate-x-0.5 transition-transform"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white p-6 lg:p-8 ring-1 ring-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-brand-ink tracking-tight">
                Nearby cities
              </h2>
              <ul className="mt-5 grid gap-2">
                {nearby.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/service-area/${a.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-brand-blue-soft transition-colors"
                    >
                      <span className="text-base font-semibold text-brand-ink group-hover:text-brand-blue">
                        {a.name}
                      </span>
                      <span
                        aria-hidden
                        className="text-brand-red font-bold group-hover:translate-x-0.5 transition-transform"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 text-center text-sm sm:text-base text-brand-muted">
            Don&apos;t see your area?{" "}
            <a
              href="tel:3373945613"
              className="font-semibold text-brand-blue hover:text-brand-blue-dark underline"
            >
              Give us a call
            </a>{" "}
            — we&apos;ll let you know right away.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-ink text-white p-8 sm:p-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Ready to book?
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
              Lock in your date today
            </h2>
            <p className="mt-3 text-white/80 max-w-xl mx-auto">
              Tell us your event date and location — we&apos;ll confirm
              availability and delivery.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact?via=book"
                className="inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-6 py-3 text-base font-semibold text-white transition-colors"
              >
                Book Now
              </Link>
              <a
                href="tel:3373945613"
                className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 px-6 py-3 text-base font-semibold text-white transition-colors"
              >
                Call 337-394-5613
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
