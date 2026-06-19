import Image from "next/image";

const images: string[] = [
  // Wet/Dry Slides (11)
  "/WetDry slides/IMG_8068-1859677421-e1728922600835.webp",
  "/WetDry slides/IMG_8069-434068603-e1728922578484.webp",
  "/WetDry slides/IMG_8070-2031670686-e1728922556514.webp",
  "/WetDry slides/IMG_8071-236971272-e1728922662825.webp",
  "/WetDry slides/IMG_8072-2534847666-e1728922542865.webp",
  "/WetDry slides/IMG_8073-3759244324-e1728922526601.jpg",
  "/WetDry slides/IMG_8075-158474513-e1728922488479.webp",
  "/WetDry slides/IMG_8076-2424008875-e1728922471610.webp",
  "/WetDry slides/IMG_8077-3883679805-e1728922445903.webp",
  "/WetDry slides/IMG_8078-2009292204-e1728922341379.webp",
  "/WetDry slides/IMG_8079-12873018-e1728922321445.webp",
  // Combos (8)
  "/Combos/IMG_2804.webp",
  "/Combos/IMG_2801.webp",
  "/Combos/123_1-2.webp",
  "/Combos/IMG_7898-3207606732-e1728922614768.webp",
  "/Combos/123_1-3.jpeg",
  "/Combos/123_1.webp",
  "/Combos/123_1-4.webp",
  "/Combos/123_1-1.webp",
  // Obstacle course (2)
  "/Obstacle course/IMG_8074-2121601415-e1728922513511.webp",
  "/Obstacle course/IMG_20251125_060446.webp",
  // Interactive games (1)
  "/Interactive games/g.webp",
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
          {doubled.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="shrink-0 w-44 sm:w-56 lg:w-64 aspect-[4/3] overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm"
            >
              <Image
                src={src}
                alt=""
                width={400}
                height={300}
                className="h-full w-full object-cover"
                aria-hidden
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
