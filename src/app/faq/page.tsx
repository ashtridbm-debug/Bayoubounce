import type { Metadata } from "next";
import FaqClient from "./FaqClient";

export const metadata: Metadata = {
  title: "FAQ — Bounce House & Water Slide Questions",
  description:
    "Answers to common questions about Bayou Bounce rentals — power, weather policy, hose setup, generator use, adult use, and more.",
  alternates: { canonical: "/faq" },
};

const bounceHouseFaqs = [
  {
    q: "Can adults jump in a bounce house?",
    a: "Yes — adults can jump, although there is a limit to how many can jump at one time.",
  },
  {
    q: "Can a hose be put in the bounce house?",
    a: "No.",
  },
  {
    q: "Is power needed to operate the equipment?",
    a: "Yes. All equipment uses a standard 110-volt outlet and 14 amps.",
  },
  {
    q: "Does the customer need to provide extension cords?",
    a: "We provide 50 feet of extension cord per unit. If you need more than that, the customer is responsible for additional cords.",
  },
  {
    q: "Can equipment be operated by a generator?",
    a: "Yes — if you have a generator, it can be used. Generators are also available for rent upon request.",
  },
  {
    q: "Can a bounce house be used in the rain?",
    a: "Yes, bounce houses may be used in light rain. They should not be used during lightning or thunder.",
  },
  {
    q: "What sizes are the bounce houses?",
    a: "Please refer to the listings on our Services page for pictures and sizes.",
  },
];

const waterSlideFaqs = [
  {
    q: "Can adults play on the water slide?",
    a: "Yes — adults can play on the water slides, although there is a limit to how many at one time.",
  },
  {
    q: "Can shampoo or other detergents be used on the water slides?",
    a: "No. Detergents can create a safety hazard — for example, soap on the ladder can cause a child climbing it to slip and fall.",
  },
  {
    q: "Can two hoses be used on the water slides?",
    a: "No, only one hose. Using more than one hose makes it difficult for our team to pick up the equipment afterward and will result in a maintenance fee.",
  },
  {
    q: "Is power needed to operate the equipment?",
    a: "Yes. All equipment uses a standard 110-volt outlet and 14 amps.",
  },
  {
    q: "Does the customer need to provide extension cords?",
    a: "We provide 50 feet of extension cord per unit. Additional length is the customer's responsibility.",
  },
  {
    q: "Can equipment be operated by a generator?",
    a: "Yes — if you have a generator, it can be used. Generators are also available for rent upon request.",
  },
  {
    q: "Can water slides be used in the rain?",
    a: "Yes, water slides may be used in light rain. They should not be used during lightning or thunder.",
  },
  {
    q: "Will the customer need to provide hoses?",
    a: "We provide a hose to drop to the side of the slide. The customer needs to supply a hose from the slide to the faucet.",
  },
  {
    q: "What sizes are the water slides?",
    a: "Please refer to the listings on our Services page for pictures and sizes.",
  },
];

export default function FaqPage() {
  return (
    <FaqClient
      bounceHouseFaqs={bounceHouseFaqs}
      waterSlideFaqs={waterSlideFaqs}
    />
  );
}
