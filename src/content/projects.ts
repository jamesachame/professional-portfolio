/**
 * All project content lives here. Each project drives its homepage card and its
 * case-study page at /projects/[slug].
 *
 * Honesty rules (from the build brief):
 * - kind "client" is delivered client work. kind "demo" is an independent design
 *   that has not been deployed for anyone.
 * - testing.results stays empty until you have measured numbers, with how they
 *   were measured.
 * - links.demo / links.github stay undefined until a real, public URL exists.
 *   Undefined links are hidden.
 */

import { clients } from "./site";

export type ProjectKind = "client" | "demo";

export interface Point {
  title: string;
  detail: string;
}

export interface ArchLayer {
  /** e.g. "Interface", "Backend / API", "Orchestration", "AI layer", "Data", "External services" */
  label: string;
  nodes: string[];
}

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: ProjectKind;
  /** Short status shown next to the kind label, e.g. "Deployed on Vercel" */
  status: string;
  client?: string;
  timeframe?: string;
  /** One sentence: the business problem. */
  problemLine: string;
  /** One or two sentences: the solution. */
  solutionLine: string;
  tags: string[];
  /** Real screenshot in /public. Leave undefined to show a labelled placeholder. */
  image?: Screenshot;
  /** Extra screenshots shown in the case study's Overview section. */
  gallery?: Screenshot[];
  links: { demo?: string; github?: string };
  /** Shown when links are unavailable, e.g. why source is private. */
  linkNote?: string;

  overview: string;
  problem: string[];
  solution: string[];
  journey: { actor: string; steps: string[] }[];
  architecture: { layers: ArchLayer[]; note?: string };
  workflow: { title: string; detail: string }[];
  implementation: Point[];
  reliability: Point[];
  testing: {
    /** What was actually done to check the system. */
    approach: string[];
    /** Measured results only. Each must say how it was measured. */
    results: { metric: string; howMeasured: string }[];
    limitations: string[];
  };
  /** How the build was run (tools, workflow). Optional. */
  process?: string;
}

const lg = clients.landscapersGrowth;

