import Image from "next/image";

type MarqueeItem = { src: string; alt: string };

const images: MarqueeItem[] = [
  // Wet/Dry Slides (11) — names match Services page
  { src: "/WetDry slides/IMG_8068-1859677421-e1728922600835.webp", alt: "Bumble Bee 18 ft wet/dry slide rental" },
  { src: "/WetDry slides/IMG_8069-434068603-e1728922578484.webp", alt: "Wild Thing 19 ft wet/dry slide with extra-wide lane" },
  { src: "/WetDry slides/IMG_8070-2031670686-e1728922556514.webp", alt: "Tropical Paradise 18 ft double lane wet/dry slide" },
  { src: "/WetDry slides/IMG_8071-236971272-e1728922662825.webp", alt: "Rocky Mountain 21 ft double lane wet/dry slide" },
  { src: "/WetDry slides/IMG_8072-2534847666-e1728922542865.webp", alt: "Purple Avalanche 21 ft wet/dry slide" },
  { src: "/WetDry slides/IMG_8073-3759244324-e1728922526601.jpg", alt: "Tropical Oasis 22 ft extra-wide wet/dry slide" },
  { src: "/WetDry slides/IMG_8075-158474513-e1728922488479.webp", alt: "Red Crush 19 ft wet/dry slide" },
  { src: "/WetDry slides/IMG_8076-2424008875-e1728922471610.webp", alt: "Lava Falls 22 ft wet/dry slide" },
  { src: "/WetDry slides/IMG_8077-3883679805-e1728922445903.webp", alt: "Rocky Mountain 2 22 ft double lane wet/dry slide" },
  { src: "/WetDry slides/IMG_8078-2009292204-e1728922341379.webp", alt: "Sky Scraper 25 ft wet/dry slide" },
  { src: "/WetDry slides/IMG_8079-12873018-e1728922321445.webp", alt: "Purple Splash 22 ft double lane wet/dry slide" },
  // Combos (8)
  { src: "/Combos/IMG_2804.webp", alt: "Safari Combo bounce house with huge play area" },
  { src: "/Combos/IMG_2801.webp", alt: "Safari Combo bounce house rental interior view" },
  { src: "/Combos/123_1-2.webp", alt: "Safari Combo bounce house side view" },
  { src: "/Combos/IMG_7898-3207606732-e1728922614768.webp", alt: "Castle Combo bounce house with slide" },
  { src: "/Combos/123_1-3.jpeg", alt: "Jaguar Combo bounce house with slide" },
  { src: "/Combos/123_1.webp", alt: "Jaguar Combo bounce house alternate view" },
  { src: "/Combos/123_1-4.webp", alt: "Purple Rain bounce house combo with slide" },
  { src: "/Combos/123_1-1.webp", alt: "Purple Rain bounce house combo alternate view" },
  // Obstacle course (2)
  { src: "/Obstacle course/IMG_8074-2121601415-e1728922513511.webp", alt: "82 ft obstacle course rental with 19 ft slide" },
  { src: "/Obstacle course/IMG_20251125_060446.webp", alt: "Obstacle course rental setup for party" },
  // Interactive games (1)
  { src: "/Interactive games/g.webp", alt: "Interactive party game rental for events" },
];

export function ServicesMarquee() {
  // Duplicate so the loop is seamless
  const doubled = [...images, ...images];

  return (
    <section
      className="py-8 md:py-10 bg-brand-surface overflow-hidden border-y-2 border-brand-blue"
      aria-label="Browse all rentals"
    >
      <div className="relative">
        <div className="marquee-track-left flex w-max gap-4 will-change-transform">
          {doubled.map((item, i) => (
            <div
              key={`${item.src}-${i}`}
              className="shrink-0 w-44 sm:w-56 lg:w-64 aspect-[4/3] overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={400}
                height={300}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Edge fades */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-brand-surface to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-brand-surface to-transparent"
        />
      </div>
    </section>
  );
}
