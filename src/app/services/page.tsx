import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CameraIcon,
  FlagIcon,
  SparklesIcon,
  TargetIcon,
  WavesIcon,
} from "@/components/Icons";
import type { ComponentType } from "react";

export const metadata: Metadata = {
  title: "Rentals — Wet/Dry Slides, Combos, Obstacle Course",
  description:
    "Browse Bayou Bounce rentals: wet/dry slides, bounce house combos, obstacle courses, and interactive games. Serving St. Martinville, LA and Acadiana.",
  alternates: { canonical: "/services" },
};

type WetDrySlide = {
  file: string;
  name: string;
  height: string;
  features: string[];
  price: string;
};

type Combo = {
  file: string;
  name: string;
  spec: string;
  features: string[];
  price: string;
};

type Obstacle = {
  file: string;
  name: string;
  spec: string;
  features: string[];
  price: string;
};

type InteractiveGame = {
  file: string;
  name: string;
};

const obstacles: Obstacle[] = [
  {
    file: "IMG_8074-2121601415-e1728922513511.webp",
    name: "Obstacle Course",
    spec: "82 ft total length, 19 ft slide",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$525/day",
  },
];

const interactiveGames: InteractiveGame[] = [
  { file: "g.webp", name: "Interactive Game" },
];

const combos: Combo[] = [
  {
    file: "IMG_2804.webp",
    name: "Safari Combo",
    spec: "22 × 18 ft",
    features: ["Huge play area", "Dry only"],
    price: "$285/day",
  },
  {
    file: "IMG_7898-3207606732-e1728922614768.webp",
    name: "Castle Combo",
    spec: "13 × 13 bounce + 6 ft slide",
    features: ["Wet/Dry", "Setup area 30 × 30 ft", "No well water on slide"],
    price: "$275/day",
  },
  {
    file: "123_1-3.jpeg",
    name: "Jaguar Combo",
    spec: "13 × 13 bounce + 6 ft slide",
    features: ["Wet/Dry", "Setup area 30 × 30 ft", "No well water on slide"],
    price: "$275/day",
  },
  {
    file: "123_1-4.webp",
    name: "Purple Rain",
    spec: "13 × 13 bounce + 6 ft slide",
    features: ["Wet/Dry", "Setup area 30 × 30 ft", "No well water on slide"],
    price: "$275/day",
  },
];

const wetDrySlides: WetDrySlide[] = [
  {
    file: "IMG_8068-1859677421-e1728922600835.webp",
    name: "Bumble Bee",
    height: "18 ft",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$300/day",
  },
  {
    file: "IMG_8069-434068603-e1728922578484.webp",
    name: "Wild Thing",
    height: "19 ft",
    features: ["Extra-wide slide lane", "Wet/Dry", "No well water on slide"],
    price: "$325/day",
  },
  {
    file: "IMG_8075-158474513-e1728922488479.webp",
    name: "Red Crush",
    height: "19 ft",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$310/day",
  },
  {
    file: "IMG_8078-2009292204-e1728922341379.webp",
    name: "Sky Scraper",
    height: "25 ft",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$410/day",
  },
  {
    file: "IMG_8077-3883679805-e1728922445903.webp",
    name: "Rocky Mountain 2",
    height: "22 ft",
    features: ["Double lane", "Wet/Dry", "No well water on slide"],
    price: "$375/day",
  },
  {
    file: "IMG_8071-236971272-e1728922662825.webp",
    name: "Rocky Mountain",
    height: "21 ft",
    features: ["Double lane", "Wet/Dry", "No well water on slide"],
    price: "$365/day",
  },
  {
    file: "IMG_8070-2031670686-e1728922556514.webp",
    name: "Tropical Paradise",
    height: "18 ft",
    features: ["Double lane", "Wet/Dry", "No well water on slide"],
    price: "$340/day",
  },
  {
    file: "IMG_8073-3759244324-e1728922526601.jpg",
    name: "Tropical Oasis",
    height: "22 ft",
    features: ["Extra-wide slide lane", "Wet/Dry", "No well water on slide"],
    price: "$370/day",
  },
  {
    file: "IMG_8072-2534847666-e1728922542865.webp",
    name: "Purple Avalanche",
    height: "21 ft",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$350/day",
  },
  {
    file: "IMG_8079-12873018-e1728922321445.webp",
    name: "Purple Splash",
    height: "22 ft",
    features: ["Double lane", "Wet/Dry", "No well water on slide"],
    price: "$400/day",
  },
  {
    file: "IMG_8076-2424008875-e1728922471610.webp",
    name: "Lava Falls",
    height: "22 ft",
    features: ["Wet/Dry", "No well water on slide"],
    price: "$360/day",
  },
];

type Category = {
  id: string;
  title: string;
  description: string;
  Icon: ComponentType<{ className?: string }>;
  count: number;
};

