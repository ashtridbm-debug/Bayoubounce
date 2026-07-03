import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceArea, serviceAreas } from "@/data/serviceAreas";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) return {};
  return {
    title: `Bounce House Rentals in ${area.name}, LA`,
    description: `Bayou Bounce delivers bounce houses, water slides, combos, obstacle courses, and interactive games to ${area.name}, ${area.parish}, Louisiana.`,
    alternates: { canonical: `/service-area/${area.slug}` },
  };
}

const rentals = [
  {
    href: "/services#wet-dry-slides",
    label: "Wet/Dry Slides",
    body: "11 slides ranging from 18 ft to 25 ft, wet or dry.",
  },
  {
    href: "/services#combos",
    label: "Bounce House Combos",
    body: "4 combos with bounce area + slide in one unit.",
  },
  {
    href: "/services#obstacle-course",
    label: "Obstacle Course",
    body: "82 ft total length with a 19 ft slide.",
  },
  {
    href: "/services#interactive-games",
    label: "Interactive Games",
    body: "Variety pack of sports and party games.",
  },
];

export default async function CityServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) notFound();

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    area.mapQuery
  )}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-blue py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/service-area"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
          >
            <span aria-hidden>←</span>
            Back to service area
          </Link>
        </div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            {area.parishGroup}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3.25rem)] font-bold text-white tracking-tight leading-[1.05]">
            Bounce House Rentals in{" "}
            <span className="text-white">{area.name}, LA</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            {area.intro}
          </p>
        </div>
      </section>

      {/* Map + rentals */}
      <section className="bg-brand-surface py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Google Map */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                Where we deliver
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-ink tracking-tight">
                {area.name}, {area.parish}
              </h2>
              <div className="mt-4 rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-sm bg-white">
                <iframe
                  src={mapSrc}
                  title={`Map of ${area.name}, Louisiana`}
                  className="w-full aspect-video border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-4 text-sm text-brand-muted">
                Delivered from our St. Martinville, LA facility. Call{" "}
                <a
                  href="tel:3373945613"
                  className="text-brand-blue font-semibold hover:underline"
                >
                  337-394-5613
                </a>{" "}
                to confirm your date.
              </p>
            </div>

            {/* Rentals available */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                What we bring
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-ink tracking-tight">
                Rentals available in {area.name}
              </h2>
              <div className="mt-6 grid gap-3">
                {rentals.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-sm hover:shadow-md hover:ring-brand-blue/40 transition-all"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-bold text-brand-ink group-hover:text-brand-blue transition-colors">
                        {r.label}
                      </h3>
                      <span
                        aria-hidden
                        className="text-brand-red font-bold text-lg group-hover:translate-x-0.5 transition-transform"
                      >
                        →
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-brand-muted">{r.body}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose Bayou Bounce in [city] */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold text-brand-ink tracking-tight leading-[1.1]">
            Why Choose Bayou Bounce in {area.name}?
          </h2>
          <ul className="mt-8 space-y-6">
            <li className="flex gap-4">
              <span
                aria-hidden
                className="shrink-0 text-brand-blue text-2xl font-bold leading-none mt-1"
              >
                »
              </span>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                <strong className="text-brand-ink font-bold">
                  Locally Owned Since 1997
                </strong>{" "}
                — Bayou Bounce is a family-owned business based right in St.
                Martinville. We&apos;ve been delivering party rentals to{" "}
                {area.name} and the Acadiana region for over 25 years, so we
                know how to make your event go smoothly.
              </p>
            </li>
            <li className="flex gap-4">
              <span
                aria-hidden
                className="shrink-0 text-brand-blue text-2xl font-bold leading-none mt-1"
              >
                »
              </span>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                <strong className="text-brand-ink font-bold">
                  Brand-New Equipment Only
                </strong>{" "}
                — Every unit we bring to {area.name} is brand-new. We never
                rent worn-out inflatables, so you get equipment that looks
                great and performs safely for your guests.
              </p>
            </li>
            <li className="flex gap-4">
              <span
                aria-hidden
                className="shrink-0 text-brand-blue text-2xl font-bold leading-none mt-1"
              >
                »
              </span>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                <strong className="text-brand-ink font-bold">
                  Sanitized Weekly, Climate-Controlled Storage
                </strong>{" "}
                — Every inflatable is cleaned weekly and stored in our
                climate-controlled facility between rentals, so your{" "}
                {area.name} rental arrives fresh and ready for your party.
              </p>
            </li>
            <li className="flex gap-4">
              <span
                aria-hidden
                className="shrink-0 text-brand-blue text-2xl font-bold leading-none mt-1"
              >
                »
              </span>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                <strong className="text-brand-ink font-bold">
                  Full-Service Delivery and Setup
                </strong>{" "}
                — Our team delivers to your {area.name} location, sets
                everything up, and picks it up after your event. We bring 50
                feet of extension cord per unit and a hose drop for water
                slides — all you need is a standard 110-volt outlet and a
                nearby faucet.
              </p>
            </li>
          </ul>

          <div className="mt-10">
            <Link
              href="/contact?via=book"
              className="inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
