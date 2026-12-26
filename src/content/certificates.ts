/**
 * Certificates shown in the Certifications section on the homepage (#certificates).
 * Images live in /public/certificates.
 */
export interface Certificate {
  slug: string;
  title: string;
  /** Wording from the certificate itself. */
  kind: "Completion" | "Participation";
  issuer: string;
  /** Date printed on the certificate. */
  date: string;
  /** What I learned, in plain words. */
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
}

export const certificates: Certificate[] = [
  {
    slug: "fama-elite-aip",
    title: "FAMA Elite Agency Immersion Program (AIP), Season 3",
    kind: "Completion",
    issuer: "FAMA PH (Facebook Ads Mastermind Philippines)",
    date: "November 28, 2026",
    summary:
      "I learned how to lead a paid ads team from start to finish: getting the right information from the client, researching the market, drafting and running the ads, then reading the results and using them to plan what to run next.",
    image: {
      src: "/certificates/fama-elite-aip.webp",
      alt: "Certificate of Completion awarded to James Manuel Achame for the FAMA Elite Agency Immersion Program (AIP) Season 3, dated November 28, 2026",
      width: 1600,
      height: 1131,
    },
  },
  {
    slug: "fama-elite-100-day",
    title: "FAMA Elite 100-Day Transformation Program, Season 3",
    kind: "Participation",
    issuer: "FAMA PH (Facebook Ads Mastermind Philippines)",
    date: "November 28, 2026",
    summary:
      "I learned why people buy, how to research a market, and how to run ads based on research, facts and data instead of guesswork, with AI tools helping at every step.",
    image: {
      src: "/certificates/fama-elite-100-day.webp",
      alt: "Certificate of Participation presented to James Manuel Achame for the FAMA Elite 100-Day Transformation Program Season 3, dated November 28, 2026",
      width: 1600,
      height: 1131,
    },
  },
];
