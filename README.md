# James Achame: AI Automation Engineer portfolio

A single-page portfolio with a case-study page for each project. It's built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4, and has no other runtime dependencies.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build: type-checks and prerenders every page
npm start          # serve the production build
npm run lint
```

Requires Node 20.9 or newer.

## Edit the content

All the copy lives in `src/content/`. You shouldn't need to touch any component to update the site.

| File | What it controls |
|---|---|
| `src/content/site.ts` | Name, email, GitHub, LinkedIn (the nav and hero "Message me on LinkedIn" buttons use it), location, availability label, site URL, and the client name (`clients`) |
| `src/content/projects.ts` | Every project: card text, case-study sections, architecture layers, workflow, tags, links, and screenshot |
| `src/content/skills.ts` | Hero technology strip, capability groups, and skill groups |

Rules built into the content model:

- **`kind: "client"` vs `kind: "demo"`.** Demo projects automatically get an "Independent Demo Project" label and a notice that they aren't deployed.
- **Links are hidden until they exist.** Set `links.demo` or `links.github` to a real URL and the buttons appear.
- **Results are hidden until measured.** `testing.results` stays empty until you add a metric *and* how it was measured. Until then the page says no results are reported.
- **Skills show their evidence.** `evidence: "shipped"` (solid badge) means used in delivered client work. `evidence: "demo"` (dashed badge) means used in demos or still learning.
- **Placeholders hide themselves.** An empty string in `site.ts` (e.g. `linkedin: ""`) hides that link. The About panel shows "Not provided yet" for missing details.

### Adding a screenshot

1. Put the image in `public/projects/`, e.g. `public/projects/power-dialer.png`. Use about 1600px wide, with no client data visible.
2. Blur any lead or client data before adding it. The current screenshots were redacted by pixelating, then blurring, every name, phone number, lead ID, ZIP code and client company.
3. In `projects.ts`, add this to the project (or add it to `gallery` for the case-study page):
   ```ts
   image: { src: "/projects/power-dialer.png", alt: "Dialer queue with the active lead and outcome buttons", width: 1600, height: 1000 },
   ```

Until then, each project shows a labelled "workflow schematic · screenshot placeholder" built from its own workflow steps.

## Contact form

The form validates input on the server and has spam protection: a hidden honeypot field and a minimum fill time.

- **Without `CONTACT_WEBHOOK_URL`** (the current state), it runs in **demo mode**. A notice says messages aren't sent, and a valid submission shows "Demo mode: nothing was sent" with an email link.
- **With `CONTACT_WEBHOOK_URL`**, it POSTs JSON to that URL. A Make.com or n8n webhook (which you can forward to email or Slack) or a Formspree endpoint all work. Delivery failures show an error with your email address.

See `.env.example`. The variable is server-only and is read at build time, so redeploy after setting it.

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project**, import the repo, and keep the defaults (it detects Next.js).
3. Optional: add `CONTACT_WEBHOOK_URL` under **Settings → Environment Variables**.
4. After the first deploy, set `site.url` in `src/content/site.ts` to the live URL (or your custom domain) and push. This makes the Open Graph image URLs absolute, so link previews work.

Any Node host that runs `npm run build && npm start` also works.

## Deploy (Cloudflare Workers)

The repo is set up for Cloudflare Workers through the OpenNext adapter (`wrangler.jsonc`, `open-next.config.ts`).

- `name` in `wrangler.jsonc` must match the Worker's name in the Cloudflare dashboard (currently `portfolio`), and so must the `WORKER_SELF_REFERENCE` service. If you rename the Worker, change both.
- In the Worker's **Settings → Build**, use:
  - Build command: `npx opennextjs-cloudflare build`
  - Deploy command: `npx wrangler deploy` (it hands off to `opennextjs-cloudflare deploy`)
- Optional: add `CONTACT_WEBHOOK_URL` as a **build** variable, since it's read at build time.
- Test locally with `npm run preview`, or deploy from your machine with `npm run deploy`.
- `cacheComponents` is off in `next.config.ts` because OpenNext doesn't support it yet; with it on, every page hangs on Workers.

## How the site is built

```
src/
  app/
    layout.tsx              Fonts, metadata, navbar, footer, skip link
    page.tsx                Homepage: puts the sections in order
    projects/[slug]/page.tsx  Case-study template (10 sections), prerendered for every project
    actions.ts              Contact form server action (validation, spam checks, delivery)
    opengraph-image.tsx     Generated 1200×630 social preview image
    icon.svg                Favicon (placeholder "JA" monogram)
    not-found.tsx           404 page
  components/
    Navbar.tsx              Sticky nav and accessible mobile menu (Escape closes it, aria-expanded)
    Hero.tsx, sections.tsx  Homepage sections
    ProjectCard.tsx, ProjectPreview.tsx, ArchitectureDiagram.tsx
    ContactForm.tsx, Contact.tsx, Footer.tsx, ui.tsx (shared bits)
  content/                  Everything you edit
```

- **Static by default.** Every page is prerendered at build time. The only server code is the contact-form action.
- **Diagrams are plain HTML/CSS.** They stay readable on mobile, where the layers stack vertically, and screen readers can read them.
- **Accessibility:** semantic landmarks, a skip link, visible focus rings, labelled form errors, focus moved to the form result, and `prefers-reduced-motion` respected.

## Checklist: what to supply or confirm

**Personal details** (in `src/content/site.ts`):

- [ ] `url`: your live site URL, after deploying
- [ ] `availability`: set `enabled: true` and edit the label only if you want to advertise it
- [ ] Favicon: replace `src/app/icon.svg` if you want your own mark

**Facts to confirm** (I wrote these from the repos, so check them):

- [x] Landscapers Growth is happy to be named (confirmed). To change it, edit `clients` in `site.ts`.
- [ ] Power dialer: "Deployed on Vercel" and the timeframe "Jul – Sep 2026"
- [ ] Appointment tracker: "Delivered to client" and "Nov 2026"
- [ ] The "Working with AI coding agents" panel says you review every change before committing. Keep it only if that's accurate.
- [ ] The dialer repo README says "Lead Sourcing Group". Change it to Landscapers Growth if that's wrong.
- [ ] Python is left out because nothing in the repos shows it. Add it to `skills.ts` if you use it.

**Images** (in `public/projects/`, with client data blurred or swapped for sample data):

- [x] Power dialer: setter queue and admin dashboard (`public/projects/dialer-*.png`, lead names and numbers blurred)
- [x] Appointment tracker: table and dashboard (`public/projects/tracker-*.png`, lead, company and setter details blurred)
- [ ] Demo projects: add screenshots once they're built
- [ ] Optional: a headshot for the About section (not wired up yet)

**Not connected or not yet working:**

- [ ] Contact form is in demo mode until `CONTACT_WEBHOOK_URL` is set
- [ ] No live demo or GitHub links. The client repos are private and the demo projects aren't built.
- [ ] The five demo projects are designs only. No code, no results.
- [ ] No measured results on any project. Add real ones with how they were measured, e.g. speed-to-lead from the dialer's call data.
- [ ] Unknown `/projects/<slug>` URLs show the 404 page (marked `noindex`) but return HTTP 200, because Next.js streams these pages. This doesn't matter for visitors.
