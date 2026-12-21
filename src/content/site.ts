/**
 * Personal details and site-wide settings.
 *
 * Every value marked PLACEHOLDER needs your real information. An empty string
 * hides that link or field on the site, so nothing broken or fake is shown.
 */

export interface SiteSettings {
  name: string;
  shortName: string;
  wordmark: string;
  role: string;
  positioning: string;
  url: string;
  description: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  timezone: string;
  currentRole: string;
  availability: { enabled: boolean; label: string };
  copyrightYear: number;
}

export const site: SiteSettings = {
  name: "James Achame",
  shortName: "James",
  /** Shown in the nav. */
  wordmark: "James Achame",
  role: "AI Automation Engineer",
  positioning: "AI Automation Engineer | Applied AI | AI Agents | SaaS Integrations",
  /** Used for metadata and Open Graph. Set this after you deploy, e.g. "https://jamesachame.com". */
  url: "", // PLACEHOLDER
  description:
    "James Achame builds AI and automation systems that connect business tools, reduce repetitive operations work, and keep people in control of consequential actions.",

  email: "jamesachame@gmail.com",
  github: "https://github.com/jamesachame",
  /** Main call to action: nav and hero buttons open this profile so visitors can message you. */
  linkedin: "https://www.linkedin.com/in/james-manuel-achame-86aa33248/",
  location: "Muscat, Oman",
  timezone: "Gulf Standard Time (UTC+4)",
  currentRole: "AI Automations Specialist · AI Engineer · Applied AI Engineer",

  /**
   * Availability is OFF until you confirm it. Set enabled: true and edit the label
   * to show a small status line in the hero.
   */
  availability: {
    enabled: false,
    label: "Open to automation projects and full-time AI engineering roles",
  },

  /** Footer copyright year. Kept static so pages can be fully prerendered. */
  copyrightYear: 2026,
};

/** Short display form of the LinkedIn URL, e.g. "in/james-manuel-achame". */
export const linkedinLabel = site.linkedin
  .replace(/^https?:\/\/(www\.)?linkedin\.com\//, "")
  .replace(/\/$/, "")
  .replace(/-[0-9a-f]{6,}$/, "");

export const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#websites", label: "Websites" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

/** Clients that may be named on the site. Edit here to rename or anonymize everywhere. */
export const clients = {
  landscapersGrowth: {
    name: "Landscapers Growth",
    descriptor: "a lead-generation and appointment-setting agency for landscaping and tree-service companies",
  },
} as const;