const categories: Category[] = [
  {
    id: "wet-dry-slides",
    title: "Wet/Dry Slides",
    description:
      "Tall slides that work rain or shine. Run them wet with a hose for hot days, or dry for cooler weather.",
    Icon: WavesIcon,
    count: wetDrySlides.length,
  },
  {
    id: "combos",
    title: "Combos",
    description:
      "Bounce, slide, and climb — all in one unit. The most fun per square foot.",
    Icon: SparklesIcon,
    count: combos.length,
  },
  {
    id: "obstacle-course",
    title: "Obstacle Course",
    description:
      "Race your friends through tunnels, walls, and slides.",
    Icon: FlagIcon,
    count: obstacles.length,
  },
  {
    id: "interactive-games",
    title: "Interactive Games",
    description:
      "Sports, joust, and party games for every age.",
    Icon: TargetIcon,
    count: interactiveGames.length,
  },
];

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-10 text-center">
      <div className="mx-auto h-12 w-12 rounded-xl bg-brand-blue-soft text-brand-blue flex items-center justify-center p-3 mb-3">
        <CameraIcon />
      </div>
      <p className="text-base font-semibold text-brand-ink">
        {title} photos coming soon
      </p>
      <p className="mt-1 text-sm text-brand-muted">
        Drop the images in the matching folder and they&apos;ll appear here.
      </p>
      <Link
        href="/contact"
        className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors"
      >
        Ask about {title}
      </Link>
    </div>
  );
}

function CategoryHeader({
  id,
  eyebrow,
  title,
  description,
  count,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  count: number;
}) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4" id={id}>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-brand-ink tracking-tight">
          {title}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-brand-muted leading-relaxed">
          {description}
        </p>
      </div>
      {count > 0 && (
        <span className="inline-flex items-center gap-1.5 self-start sm:self-end rounded-full bg-brand-blue-soft text-brand-blue px-3 py-1 text-sm font-semibold">
          <span aria-hidden className="h-4 w-4 inline-flex">
            <CameraIcon />
          </span>
          {count} options
        </span>
      )}
    </header>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-blue py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            What we rent
          </p>
          <h1 className="mt-2 text-[clamp(2rem,5vw,3.5rem)] font-bold text-white tracking-tight leading-[1.05]">
            Browse our rentals
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl">
            Four categories of party-stopping fun. Click any photo for more
            info, or call us to lock in your date.
          </p>

          {/* Category nav */}
          <nav className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.Icon;
              return (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white px-4 py-2 text-sm font-semibold transition-colors"
              >
                <span aria-hidden className="h-4 w-4 inline-flex">
                  <Icon />
                </span>
                {cat.title}
              </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Wet/Dry Slides */}
      <section className="bg-brand-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryHeader
            id={categories[0].id}
            eyebrow="Category 01"
            title={categories[0].title}
            description={categories[0].description}
            count={categories[0].count}
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {wetDrySlides.map((slide) => (
              <div
                key={slide.file}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-brand-blue-soft">
                  <Image
                    src={`/WetDry slides/${slide.file}`}
                    alt={`${slide.name} wet/dry slide`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-brand-ink">
                    {slide.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    Height {slide.height}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-brand-muted flex-1">
                    {slide.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-base font-bold text-brand-red">
                    {slide.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combos */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryHeader
            id={categories[1].id}
            eyebrow="Category 02"
            title={categories[1].title}
            description={categories[1].description}
            count={categories[1].count}
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {combos.map((combo) => (
              <div
                key={combo.file}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-brand-blue-soft">
                  <Image
                    src={`/Combos/${combo.file}`}
                    alt={`${combo.name} bounce house combo`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-brand-ink">
                      {combo.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {combo.spec}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-brand-muted flex-1">
                    {combo.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-base font-bold text-brand-red">
                    {combo.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obstacle Course */}
      <section className="bg-brand-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryHeader
            id={categories[2].id}
            eyebrow="Category 03"
            title={categories[2].title}
            description={categories[2].description}
            count={categories[2].count}
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {obstacles.map((item) => (
              <div
                key={item.file}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-brand-blue-soft">
                  <Image
                    src={`/Obstacle course/${item.file}`}
                    alt={`${item.name} rental`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-brand-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {item.spec}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-brand-muted flex-1">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-base font-bold text-brand-red">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Games */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryHeader
            id={categories[3].id}
            eyebrow="Category 04"
            title={categories[3].title}
            description={categories[3].description}
            count={categories[3].count}
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {interactiveGames.map((item) => (
              <div
                key={item.file}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-brand-blue-soft">
                  <Image
                    src={`/Interactive games/${item.file}`}
                    alt="Interactive game rental"
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-brand-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    Variety pack
                  </p>
                  <p className="mt-3 text-sm text-brand-muted flex-1">
                    Sports, joust, and party games for every age. Pricing and
                    setup details vary by game.
                  </p>
                  <a
                    href="tel:3373945613"
                    className="mt-4 pt-3 border-t border-slate-100 text-base font-bold text-brand-red hover:text-brand-red-dark transition-colors"
                  >
                    Call for pricing
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-surface py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-ink text-white p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              See something you like?
            </h2>
            <p className="mt-2 text-white/80 max-w-xl mx-auto">
              Call us with your date and the unit number — we&apos;ll confirm
              availability and pricing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-6 py-3 text-base font-semibold text-white transition-colors"
              >
                Request a Quote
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
