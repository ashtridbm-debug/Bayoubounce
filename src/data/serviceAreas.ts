export type ServiceArea = {
  slug: string;
  name: string;
  parish: string;
  parishGroup: "Lafayette Parish" | "Nearby Cities";
  intro: string;
  mapQuery: string; // used inside the Google Maps embed URL
};

// All content is generic, verifiable, and specific to Bayou Bounce's business
// (based in St. Martinville, LA; family-owned since 1997; brand-new equipment;
// weekly sanitized; delivers throughout the Acadiana region).
export const serviceAreas: ServiceArea[] = [
  // Lafayette Parish
  {
    slug: "lafayette",
    name: "Lafayette",
    parish: "Lafayette Parish",
    parishGroup: "Lafayette Parish",
    intro:
      "As the heart of Acadiana, Lafayette is one of our most-requested delivery cities. Bayou Bounce brings brand-new bounce houses, water slides, combos, obstacle courses, and interactive games right to your Lafayette home, park, church, or venue — set up and picked up by our team so you can focus on the party.",
    mapQuery: "Lafayette, LA",
  },
  {
    slug: "broussard",
    name: "Broussard",
    parish: "Lafayette Parish",
    parishGroup: "Lafayette Parish",
    intro:
      "Broussard is just a short drive from our St. Martinville facility, making it an easy delivery for backyard parties, school events, and community gatherings. Every rental we bring to Broussard is brand-new, sanitized weekly, and stored in our climate-controlled facility between events.",
    mapQuery: "Broussard, LA",
  },
  {
    slug: "youngsville",
    name: "Youngsville",
    parish: "Lafayette Parish",
    parishGroup: "Lafayette Parish",
    intro:
      "Whether it's a birthday party in a Youngsville backyard, a school festival, or a church fundraiser, our team delivers, sets up, and picks up your bounce house or water slide rental. Standard 110-volt power and a nearby faucet are all you need — we bring 50 feet of extension cord with every unit.",
    mapQuery: "Youngsville, LA",
  },
  {
    slug: "scott",
    name: "Scott",
    parish: "Lafayette Parish",
    parishGroup: "Lafayette Parish",
    intro:
      "Scott families have trusted Bayou Bounce for family reunions, birthdays, and community events. We deliver our full lineup of inflatables — bounce houses, wet/dry slides, combos, obstacle courses, and interactive games — with brand-new equipment sanitized weekly.",
    mapQuery: "Scott, LA",
  },
  {
    slug: "carencro",
    name: "Carencro",
    parish: "Lafayette Parish",
    parishGroup: "Lafayette Parish",
    intro:
      "Bayou Bounce delivers to Carencro for everything from small backyard birthdays to large church and school events. Every rental arrives clean and ready to go, with our team handling setup and pickup so you can enjoy your event.",
    mapQuery: "Carencro, LA",
  },
  // Nearby Cities
  {
    slug: "breaux-bridge",
    name: "Breaux Bridge",
    parish: "St. Martin Parish",
    parishGroup: "Nearby Cities",
    intro:
      "Breaux Bridge is right in our home parish, and we've been delivering party rentals here for over 25 years. Bayou Bounce brings brand-new bounce houses, water slides, and combos to Breaux Bridge homes, parks, and event venues — ideal for crawfish season celebrations, birthdays, and community events.",
    mapQuery: "Breaux Bridge, LA",
  },
  {
    slug: "rayne",
    name: "Rayne",
    parish: "Acadia Parish",
    parishGroup: "Nearby Cities",
    intro:
      "We deliver bounce houses, water slides, and party rentals throughout Rayne. Whether you're planning a birthday, family reunion, church event, or corporate picnic, our team handles delivery, setup, and pickup so you can focus on the fun.",
    mapQuery: "Rayne, LA",
  },
  {
    slug: "crowley",
    name: "Crowley",
    parish: "Acadia Parish",
    parishGroup: "Nearby Cities",
    intro:
      "Crowley events get the same care as our hometown parties — brand-new equipment, sanitized weekly, delivered on time. From wet/dry slides for hot summer birthdays to obstacle courses for school field days, Bayou Bounce covers the whole lineup for Crowley families.",
    mapQuery: "Crowley, LA",
  },
  {
    slug: "new-iberia",
    name: "New Iberia",
    parish: "Iberia Parish",
    parishGroup: "Nearby Cities",
    intro:
      "New Iberia is a regular stop on our delivery routes. Bayou Bounce serves New Iberia birthdays, church festivals, and school events with our full range of bounce house, water slide, combo, obstacle course, and interactive game rentals — all brand-new and stored in our climate-controlled facility.",
    mapQuery: "New Iberia, LA",
  },
  {
    slug: "abbeville",
    name: "Abbeville",
    parish: "Vermilion Parish",
    parishGroup: "Nearby Cities",
    intro:
      "Bayou Bounce delivers throughout Abbeville for birthdays, family reunions, and community events. Every unit is brand-new and sanitized weekly, and we bring 50 feet of extension cord per rental — just point us at a standard outlet and a nearby faucet for water slides.",
    mapQuery: "Abbeville, LA",
  },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}
