/**
 * Websites and landing pages: my own client work, plus landing pages built
 * as a landing page developer (CRO) at an agency. The agency is deliberately
 * not named, and agency pages carry no live link.
 * Shown as a horizontal carousel on the homepage (#websites).
 *
 * - url: add the live address when you want the card to link to it. Undefined hides the link.
 * - image: a screenshot of the homepage in /public/work, 1200x750.
 */

export type WebWorkKind = "Website" | "Landing page";

export interface WebWork {
  slug: string;
  name: string;
  kind: WebWorkKind;
  /** Market the business serves. */
  location?: string;
  /** Short page count, e.g. "6 pages". */
  scope: string;
  summary: string;
  tags: string[];
  url?: string;
  image: { src: string; alt: string; width: number; height: number };
}

const shot = (slug: string, name: string) => ({
  src: `/work/${slug}.webp`,
  alt: `Screenshot of the ${name} page`,
  width: 1200,
  height: 750,
});

export const webWork: WebWork[] = [
  {
    slug: "tree-launch",
    name: "Tree Launch",
    kind: "Landing page",
    scope: "9 pages",
    summary:
      "Lead funnel for a done-for-you tree service business offer, with a qualifying quiz and booking flow. A small Python build script generates its eight SEO pages from one shared template.",
    tags: ["GoHighLevel", "HTML/CSS/JS", "Python", "SEO"],
    url: "https://treelaunch.online",
    image: shot("tree-launch", "Tree Launch"),
  },
  {
    slug: "corefit",
    name: "CoreFit Gym",
    kind: "Website",
    location: "Muscat, Oman",
    scope: "1 page",
    summary:
      "Bilingual English and Arabic site for a local gym, with programs, pricing, coaches and reviews, and visit booking over WhatsApp.",
    tags: ["HTML/CSS/JS", "English + Arabic", "Cloudflare Pages"],
    url: "https://corefit-gym.pages.dev",
    image: shot("corefit", "CoreFit Gym"),
  },
  {
    slug: "paint-masters",
    name: "Paint Masters Alexandria",
    kind: "Website",
    location: "Alexandria, VA",
    scope: "3 pages",
    summary:
      "Residential painting site for Northern Virginia, with a two-step estimate form in the hero and copy shaped by local customer research.",
    tags: ["GoHighLevel", "HTML/CSS/JS", "Lead form"],
    url: "https://paintmastersalexandria.com",
    image: shot("paint-masters", "Paint Masters Alexandria"),
  },
  {
    slug: "naples",
    name: "Naples Ceramic Coatings",
    kind: "Landing page",
    location: "Naples, FL",
    scope: "Agency project",
    summary:
      "Quote funnel for a ceramic coating shop. A four-step vehicle quiz sits in the hero, next to reviews and warranty proof.",
    tags: ["CRO", "Multi-step form"],
    image: shot("naples", "Naples Ceramic Coatings"),
  },
  {
    slug: "amara",
    name: "Amara Dental",
    kind: "Landing page",
    location: "Cherry Hill, NJ",
    scope: "Agency project",
    summary:
      "Appointment page for a general dentist, built around one click-to-call button with live office hours and an online request option.",
    tags: ["CRO", "Click-to-call"],
    image: shot("amara", "Amara Dental"),
  },
  {
    slug: "infidelity",
    name: "The Infidelity Repair Company",
    kind: "Landing page",
    scope: "Agency project",
    summary:
      "Consultation funnel for a counseling practice. A private five-step quiz qualifies visitors before they book.",
    tags: ["CRO", "Multi-step form"],
    image: shot("infidelity", "The Infidelity Repair Company"),
  },
  {
    slug: "solis",
    name: "Law Offices of Manuel Solis",
    kind: "Landing page",
    location: "Houston, TX",
    scope: "Agency project",
    summary:
      "Spanish-language lead page for an immigration law firm, with a three-field consultation form and SMS consent copy.",
    tags: ["CRO", "Spanish", "Lead form"],
    image: shot("solis", "Law Offices of Manuel Solis"),
  },
  {
    slug: "carolinas",
    name: "Carolinas Tree Group",
    kind: "Website",
    location: "Charlotte, NC",
    scope: "6 pages",
    summary:
      "Tree service site with a video hero, pages for removal, maintenance and stump services, a portfolio and a contact page.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("carolinas", "Carolinas Tree Group"),
  },
  {
    slug: "amplified",
    name: "Amplified Tree Service",
    kind: "Website",
    location: "Catawba Valley, NC",
    scope: "6 pages",
    summary:
      "Tree service site with a rotating video hero and a service-area address check before the estimate form.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("amplified", "Amplified Tree Service"),
  },
  {
    slug: "apollo",
    name: "Apollo Tree Service",
    kind: "Website",
    location: "Tri-State Area",
    scope: "6 pages",
    summary:
      "Tree service site with service pages, a portfolio and click-to-call estimate buttons throughout.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("apollo", "Apollo Tree Service"),
  },
  {
    slug: "dallas",
    name: "Tree Group Dallas",
    kind: "Website",
    location: "Dallas, TX",
    scope: "7 pages",
    summary:
      "Tree service site with pages for removal, maintenance, stump services and tree planting, plus a portfolio.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("dallas", "Tree Group Dallas"),
  },
  {
    slug: "big-oak",
    name: "Big Oak Tree Service",
    kind: "Website",
    location: "Milwaukee, WI",
    scope: "1 page",
    summary:
      "Single-page tree service site that takes a visitor from video hero to estimate request.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("big-oak", "Big Oak Tree Service"),
  },
  {
    slug: "veros",
    name: "Veros Tree and Landscaping",
    kind: "Website",
    location: "Minnesota",
    scope: "1 page",
    summary:
      "Single-page site for a tree and landscaping company, built around a city-video hero and one estimate call to action.",
    tags: ["GoHighLevel", "HTML/CSS/JS"],
    image: shot("veros", "Veros Tree and Landscaping"),
  },
];
