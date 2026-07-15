import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import {
  CloudRainIcon,
  DropletsIcon,
  MailIcon,
  PhoneIcon,
  PlugIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/Icons";
import { ObfuscatedEmail } from "@/components/ObfuscatedEmail";
import { ServicesMarquee } from "@/components/ServicesMarquee";

const services = [
  {
    title: "Bounce Houses",
    description: "Classic inflatables built for endless jumping fun.",
    image: "/Featured bounce/IMG_8069-434068603-e1728922578484.webp",
    href: "/services#combos",
  },
  {
    title: "Wet/Dry Slides",
    description: "Tall slides that work rain or shine, water or no water.",
    image: "/WetDry slides/IMG_8068-1859677421-e1728922600835.webp",
    href: "/services#wet-dry-slides",
  },
  {
    title: "Combos",
    description: "Bounce, slide, and climb — all in one unit.",
    image: "/Combos/IMG_2804.webp",
    href: "/services#combos",
  },
  {
    title: "Obstacle Course",
    description: "Race your friends through tunnels, walls, and slides.",
    image: "/Obstacle course/IMG_8074-2121601415-e1728922513511.webp",
    href: "/services#obstacle-course",
  },
  {
    title: "Interactive Games",
    description: "Sports, joust, and party games for every age.",
    image: "/Interactive games/g.webp",
    href: "/services#interactive-games",
  },
];

const trustPoints = [
  {
    title: "Plug-and-bounce setup",
    body: "Every unit runs on a standard 110V outlet at 14 amps. We bring 50 feet of extension cord with each rental.",
    Icon: ZapIcon,
  },
  {
    title: "Rain or shine",
    body: "Bounce houses and water slides work fine in light rain. Pause only for thunder and lightning.",
    Icon: CloudRainIcon,
  },
  {
    title: "Adults welcome",
    body: "Our bounce houses and water slides aren't just for kids. Adults can play too — within unit capacity.",
    Icon: UsersIcon,
  },
  {
    title: "Generators on request",
    body: "Hosting somewhere without an outlet? Generators are available for rent — perfect for parks and remote venues.",
    Icon: PlugIcon,
  },
  {
    title: "Water hose included",
    body: "We drop a hose right at the side of your slide. You just need a faucet and an additional hose within reach.",
    Icon: DropletsIcon,
  },
  {
    title: "Brand-new and clean",
    body: "Every unit is brand-new, sanitized weekly, and stored in a climate-controlled facility between rentals.",
    Icon: SparklesIcon,
  },
];

const sectionWrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark px-6 py-3 text-base font-semibold text-white transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-blue text-brand-blue hover:bg-brand-blue/5 px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-surface">
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <div className="aurora-bg" />
        </div>
        <div className={`relative ${sectionWrap} py-2 md:py-3 w-full`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 items-stretch mb-1 lg:mb-2 gap-3">
            <div className="hidden sm:flex items-center justify-end">
              <a
                href="tel:3373945613"
                className="inline-flex items-center gap-2 text-sm lg:text-base font-semibold leading-none text-brand-ink hover:text-brand-blue transition-colors"
                aria-label="Call Bayou Bounce at 337-394-5613"
              >
                <span aria-hidden className="h-5 w-5 flex items-center justify-center shrink-0">
                  <PhoneIcon />
                </span>
                <span className="leading-none">337-394-5613</span>
              </a>
            </div>

            <div className="flex items-center justify-center">
              <Image
                src="/finallogo.png"
                alt="Bayou Bounce — For all your inflatable needs"
                width={800}
                height={520}
                priority
                className="w-auto h-20 sm:h-24 lg:h-28"
              />
            </div>

            <div className="hidden sm:flex items-center justify-start">
              <ObfuscatedEmail
                className="inline-flex items-center gap-2 text-sm lg:text-base font-semibold leading-none text-brand-ink hover:text-brand-blue transition-colors"
                ariaLabelPrefix="Email Bayou Bounce at"
                showAddress
                placeholder="rentals[at]bayoubounce.com"
                icon={
                  <span aria-hidden className="h-5 w-5 flex items-center justify-center shrink-0">
                    <MailIcon />
                  </span>
                }
              />
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
            <div className="text-center lg:text-left">
              <p className={eyebrow}>Serving Acadiana since 1997</p>
              <h1 className="mt-2 text-[clamp(2.25rem,5.5vw,4rem)] font-bold text-brand-ink leading-[1.05] tracking-tight">
                Bounce House &amp; Water Slide Rentals in{" "}
                <span className="text-brand-blue">St. Martinville, LA</span>
              </h1>
              <p className="mt-4 text-xl sm:text-2xl font-semibold text-brand-ink">
                Bigger smiles. Bigger bounces.
              </p>
              <p className="mt-3 text-base sm:text-lg text-brand-muted max-w-xl leading-relaxed mx-auto lg:mx-0">
                Family-owned party rental company in St. Martinville,
                Louisiana, serving all of Acadiana. Brand-new bounce houses,
                wet/dry slides, combos, obstacle courses, and interactive
                games — sanitized weekly and delivered on time.
              </p>
              <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-3">
                <Link href="/contact" className={btnPrimary}>
                  Book Your Event
                </Link>
                <Link href="/services" className={btnSecondary}>
                  Browse Rentals
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
              <Image
                src="/hero2.png"
                alt="Bayou Bounce party rental"
                width={900}
                height={700}
                priority
                className="w-full h-auto"
              />
              <div className="absolute top-1/3 -translate-y-1/2 right-3 sm:-right-4 lg:-right-8 left-3 sm:left-auto bg-white rounded-xl shadow-lg ring-1 ring-slate-200 px-5 py-4 sm:max-w-[240px]">
                <div className="flex items-center gap-0.5 text-brand-red" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} aria-hidden className="h-4 w-4 inline-flex">
                      <StarIcon />
                    </span>
                  ))}
                </div>
                <p className="text-xs text-brand-muted mt-1 leading-snug">
                  Trusted by Acadiana families for 25+ years
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cancellation policy */}
      <section className="bg-brand-red text-white py-8 md:py-10">
        <div className={`${sectionWrap} grid sm:grid-cols-[auto_1fr] gap-5 items-center`}>
          <div className="shrink-0 mx-auto sm:mx-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
              Please note
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">
              Cancellation policy
            </h2>
          </div>
          <div className="text-sm sm:text-base text-white/90 leading-relaxed text-center sm:text-left">
            <p>
              Bayou Bounce rentals run rain or shine — light rain is fine,
              but we pause for thunder and lightning. If severe weather is
              forecast for your event, give us a call and we&apos;ll work
              with you to reschedule. To change or cancel a booking, contact
              us at{" "}
              <a
                href="tel:3373945613"
                className="font-bold underline hover:text-white/80"
              >
                337-394-5613
              </a>{" "}
              as early as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Auto-scrolling photo marquee */}
      <ServicesMarquee />

      {/* Services preview */}
      <section className="tech-grid min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-16">
        <div className={`relative ${sectionWrap} w-full`}>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
              What we rent
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,4.5vw,3rem)] font-bold text-white tracking-tight">
              Inflatables for every party
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/85">
              From birthdays to block parties, we&apos;ve got the unit that
              turns up the fun. Tap any card to see options.
            </p>
          </div>

          <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative rounded-3xl bg-white p-2.5 shadow-md ring-1 ring-white hover:shadow-[0_30px_70px_-5px_rgba(255,72,72,0.8)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-blue-soft ring-2 ring-white">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 lg:p-6 flex flex-col flex-1 text-center">
                  <h3 className="text-xl lg:text-2xl font-bold text-brand-ink group-hover:text-brand-blue transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm lg:text-base text-brand-muted leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center justify-center gap-2 text-sm lg:text-base font-bold text-brand-red group-hover:gap-3 transition-all">
                    See options
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-brand-surface min-h-[calc(100vh-4rem)] flex items-center py-8 md:py-10">
        <div className={`${sectionWrap} w-full`}>
          <div className="text-center max-w-2xl mx-auto">
            <p className={eyebrow}>Why Bayou Bounce</p>
            <h2 className="mt-2 text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold text-brand-ink tracking-tight">
              Easy to book. Easier to host.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              The most-asked questions, answered before you ask. See our{" "}
              <a href="/faq" className="underline hover:text-brand-blue">
                full FAQ
              </a>{" "}
              for more.
            </p>
          </div>

          <div className="mt-6 lg:mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustPoints.map((p) => {
              const Icon = p.Icon;
              return (
              <div
                key={p.title}
                className="rounded-2xl bg-white p-4 lg:p-5 ring-1 ring-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-9 w-9 rounded-lg bg-brand-blue-soft text-brand-blue flex items-center justify-center p-2">
                  <Icon />
                </div>
                <h3 className="mt-3 text-base lg:text-lg font-bold text-brand-ink leading-tight">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs lg:text-sm text-brand-muted leading-snug">
                  {p.body}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inline CTA #2 */}
      <section className="bg-brand-blue py-10 md:py-12">
        <div className={`${sectionWrap} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 text-center sm:text-left`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Have a question?
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white tracking-tight">
              Talk to a real person
            </h3>
            <p className="mt-1 text-sm text-white/80">
              Not sure which unit fits your space? We&apos;ll walk you through it.
            </p>
          </div>
          <div className="flex flex-wrap justify-center sm:justify-end gap-3 shrink-0">
            <a
              href="tel:3373945613"
              className="inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Call 337-394-5613
            </a>
            <Link
              href="/contact?via=book"
              className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Send a message
            </Link>
          </div>
        </div>
      </section>

      {/* Service area & how it works (SEO content) */}
      <section className="tech-grid-light py-16 md:py-24">
        <div className={`relative ${sectionWrap}`}>
          <div className="max-w-3xl mx-auto text-center">
            <p className={eyebrow}>Service area</p>
            <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-bold text-brand-ink tracking-tight">
              Serving St. Martinville and the Acadiana region
            </h2>
            <p className="mt-5 text-base sm:text-lg text-brand-muted leading-relaxed">
              Based in St. Martinville, Louisiana, Bayou Bounce has been
              delivering bounce houses, water slides, and party rentals
              throughout St. Martin Parish and the surrounding Acadiana area
              for over 25 years. Whether you&apos;re planning a birthday
              party, family reunion, church festival, school event, or
              corporate picnic, we have the inflatable to make it
              unforgettable.
            </p>
          </div>

          <div className="mt-14 grid lg:grid-cols-3 gap-8">
            <article>
              <h3 className="text-xl font-bold text-brand-ink">
                How booking works
              </h3>
              <p className="mt-3 text-brand-muted leading-relaxed">
                Call or email us with your event date, location, and the
                rental you&apos;re interested in. We&apos;ll confirm
                availability, lock in pricing, and schedule delivery. Most
                weekends fill quickly, so the earlier you book the better.
                We accept calls at{" "}
                <a
                  href="tel:3373945613"
                  className="text-brand-blue font-semibold hover:underline"
                >
                  337-394-5613
                </a>{" "}
                and emails at{" "}
                <ObfuscatedEmail className="text-brand-blue font-semibold hover:underline" />
                .
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-brand-ink">
                Delivery and setup
              </h3>
              <p className="mt-3 text-brand-muted leading-relaxed">
                We bring the unit to your location, set it up, and pick it
                up after your event. Every rental comes with 50 feet of
                extension cord per unit and a hose drop for water slides.
                We need access to a standard 110-volt outlet at 14 amps, or
                you can rent one of our generators if your venue is
                off-grid.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-brand-ink">
                Power and weather
              </h3>
              <p className="mt-3 text-brand-muted leading-relaxed">
                Our inflatables run on standard household power. Light rain
                is fine — pause only for thunder and lightning. Every unit
                is brand-new and sanitized weekly, then stored in our
                climate-controlled facility between rentals, so you always
                receive clean equipment in great condition.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-ink text-white p-8 sm:p-12 md:p-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Book your date
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight">
              Ready to book the bounce?
            </h2>
            <p className="mt-3 text-white/80 max-w-xl mx-auto leading-relaxed">
              Tell us your date and we&apos;ll lock in your rental. Most
              weekends fill up fast — earlier is better.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className={btnPrimary}>
                Request a Quote
              </Link>
              <a
                href="tel:3373945613"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-6 py-3 text-base font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Call 337-394-5613
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
