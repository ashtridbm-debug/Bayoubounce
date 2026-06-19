"use client";

import { useMemo, useState } from "react";

type Faq = { q: string; a: string };

type Props = {
  bounceHouseFaqs: Faq[];
  waterSlideFaqs: Faq[];
};

function FaqItem({
  faq,
  isOpen,
  onToggle,
  id,
}: {
  faq: Faq;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        id={`${id}-trigger`}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue rounded"
      >
        <span
          className={`text-base lg:text-lg font-semibold transition-colors ${
            isOpen
              ? "text-brand-blue"
              : "text-brand-ink group-hover:text-brand-blue"
          }`}
        >
          {faq.q}
        </span>
        <span
          className={`shrink-0 h-7 w-7 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
            isOpen
              ? "bg-brand-blue text-white rotate-45"
              : "bg-brand-blue-soft text-brand-blue"
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className={`grid transition-all duration-300 ease-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 pb-4"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-sm lg:text-base text-brand-muted leading-relaxed pr-10">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

function FaqIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-w-md mx-auto"
      role="img"
      aria-label="Frequently asked questions illustration"
    >
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eaf0f9" />
          <stop offset="100%" stopColor="#f0f8ff" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="170" fill="url(#bgGrad)" />

      {/* Floating Q marks */}
      <text
        x="80"
        y="110"
        fontSize="42"
        fontWeight="700"
        fill="#244e8a"
        opacity="0.35"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>
      <text
        x="310"
        y="140"
        fontSize="32"
        fontWeight="700"
        fill="#dc2626"
        opacity="0.5"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>
      <text
        x="320"
        y="290"
        fontSize="48"
        fontWeight="700"
        fill="#244e8a"
        opacity="0.45"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>
      <text
        x="65"
        y="320"
        fontSize="34"
        fontWeight="700"
        fill="#dc2626"
        opacity="0.4"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>

      {/* Speech bubble */}
      <g>
        <rect
          x="120"
          y="140"
          width="160"
          height="110"
          rx="20"
          fill="#244e8a"
        />
        <polygon points="180,250 200,290 220,250" fill="#244e8a" />
        <text
          x="200"
          y="215"
          fontSize="78"
          fontWeight="800"
          fill="white"
          textAnchor="middle"
          fontFamily="system-ui, sans-serif"
        >
          ?
        </text>
      </g>

      {/* Decorative dots */}
      <circle cx="100" cy="200" r="5" fill="#dc2626" opacity="0.6" />
      <circle cx="310" cy="220" r="6" fill="#244e8a" opacity="0.6" />
      <circle cx="280" cy="80" r="4" fill="#dc2626" opacity="0.5" />
      <circle cx="120" cy="290" r="5" fill="#244e8a" opacity="0.5" />
    </svg>
  );
}

export default function FaqClient({ bounceHouseFaqs, waterSlideFaqs }: Props) {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filterFaqs = (faqs: Faq[]) =>
    !normalizedQuery
      ? faqs
      : faqs.filter(
          (f) =>
            f.q.toLowerCase().includes(normalizedQuery) ||
            f.a.toLowerCase().includes(normalizedQuery)
        );

  const filteredBounce = useMemo(
    () => filterFaqs(bounceHouseFaqs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [normalizedQuery, bounceHouseFaqs]
  );
  const filteredSlide = useMemo(
    () => filterFaqs(waterSlideFaqs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [normalizedQuery, waterSlideFaqs]
  );

  const totalResults = filteredBounce.length + filteredSlide.length;
  const isEmpty = normalizedQuery !== "" && totalResults === 0;

  return (
    <>
      {/* Header */}
      <section className="bg-brand-surface py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                Help center
              </p>
              <h1 className="mt-2 text-[clamp(1.75rem,4vw,2.75rem)] font-bold text-brand-ink leading-[1.1] tracking-tight">
                Frequently asked{" "}
                <span className="text-brand-blue">questions</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-lg leading-relaxed">
                Everything you need to know before booking your Bayou Bounce
                rental — power, weather, sizes, and more.
              </p>

              {/* Search */}
              <div className="mt-5 relative max-w-md">
                <label htmlFor="faq-search" className="sr-only">
                  Search FAQs
                </label>
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search question here"
                  className="w-full rounded-full border border-slate-300 bg-white pl-5 pr-12 py-3 text-base shadow-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
                />
                <span
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-brand-blue text-white flex items-center justify-center"
                  aria-hidden
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.5" y2="16.5" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="hidden lg:block max-w-xs ml-auto">
              <FaqIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="bg-white py-8 md:py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {isEmpty && (
            <div className="text-center py-16">
              <p className="text-lg text-brand-ink font-semibold">
                No questions match &quot;{query}&quot;.
              </p>
              <p className="mt-2 text-brand-muted">
                Try a shorter search or{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-brand-blue underline font-semibold"
                >
                  clear the search
                </button>
                .
              </p>
            </div>
          )}

          {filteredBounce.length > 0 && (
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-brand-ink tracking-tight">
                Bounce Houses
              </h2>
              <div className="mt-4 rounded-2xl bg-brand-surface ring-1 ring-slate-200 px-5 sm:px-6">
                {filteredBounce.map((faq, i) => {
                  const id = `bh-${i}`;
                  return (
                    <FaqItem
                      key={id}
                      id={id}
                      faq={faq}
                      isOpen={openId === id}
                      onToggle={() =>
                        setOpenId(openId === id ? null : id)
                      }
                    />
                  );
                })}
              </div>
            </div>
          )}

          {filteredSlide.length > 0 && (
            <div className={filteredBounce.length > 0 ? "mt-12" : ""}>
              <h2 className="text-2xl lg:text-3xl font-bold text-brand-ink tracking-tight">
                Water Slides
              </h2>
              <div className="mt-4 rounded-2xl bg-brand-surface ring-1 ring-slate-200 px-5 sm:px-6">
                {filteredSlide.map((faq, i) => {
                  const id = `ws-${i}`;
                  return (
                    <FaqItem
                      key={id}
                      id={id}
                      faq={faq}
                      isOpen={openId === id}
                      onToggle={() =>
                        setOpenId(openId === id ? null : id)
                      }
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Still have questions */}
          <div className="mt-14 rounded-3xl bg-brand-blue text-white p-8 sm:p-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Still have a question?
            </h3>
            <p className="mt-2 text-white/85">
              Give us a call and we&apos;ll answer it directly.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="tel:3373945613"
                className="inline-flex items-center justify-center rounded-full bg-brand-red hover:bg-brand-red-dark px-6 py-3 text-base font-semibold text-white transition-colors"
              >
                Call 337-394-5613
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 px-6 py-3 text-base font-semibold text-white transition-colors"
              >
                Send a message
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