export const projects: Project[] = [
  // ───────────────────────────────── CLIENT WORK ─────────────────────────────────
  {
    slug: "power-dialer",
    title: "Browser Power Dialer with CRM Sync",
    kind: "client",
    status: "Deployed on Vercel",
    client: lg.name,
    timeframe: "Jul – Sep 2026",
    problemLine:
      "Appointment setters had to call every new lead within minutes, follow a multi-day call cadence, and never call the same lead twice, all from inside a CRM that has no shared call queue.",
    solutionLine:
      "A browser-based dialer that queues leads from GoHighLevel, calls them over Twilio, schedules follow-ups automatically, and writes each call outcome back to the CRM.",
    tags: ["Next.js", "TypeScript", "Supabase", "Twilio Voice", "GoHighLevel API", "Vercel Cron"],
    image: {
      src: "/projects/dialer-admin.png",
      alt: "Power dialer admin dashboard showing today's calls, answer rate, talk time, speed to lead, 5-minute SLA, queue size, and calls by hour",
      width: 1916,
      height: 901,
    },
    gallery: [
      {
        src: "/projects/dialer-queue.png",
        alt: "Setter view of the power dialer: a Start Dialing button and an Up next queue of 30 leads tagged New or Follow-up with each lead's local time; lead names and phone numbers are blurred",
        width: 1918,
        height: 905,
        caption: "Setter view: one button to start, with the ranked queue alongside. Lead names and numbers are blurred.",
      },
      {
        src: "/projects/dialer-admin.png",
        alt: "Power dialer admin dashboard with call, answer-rate, talk-time, speed-to-lead and SLA tiles, calls per day and calls by hour charts, and pipeline and cadence-tier breakdowns",
        width: 1916,
        height: 901,
        caption: "Admin dashboard: calls, answer rate, speed to lead and the 5-minute SLA, with the queue broken down by cadence tier.",
      },
    ],
    links: {},
    linkNote: "Source is private client code. I can walk through it on a call.",

    overview: `A web app for the appointment setters at ${lg.name}, ${lg.descriptor}. New leads arrive from GoHighLevel (GHL). A setter clicks Start Dialing and the app hands them the right lead to call next, places the call in the browser, and records the outcome in GHL as tags, notes, and a pipeline-stage move.`,
    problem: [
      "Lead-generation agencies win or lose on speed. A homeowner who fills in a form expects a call soon, and a lead that waits an hour is often gone. The goal set for this project was to call every new lead within five minutes of it reaching the CRM.",
      "Several setters share the same pool of leads, so without coordination two people can call the same homeowner. Leads that don't answer need a disciplined follow-up schedule across days and weeks, inside local calling hours. Doing that by hand from CRM lists is slow and easy to get wrong.",
      "The agency's operations already run on GoHighLevel, so the CRM had to remain the record of truth. The dialer could not replace it.",
    ],
    solution: [
      "A dedicated dialer that sits beside GHL. Leads come in by webhook, with a polling fallback. One ranking rule decides who gets called next, and the database hands each lead to exactly one setter at a time.",
      "After each call the setter picks an outcome. The app calculates when the lead is next callable, then updates GHL: a tag, a call note, and a stage move on the lead's existing opportunity. Admins get a dashboard of the queue, calls per setter, and booked and dead leads.",
    ],
    journey: [
      {
        actor: "Setter",
        steps: [
          "Signs in and sees the live queue and an Eastern-time clock.",
          "Clicks Start Dialing. The app claims the top lead and the call starts in the browser through a headset.",
          "Gets no answer, so the dialer redials automatically. The two dials count as one attempt.",
          "Picks an outcome: Confirmed, Daily Nurture, Weekly Nurture, Call Back, or Dead Lead.",
          "Moves to the next lead, or turns on \"End after this call\" to finish the session cleanly.",
        ],
      },
      {
        actor: "Admin",
        steps: [
          "Sees the dial queue in claim order, filterable by cadence tier.",
          "Tracks calls per setter per day against a daily goal, with talk and wrap-up times.",
          "Reviews booked and dead leads, listens to recordings, and runs queue and tag audits.",
        ],
      },
    ],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Dialer UI (React)", "Admin dashboard"] },
        {
          label: "Backend / API",
          nodes: ["Next.js route handlers on Vercel", "Claim, disposition, and redial endpoints", "Twilio token, voice, and status callbacks"],
        },
        {
          label: "Orchestration",
          nodes: ["GHL workflow webhooks", "Poll cron (every 2 min)", "Cadence cron (every 10 min)", "Reconcile cron (hourly)"],
        },
        { label: "AI layer", nodes: ["Twilio Voice Intelligence call transcripts (optional)"] },
        { label: "Data", nodes: ["Supabase Postgres: leads, calls, setters", "queue_rank() and claim_next_lead() SQL functions", "Supabase Auth"] },
        { label: "External services", nodes: ["GoHighLevel API v2", "Twilio Voice"] },
      ],
      note: "GHL stays the record of truth. The dialer keeps only the state a call queue needs, and syncs every outcome back.",
    },
    workflow: [
      {
        title: "Lead enters",
        detail:
          "Tagging a GHL contact \"new lead\" fires a webhook. Only contacts with an intake tag are queued, and an exclude tag (existing clients) always wins.",
      },
      { title: "Missed webhooks caught", detail: "A cron polls GHL every 2 minutes for the same tag, so a dropped webhook can't lose a lead." },
      {
        title: "Ranked",
        detail:
          "Leads who replied by SMS go first, then leads never called, then promised callback times, then cadence tiers (Day 1, Days 2–5, Days 6–14, Day 15+).",
      },
      { title: "Claimed", detail: "An atomic database update locks the lead to one setter. Locks expire after 10 minutes in case a browser crashes." },
      { title: "Called", detail: "Twilio places the call from the number that has been texting that lead, falling back to a default number." },
      {
        title: "Scheduled",
        detail:
          "The outcome sets the next callable time. It stays inside 8:00 AM–8:30 PM in the lead's time zone, with at most two attempts a day.",
      },
      { title: "Written back", detail: "GHL gets a tag, a call note, and a stage move on the lead's existing opportunity." },
      {
        title: "Removed",
        detail:
          "A booking, the Dead Lead stage, or an estimate tag takes the lead out of the queue. A webhook does it fast, and an hourly reconcile catches any that were missed.",
      },
    ],
    implementation: [
      {
        title: "Queue order lives in one SQL function",
        detail:
          "The ranking rule is written once, in Postgres (queue_rank()). The claim function and the queue preview both use it, so setters and admins never see two different orders.",
      },
      {
        title: "One setter per lead, guaranteed by the database",
        detail:
          "Claiming is a single conditional UPDATE (lock only if unlocked), so two setters clicking at the same moment can't both win. Supabase Realtime removes claimed leads from everyone else's view.",
      },
      {
        title: "Time-zone-aware cadence engine",
        detail:
          "Uses Luxon to compute follow-ups from the lead's own time zone. Retries that would land after 8:30 PM roll to 8:00 AM the next day.",
      },
      {
        title: "Per-lead caller ID",
        detail:
          "The voice endpoint looks up which agency number has been texting the lead and calls from it, so the homeowner sees a number they recognize.",
      },
      {
        title: "Two GHL auth paths, on purpose",
        detail:
          "Most reads and writes use a private integration token. Logging calls into GHL Conversations needs an OAuth marketplace app with a conversation provider, so that part is a separate, optional integration.",
      },
      {
        title: "Recordings and transcripts",
        detail:
          "Calls are recorded on two channels, setter and lead, so transcripts can name the speaker. Recording links are signed, and transcription turns off cleanly if it isn't configured.",
      },
      {
        title: "Phone numbers normalized to E.164",
        detail: "Numbers from the CRM are normalized before dialing, so US numbers never get dialed as international ones.",
      },
    ],
    reliability: [
      {
        title: "Hard rule: never create records in the CRM",
        detail:
          "The dialer only updates existing GHL records. If a lead has no opportunity, it skips the stage move and still writes the tag and note.",
      },
      { title: "Webhook + polling + reconcile", detail: "Each event the app depends on has a fast path and a slower path that catches up, so a lost event costs minutes, not a lead." },
      {
        title: "The CRM wins on conflicts",
        detail:
          "If GHL closes a lead while a setter is wrapping up, the setter's late click can't bring the lead back. Terminal webhooks override the outcome the setter picked.",
      },
      { title: "Secrets kept server-side", detail: "Webhooks need a shared secret and cron endpoints need a bearer token. Credentials live only in server-side environment variables, never in the repository or the browser." },
      { title: "Honest call counting", detail: "A call only counts if the lead's phone actually rang, and the dialer never logs a call it didn't place." },
      { title: "Failures explained", detail: "The dialer tells the setter why a call failed instead of hanging on \"connecting…\"." },
    ],
    testing: {
      approach: [
        "Checked by hand against the client's GoHighLevel and Twilio setup throughout development.",
        "Issues found during use were fixed in small, separate commits (87 in total), each describing the behaviour it changed.",
        "The admin area includes audit tools: a queue audit, an intake-tag audit, and a call-log health check that show when data drifts out of sync.",
      ],
      results: [],
      limitations: [
        "There is no automated test suite in the repository yet.",
        "The app is single-tenant. Running two agency clients at once needs a location ID added to the data model.",
        "No speed-to-lead or conversion numbers are reported here because none have been measured and shared.",
      ],
    },
    process:
      "Built with Claude Code using a plan-first workflow based on Matt Pocock's skills. A written plan (PLAN.md) set the goal, hard constraints, data model, and API surface before any code. The work then shipped in small end-to-end changes, each reviewed before it was committed.",
  },
  {
    slug: "appointment-master-sheet",
    title: "Appointment Tracker with Live CRM Stages",
    kind: "client",
    status: "Delivered to client",
    client: lg.name,
    timeframe: "Nov 2026",
    problemLine:
      "The agency tracked every setter-booked appointment in a Google Sheet, so each row's CRM pipeline stage went stale unless someone looked it up by hand, and setters had no live view of their bookings or results.",
    solutionLine:
      "A web app for admins and setters that takes in each new booking automatically and keeps every appointment's GoHighLevel stage current. Setters get a read-only appointment book and a stats dashboard; admins also edit, refresh, and see commission data.",
    tags: ["Next.js", "TypeScript", "Supabase", "Make.com", "GoHighLevel API", "Vercel Cron"],
    image: {
      src: "/projects/tracker-dashboard.png",
      alt: "Appointment tracker dashboard showing totals for booked, confirmed, cancelled and waiting appointments, a weekly trend chart, appointments by client, and a booking-status ring",
      width: 1919,
      height: 889,
    },
    gallery: [
      {
        src: "/projects/tracker-table.png",
        alt: "Appointment table with date-range presets, company, agent and stage filters, refresh and CSV export buttons, live pipeline stage badges, and editable validation and commission columns; lead and company details are blurred",
        width: 1917,
        height: 901,
        caption: "Admin view of the appointment book: filters, live GoHighLevel stage badges, inline Validation and Commission editing, and CSV export. Setters see a read-only version without the admin columns. Lead and company details are blurred.",
      },
      {
        src: "/projects/tracker-dashboard.png",
        alt: "Appointment tracker dashboard with booked, confirmed, cancelled and waiting totals, appointments over time, appointments by client with client names blurred, and booking status",
        width: 1919,
        height: 889,
        caption: "Dashboard, viewable by client or by setter. Setters use it to check their own numbers against the rest of the team. Client names are blurred.",
      },
    ],
    links: {},
    linkNote: "Source is private client code. The app includes a demo mode with sample data that I can show on a call.",

    overview: `A web version of the "Master Spreadsheet" ${lg.name} used to track appointments. It lists every appointment booked by a setter and shows where that lead currently sits in the GoHighLevel pipeline. Admins manage the book; setters sign in to see the appointment book and a dashboard of their own and the team's stats.`,
    problem: [
      "The agency needed one view of every appointment the setters booked, with the company, the setter, the booking date, and the outcome. That view lived in a Google Sheet.",
      "The pipeline stage is what matters for validation and commission, and it lives in GoHighLevel. Keeping the sheet accurate meant opening each contact in the CRM, one row at a time.",
      "Setters also wanted to see how their bookings were turning out. Sharing the sheet would have exposed commission and validation data that was meant for admins only.",
    ],
    solution: [
      "The sheet became a database-backed app. A Make.com scenario posts every new booking to a secured ingest endpoint, and a one-time script imported the historical rows.",
      "The app looks up each appointment's live pipeline stage from GoHighLevel. Two scheduled jobs keep the stages fresh without anyone clicking refresh.",
    ],
    journey: [
      {
        actor: "Setter",
        steps: [
          "Signs in and sees the appointment book, read-only.",
          "Filters by date range, company, setter, or stage, and searches by name.",
          "Checks each booking's live pipeline stage without opening the CRM.",
          "Opens the dashboard to compare their numbers with other setters'.",
        ],
      },
      {
        actor: "Admin",
        steps: [
          "Sees every column, including lead ID, validation, and commission.",
          "Refreshes stages for one row, the selected rows, or every row that matches.",
          "Adds, edits, or deletes a booking, and edits Validation and Commission inline.",
          "Exports the full view as CSV.",
        ],
      },
    ],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Appointment table", "Dashboard", "Demo mode with sample data"] },
        { label: "Backend / API", nodes: ["Next.js route handlers on Vercel", "Ingest, refresh, facets, and export endpoints"] },
        {
          label: "Orchestration",
          nodes: ["GHL \"appointment booked\" workflow", "Make.com scenario → ingest API", "Stale-row cron (every 15 min)", "Today's-bookings cron (every 2 h)"],
        },
        { label: "AI layer", nodes: ["None. Stage mapping is deterministic, which is the right tool here."] },
        { label: "Data", nodes: ["Supabase Postgres (server-only access)", "Supabase Auth with admin and setter roles"] },
        { label: "External services", nodes: ["GoHighLevel API (read-only)", "Google Sheet (one-time import)"] },
      ],
    },
    workflow: [
      { title: "Booking made", detail: "A setter books an appointment, and a GHL workflow sends it to a Make.com scenario." },
      { title: "Posted to the app", detail: "Make posts the booking to /api/ingest/appointment with a secret header." },
      {
        title: "Normalized",
        detail:
          "Dates are accepted as ISO, M/D/YYYY, or GHL text. ZIP codes are padded to five digits, and missing fields get documented defaults.",
      },
      { title: "Stored once", detail: "If the same appointment is posted again (a retry), the existing row is updated instead of duplicated." },
      { title: "Stage fetched", detail: "The app looks up the contact's opportunity in GHL and maps the stage ID to a readable name." },
      { title: "Kept current", detail: "Crons refresh the 200 stalest rows every 15 minutes and today's bookings every 2 hours." },
    ],
    implementation: [
      {
        title: "Ingest that tolerates real-world payloads",
        detail:
          "The endpoint accepts JSON or form-encoded bodies because no-code tools send both, and it parses the date formats GHL actually produces.",
      },
      {
        title: "Retry-safe writes",
        detail: "When a booking carries an appointment ID, a retried post updates the same row, so Make.com's automatic retries can't create duplicates.",
      },
      {
        title: "Safe one-time import",
        detail:
          "The sheet import has a dry-run mode. A real run replaces only previously imported rows and never touches rows that arrived through Make.",
      },
      {
        title: "Bounded API usage",
        detail:
          "Instead of re-checking every row, the cron refreshes the stalest 200. That keeps calls to GoHighLevel predictable as the table grows.",
      },
      {
        title: "Two roles, enforced on the server",
        detail:
          "Admin and setter access come from allowlists of email addresses. Every API route checks the role, and setters' queries select only the columns they're allowed to see, so commission data never reaches their browser.",
      },
      {
        title: "Rebooking handled",
        detail: "When an admin deletes a booking, the lead's previous booking becomes current again, so rebooked leads keep an accurate history.",
      },
      { title: "Re-runnable schema", detail: "schema.sql can be run again after any change without breaking existing data." },
    ],
    reliability: [
      { title: "Read-only CRM access", detail: "The app never creates or updates anything in GoHighLevel, so a bug here can't damage the client's CRM." },
      {
        title: "Authenticated entry points",
        detail:
          "Ingest needs a shared secret, and the crons need a bearer token. Signed-out visitors are sent to the login page, and only allowlisted admins and setters get in.",
      },
      {
        title: "Least privilege for setters",
        detail: "Setters can't edit, delete, or refresh anything, and their CSV export has the same limited columns as their screen.",
      },
      { title: "Business time zone", detail: "Date ranges and \"today\" are computed in US Eastern time, the business's working day, not the viewer's." },
    ],
    testing: {
      approach: [
        "The import script has a dry-run mode that parses the sheet without writing anything, so mappings can be checked first.",
        "A demo mode with sample data lets the interface be exercised without touching client data.",
      ],
      results: [],
      limitations: [
        "There is no automated test suite in the repository yet.",
        "Roles are managed through email allowlists in environment variables, so adding a setter means updating the deployment settings.",
      ],
    },
    process:
      "Built with Claude Code using the same plan-first workflow based on Matt Pocock's skills: spec first, then small end-to-end changes, each reviewed before shipping.",
  },

  // ─────────────────────────────── DEMO DESIGNS ───────────────────────────────
  {
    slug: "ai-customer-onboarding-agent",
    title: "AI Customer Onboarding Agent",
    kind: "demo",
    status: "Design stage · not yet built",
    problemLine:
      "SaaS teams spend hours collecting customer details, chasing missing fields, creating records, and sending setup instructions by hand.",
    solutionLine:
      "An onboarding workflow that validates submissions, uses Claude to extract and classify details, prepares setup tasks, and asks a person to approve account changes before they run.",
    tags: ["Next.js", "n8n", "Claude API", "Supabase", "Webhooks"],
    links: {},
    overview:
      "A portfolio system design for automating the first days of a B2B SaaS onboarding: from form submission to a ready customer record and setup checklist, with a person approving anything that changes an account.",
    problem: [
      "Onboarding forms arrive incomplete or inconsistent. Someone on the team checks each one, emails the customer about missing details, creates records in several tools, and sends instructions.",
      "The work is repetitive, but it isn't safe to automate blindly: creating the wrong account or emailing the wrong customer has real costs.",
    ],
    solution: [
      "A workflow triggered by the onboarding form. It normalizes the input and uses Claude to pull out structured details and flag gaps. It checks for an existing customer, then drafts the record and setup tasks.",
      "Every action that changes an account waits in an approval queue. Customers get status updates at each step.",
    ],
    journey: [
      { actor: "Customer", steps: ["Submits the onboarding form.", "Gets a request for any missing details.", "Receives setup instructions once approved."] },
      { actor: "Ops teammate", steps: ["Reviews the drafted record and tasks.", "Approves, edits, or rejects.", "Sees an audit trail of what ran."] },
    ],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Onboarding form", "Approval queue (Next.js)"] },
        { label: "Backend / API", nodes: ["Webhook endpoint", "Approval API"] },
        { label: "Orchestration", nodes: ["n8n workflow with retries"] },
        { label: "AI layer", nodes: ["Claude API: extraction and classification with JSON schema"] },
        { label: "Data", nodes: ["Supabase Postgres: customers, tasks, audit log"] },
        { label: "External services", nodes: ["CRM / billing APIs", "Email"] },
      ],
    },
    workflow: [
      { title: "Submit", detail: "The customer submits the form, and a webhook starts the workflow." },
      { title: "Validate", detail: "Required fields and formats are checked, and values are normalized." },
      { title: "Extract", detail: "Claude returns structured fields and flags anything missing or ambiguous." },
      { title: "Deduplicate", detail: "The system looks up an existing customer by domain and email, and updates instead of duplicating." },
      { title: "Prepare", detail: "A draft record and setup tasks are created, but not executed." },
      { title: "Approve", detail: "A person reviews account changes before they run." },
      { title: "Notify", detail: "The customer gets a status update." },
    ],
    implementation: [
      { title: "Schema-checked model output", detail: "Claude's response must match a JSON schema. Anything that doesn't is retried once, then sent to review." },
      { title: "Idempotency key per submission", detail: "Webhook retries can't create two customers." },
    ],
    reliability: [
      { title: "Approval gates", detail: "Consequential writes run only after a person approves them." },
      { title: "Audit log", detail: "Every step records what ran, its inputs, and who approved it." },
      { title: "Error states", detail: "Failed steps are retried with backoff, then parked for review instead of dropped." },
    ],
    testing: {
      approach: ["Planned: sample submissions, including incomplete and duplicate cases, run end to end."],
      results: [],
      limitations: ["Not built yet. This page describes the design only, and no results exist."],
    },
  },
  {
    slug: "rag-support-agent",
    title: "RAG Customer Support Agent",
    kind: "demo",
    status: "Design stage · not yet built",
    problemLine: "Support teams answer the same questions over and over, even though the answers are already in their docs and FAQs.",
    solutionLine:
      "A support assistant that answers only from approved documentation, cites its sources, and hands off to a person when it isn't confident.",
    tags: ["Claude API", "Supabase pgvector", "n8n", "Next.js"],
    links: {},
    overview:
      "A portfolio system design for a retrieval-augmented support assistant that answers from approved content only, shows where each answer came from, and knows when to escalate.",
    problem: [
      "Most support tickets ask questions the product documentation already answers, but customers can't find the answer and agents keep retyping it.",
      "A generic chatbot that invents answers is worse than no bot at all, so grounding and escalation matter more than fluency.",
    ],
    solution: [
      "Approved documents are split into chunks, embedded, and stored. Each question retrieves the most relevant passages, and Claude drafts an answer that may only use those passages.",
      "Answers show source links. Low-confidence or unsupported questions go to a person with the context attached.",
    ],
    journey: [
      { actor: "Admin", steps: ["Uploads approved docs.", "Reviews ingestion status and escalated questions."] },
      { actor: "Customer", steps: ["Asks a question.", "Gets a sourced answer or a handoff to a person."] },
    ],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Chat widget", "Admin console"] },
        { label: "Backend / API", nodes: ["Ask API", "Ingestion API"] },
        { label: "Orchestration", nodes: ["n8n ingestion pipeline"] },
        { label: "AI layer", nodes: ["Embeddings", "Claude API: grounded answers with citations"] },
        { label: "Data", nodes: ["Supabase pgvector", "Document store", "Escalation queue"] },
        { label: "External services", nodes: ["Helpdesk (handoff)"] },
      ],
    },
    workflow: [
      { title: "Ingest", detail: "Text is extracted from documents and split into chunks." },
      { title: "Embed", detail: "Embeddings are generated and stored with document access labels." },
      { title: "Retrieve", detail: "The most relevant passages for the question are found." },
      { title: "Answer", detail: "Claude answers only from the retrieved passages and cites them." },
      { title: "Escalate", detail: "Weak retrieval or an unsupported question goes to a person." },
    ],
    implementation: [
      { title: "Grounding rule", detail: "If the retrieved passages don't contain the answer, the assistant says so and escalates." },
      { title: "Evaluation set", detail: "A fixed list of questions with expected sources, used to check retrieval quality." },
    ],
    reliability: [
      { title: "Prompt-injection precautions", detail: "Retrieved text is treated as data, never as instructions, and tool access stays minimal." },
      { title: "Access controls", detail: "Retrieval is filtered by document access labels." },
    ],
    testing: { approach: ["Planned: evaluation set covering answerable, unanswerable, and adversarial questions."], results: [], limitations: ["Not built yet. No results exist."] },
  },
  {
    slug: "lead-intelligence-automation",
    title: "AI Lead Intelligence & Sales Automation",
    kind: "demo",
    status: "Design stage · not yet built",
    problemLine: "Leads arrive from many sources, and sales teams struggle to prioritize, route, and follow up with them consistently.",
    solutionLine:
      "A lead-intake system that normalizes and deduplicates leads, uses AI to summarize each request, scores leads against documented rules, and syncs everything to the CRM.",
    tags: ["n8n", "GoHighLevel", "Claude API", "Supabase", "Next.js"],
    links: {},
    overview:
      "A portfolio system design that builds on the intake, deduplication, and CRM-sync patterns from my client work, adding an AI summary step and transparent, rule-based scoring.",
    problem: [
      "Form leads, ads, and referrals land in different places with different fields. Duplicates slip through, and hot leads wait behind cold ones.",
    ],
    solution: [
      "One intake webhook validates and deduplicates every lead. Claude summarizes the request and extracts its intent. A score from written rules, never from the model alone, decides routing.",
      "Everything is written to the CRM with an audit history.",
    ],
    journey: [{ actor: "Sales rep", steps: ["Sees new leads with a summary and a score breakdown.", "Follows up from a prioritized list."] }],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Lead dashboard (Next.js)"] },
        { label: "Backend / API", nodes: ["Intake webhook"] },
        { label: "Orchestration", nodes: ["n8n routing workflow"] },
        { label: "AI layer", nodes: ["Claude API: intent and summary"] },
        { label: "Data", nodes: ["Supabase Postgres: leads, scores, audit"] },
        { label: "External services", nodes: ["GoHighLevel CRM"] },
      ],
    },
    workflow: [
      { title: "Receive", detail: "A webhook receives the lead." },
      { title: "Clean", detail: "The lead is validated, normalized, and deduplicated." },
      { title: "Summarize", detail: "AI extracts intent and summarizes the request." },
      { title: "Score", detail: "Documented rules produce a score with a visible breakdown." },
      { title: "Sync & route", detail: "The CRM record is created or updated, and routing follows approved rules." },
    ],
    implementation: [{ title: "Transparent scoring", detail: "Score = written criteria, shown to the rep. The model summarizes. It doesn't decide." }],
    reliability: [
      { title: "No sensitive attributes", detail: "Scoring never uses protected or sensitive personal attributes." },
      { title: "Consent-aware follow-up", detail: "No unsolicited messages. Outreach respects consent and opt-outs." },
    ],
    testing: { approach: ["Planned: replay sample leads, including duplicates."], results: [], limitations: ["Not built yet. No results exist."] },
  },
  {
    slug: "internal-ops-copilot",
    title: "AI Internal Operations Copilot",
    kind: "demo",
    status: "Design stage · not yet built",
    problemLine: "Employees search across tools and assemble updates, summaries, and task lists by hand.",
    solutionLine:
      "An internal assistant that answers questions from data the user is authorized to see, and prepares actions that need confirmation before they run.",
    tags: ["Claude tool calling", "Next.js", "Supabase", "Slack API"],
    links: {},
    overview: "A portfolio system design for a permission-aware assistant that can read business data and propose actions, but never act without authorization.",
    problem: ["Answering \"which customers are waiting on follow-up?\" means checking the CRM, the task tool, and chat history, every week."],
    solution: [
      "Claude chooses from a short allowlist of read tools and action tools. The backend checks the signed-in user's permissions on every call, and write actions need confirmation.",
    ],
    journey: [{ actor: "Employee", steps: ["Signs in and asks a question.", "Reviews any proposed action and confirms it.", "Gets a result with an audit reference."] }],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Chat UI (Next.js)"] },
        { label: "Backend / API", nodes: ["Tool router with permission checks"] },
        { label: "Orchestration", nodes: ["Tool-calling loop"] },
        { label: "AI layer", nodes: ["Claude tool calling"] },
        { label: "Data", nodes: ["Supabase: users, roles, audit log"] },
        { label: "External services", nodes: ["CRM", "Task tool", "Slack"] },
      ],
    },
    workflow: [
      { title: "Ask", detail: "The employee submits a request." },
      { title: "Select tool", detail: "The model picks an allowlisted tool." },
      { title: "Authorize", detail: "The backend checks the user's permissions." },
      { title: "Confirm", detail: "Write actions wait for the user to confirm." },
      { title: "Respond", detail: "The result is returned with an audit ID." },
    ],
    implementation: [{ title: "Least privilege", detail: "Each tool gets its own scoped credentials. The model never sees raw secrets." }],
    reliability: [{ title: "Audit log", detail: "Every tool call records its user, inputs, and result." }],
    testing: { approach: ["Planned: permission tests that check one user can't reach another team's data."], results: [], limitations: ["Not built yet. No results exist."] },
  },
  {
    slug: "document-extraction-pipeline",
    title: "AI Document Processing & Data Extraction",
    kind: "demo",
    status: "Design stage · not yet built",
    problemLine: "Teams type data from invoices, purchase orders, and applications into their systems by hand.",
    solutionLine:
      "A document pipeline that extracts fields into a fixed schema, validates them, and sends uncertain records to a person for review.",
    tags: ["n8n", "Claude API", "OCR", "Supabase", "Next.js"],
    links: {},
    overview: "A portfolio system design for turning business documents into validated, structured records, with a review queue for anything uncertain.",
    problem: ["Manual data entry from documents is slow and error-prone, and mistakes surface later in billing or reporting."],
    solution: [
      "Documents are parsed or OCR'd, then classified. Claude extracts fields into a JSON schema. Validation rules check totals, dates, and required fields, and low-confidence records go to a person.",
    ],
    journey: [{ actor: "Reviewer", steps: ["Sees flagged documents beside the extracted fields.", "Corrects them and approves.", "Approved data is saved."] }],
    architecture: {
      layers: [
        { label: "Interface", nodes: ["Upload page", "Review queue"] },
        { label: "Backend / API", nodes: ["Upload API", "Review API"] },
        { label: "Orchestration", nodes: ["n8n pipeline"] },
        { label: "AI layer", nodes: ["OCR / parser", "Claude API: schema extraction"] },
        { label: "Data", nodes: ["Supabase: documents, records, status"] },
        { label: "External services", nodes: ["Accounting or ERP system"] },
      ],
    },
    workflow: [
      { title: "Receive", detail: "A document is uploaded or arrives at an approved inbox." },
      { title: "Parse", detail: "Text is extracted, with OCR where needed." },
      { title: "Extract", detail: "Claude fills a defined JSON schema." },
      { title: "Validate", detail: "Formats, totals, and required fields are checked." },
      { title: "Review", detail: "Uncertain or inconsistent records go to a person." },
      { title: "Save", detail: "Approved data is saved, and its status is recorded." },
    ],
    implementation: [{ title: "Duplicate detection", detail: "A file hash and key fields stop the same invoice from being processed twice." }],
    reliability: [{ title: "File security", detail: "File types and sizes are checked, files are stored privately, and links are signed and expire." }],
    testing: { approach: ["Planned: a labelled set of sample documents to measure extraction accuracy."], results: [], limitations: ["Not built yet. No results exist."] },
  },
];

export const clientProjects = projects.filter((p) => p.kind === "client");
export const demoProjects = projects.filter((p) => p.kind === "demo");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
