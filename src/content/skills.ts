/**
 * Capabilities and skills.
 *
 * "shipped" means it was used in delivered client work (the Landscapers Growth
 * projects). "demo" means used in demo system designs or still being learned. Only
 * move an item to "shipped" once real work backs it up.
 */

export type Evidence = "shipped" | "demo";

export interface Tech {
  name: string;
  evidence: Evidence;
}

/** Hero technology strip. */
export const heroTech: Tech[] = [
  { name: "TypeScript", evidence: "shipped" },
  { name: "Next.js", evidence: "shipped" },
  { name: "Supabase / PostgreSQL", evidence: "shipped" },
  { name: "GoHighLevel API", evidence: "shipped" },
  { name: "Make.com", evidence: "shipped" },
  { name: "Twilio Voice", evidence: "shipped" },
  { name: "REST APIs & Webhooks", evidence: "shipped" },
  { name: "Claude Code", evidence: "shipped" },
  { name: "Claude API", evidence: "demo" },
  { name: "n8n", evidence: "demo" },
];

export interface Capability {
  title: string;
  summary: string;
  items: Tech[];
}

export const capabilities: Capability[] = [
  {
    title: "AI and LLM applications",
    summary:
      "Model calls that do a defined job inside a workflow: extract, classify, retrieve, or draft. Output is validated, and anything consequential goes to a person first.",
    items: [
      { name: "AI-assisted development with Claude Code", evidence: "shipped" },
      { name: "Speech-to-text transcripts (Twilio Voice Intelligence)", evidence: "shipped" },
      { name: "Claude API integration", evidence: "demo" },
      { name: "Agents and tool calling", evidence: "demo" },
      { name: "Structured outputs (JSON schema)", evidence: "demo" },
      { name: "RAG and knowledge retrieval", evidence: "demo" },
    ],
  },
  {
    title: "Workflow automation",
    summary:
      "Event-driven processes that start from a webhook or a schedule, survive dropped events, and leave a record of what happened.",
    items: [
      { name: "Make.com scenarios", evidence: "shipped" },
      { name: "GoHighLevel workflows and webhooks", evidence: "shipped" },
      { name: "Scheduled jobs (Vercel Cron)", evidence: "shipped" },
      { name: "Multi-step follow-up cadences", evidence: "shipped" },
      { name: "n8n", evidence: "demo" },
    ],
  },
  {
    title: "Integrations",
    summary:
      "Connecting SaaS tools through their APIs, with authentication, rate limits, and partial failures handled on purpose.",
    items: [
      { name: "REST APIs", evidence: "shipped" },
      { name: "Inbound webhooks with shared-secret auth", evidence: "shipped" },
      { name: "GoHighLevel API v2 and OAuth marketplace app", evidence: "shipped" },
      { name: "Twilio Voice SDK and TwiML", evidence: "shipped" },
      { name: "CRM write-back (tags, notes, pipeline stages)", evidence: "shipped" },
    ],
  },
  {
    title: "Software and data",
    summary:
      "Full-stack TypeScript apps with the business rules in the database, where several users can safely act on the same data at once.",
    items: [
      { name: "TypeScript, React, Next.js (App Router)", evidence: "shipped" },
      { name: "PostgreSQL / Supabase, including SQL functions", evidence: "shipped" },
      { name: "Supabase Auth and role-based screens", evidence: "shipped" },
      { name: "Tailwind CSS", evidence: "shipped" },
      { name: "Deployment on Vercel", evidence: "shipped" },
    ],
  },
];

/** Grouped skills for the Technical Skills section. */
export const skillGroups: { title: string; evidence: Evidence; items: string[] }[] = [
  {
    title: "Used in delivered client work",
    evidence: "shipped",
    items: [
      "TypeScript",
      "Next.js 16 (App Router)",
      "React 19",
      "Tailwind CSS",
      "Supabase (PostgreSQL, PL/pgSQL, Auth)",
      "Vercel and Vercel Cron",
      "GoHighLevel API v2",
      "GoHighLevel webhooks and OAuth",
      "Make.com",
      "Twilio Voice SDK, TwiML, recordings",
      "Twilio Voice Intelligence",
      "Luxon (time zones)",
      "Claude Code",
    ],
  },
  {
    title: "Used in demo designs or still learning",
    evidence: "demo",
    items: ["Claude API", "Tool calling", "Structured outputs", "RAG with pgvector", "n8n", "OCR and document parsing"],
  },
];
