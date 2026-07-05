import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ObfuscatedEmail } from "@/components/ObfuscatedEmail";

export const metadata: Metadata = {
  title: "Contact — Book Your Rental",
  description:
    "Call 337-394-5613 to book a bounce house, water slide, or party rental in St. Martinville and Acadiana.",
  alternates: { canonical: "/contact" },
};

type ContactMethod = {
  label: string;
  value: string;
  href: string;
  description: string;
  icon: React.ReactNode;
};

const PhoneIcon = (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const SmartphoneIcon = (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const MailIcon = (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const FacebookIcon = (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
  >
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const methods: ContactMethod[] = [
  {
    label: "Phone",
    value: "337-394-5613",
    href: "tel:3373945613",
    description: "Best for quick questions and booking confirmations.",
    icon: PhoneIcon,
  },
  {
    label: "Cell",
    value: "337-277-1012",
    href: "tel:3372771012",
    description: "Reach us directly — text or call for after-hours.",
    icon: SmartphoneIcon,
  },
  {
    label: "Email",
    value: "Send an email",
    href: "#",
    description: "Send details for a custom quote or large event.",
    icon: MailIcon,
  },
  {
    label: "Facebook",
    value: "@bayoubounce",
    href: "https://www.facebook.com/inflatablerentalcompanysince1997StMartinvilleLA",
    description: "See recent setups, party photos, and seasonal updates.",
    icon: FacebookIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-blue py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            Get in touch
          </p>
          <h1 className="mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold text-white tracking-tight leading-[1.05]">
            Let&apos;s plan your party
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl mx-auto">
            Tell us your date and what you have in mind — we&apos;ll lock in
            the unit and deliver it ready to go. Most weekends fill up fast.
          </p>
        </div>
      </section>

      {/* Contact methods */}
      <section className="bg-brand-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {methods.map((m) => {
              const isExternal = m.href.startsWith("http");
              const isEmail = m.label === "Email";
              const cardClass =
                "group rounded-2xl bg-white p-7 ring-1 ring-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

              const cardBody = (
                <>
                  <div className="h-12 w-12 rounded-xl bg-brand-blue-soft text-brand-blue flex items-center justify-center mb-4">
                    {m.icon}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {m.label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-brand-ink group-hover:text-brand-blue transition-colors break-words">
                    {m.value}
                  </p>
                  <p className="mt-3 text-sm text-brand-muted leading-relaxed flex-1">
                    {m.description}
                  </p>
                  {m.label === "Facebook" && (
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-red group-hover:gap-2 transition-all">
                      Follow us
                      <span aria-hidden>→</span>
                    </span>
                  )}
                </>
              );

              if (isEmail) {
                return (
                  <ObfuscatedEmail
                    key={m.label}
                    className={cardClass}
                    ariaLabelPrefix="Email us at"
                  >
                    {cardBody}
                  </ObfuscatedEmail>
                );
              }

              return (
                <a
                  key={m.label}
                  href={m.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={cardClass}
                >
                  {cardBody}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service area + FAQ teaser */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="rounded-3xl bg-brand-blue text-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                Service area
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
                Serving Acadiana
              </h2>
              <p className="mt-3 text-white/85 leading-relaxed">
                We&apos;ve been delivering bounce houses, water slides, and
                party rentals to families across the Acadiana region for over
                25 years. If you&apos;re in the area, we likely cover you —
                give us a call and we&apos;ll confirm.
              </p>
              <div className="mt-6 inline-flex">
                <Image
                  src="/finallogo.png"
                  alt="Bayou Bounce logo"
                  width={400}
                  height={260}
                  className="h-20 w-auto object-contain [filter:brightness(0)_invert(1)]"
                />
              </div>
            </div>

            <div className="rounded-3xl bg-brand-surface p-8 sm:p-10 ring-1 ring-slate-200">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                Before you call
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-ink tracking-tight">
                Common questions, answered
              </h2>
              <p className="mt-3 text-brand-muted leading-relaxed">
                Power requirements, weather policy, water/extension cord setup,
                and more — most answers are already on the FAQ page.
              </p>
              <Link
                href="/faq"
                className="mt-6 inline-flex items-center gap-2 text-base font-bold text-brand-blue hover:text-brand-blue-dark transition-colors"
              >
                Read the FAQ
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
