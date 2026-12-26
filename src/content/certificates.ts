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
      "Completed a training immersion with Jey Digital, mentored by its agency owner and CEO, Jeah Tradio.",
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
      "Took part in a 100-day ads training program led by FAMA PH founder and lead strategist Sarah Maluyo.",
    image: {
      src: "/certificates/fama-elite-100-day.webp",
      alt: "Certificate of Participation presented to James Manuel Achame for the FAMA Elite 100-Day Transformation Program Season 3, dated November 28, 2026",
      width: 1600,
      height: 1131,
    },
  },
];
