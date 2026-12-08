# CLAUDE.md — GrowthX Arabia (growthxarabia.com)

Standing instructions for any Claude session working on this repo or project. Read this first. If something here conflicts with what GQ says in the current conversation, GQ wins, then update this file.

---

## 1. What this is

**growthxarabia.com** is the GCC-facing arm of IAMSEO Digital: an AI-first growth agency for Saudi Arabia, UAE, Qatar, Kuwait, Bahrain and Oman. The site is a **flagship portfolio property**. It has to look, perform and rank like the best work we would ship for a paying client.

- **Owner:** GQ, founder of IAMSEO Digital / GrowthX Arabia (London, Ontario). Sign off correspondence as **GQ**.
- **Positioning:** SEO, GEO/LLMO, AEO, paid media, marketing automation (n8n, Make), CRM ecosystems (GoHighLevel, HubSpot), AI chatbots/agents.
- **Differentiator:** early mover on GEO / LLMO / AEO (getting cited in ChatGPT, Claude, Gemini, Perplexity, Grok, Google AI Overviews), not just classic SEO.
- **Languages:** English + Arabic, full RTL. Real localization, never machine-translated filler.

## 2. North Star

When the rebuild launches, three things must be true:

1. **It looks like the best agency site in the GCC.** Not "good for a freelancer."
2. **It ranks and gets cited.** Top 3 for priority clusters within 6 months of launch; cited in AI answers for GEO/LLMO queries in a GCC context.
3. **It converts.** Tight lead capture, clean attribution into HubSpot.

Everything else is detail.

---

## 3. Current state of this repo (as of Dec 2026)

This repo still holds the **legacy Replit build**. Treat it as source material, not the target architecture.

| Area | Legacy (in repo now) | Target |
|---|---|---|
| Framework | React 18 + Vite SPA, Wouter router (`client/`) | **Next.js (App Router), latest stable** |
| Backend | Express + Passport sessions (`server/`) | Next.js route handlers / server actions |
| DB | PostgreSQL + Drizzle (`shared/schema.ts`) | Keep Drizzle + Postgres only if needed (e.g. Neon via Vercel); leads go to HubSpot first |
| Email | Resend | Resend (keep) |
| Hosting | Replit, then a failed Cloudflare Workers attempt (`wrangler.jsonc`) | **Vercel** |
| DNS / registrar | — | **Cloudflare** (DNS only; hosting stays on Vercel) |
| i18n | React context + localStorage toggle (not crawlable per language) | Locale-prefixed routes `/en/…`, `/ar/…` with hreflang |
| Static HTML | Root `*.html`, `blog/`, `services/` duplicates | Migrate content into Next.js, 301 every old URL |

**Lesson learned:** the Express backend was incompatible with the Cloudflare Workers runtime. Do not route app code through Workers again. Any tech choice that drifts from the Vercel stack gets raised before we build on it.

**Content worth carrying forward** (rewrite and upgrade, don't copy blindly):
- 8 service pages (`client/src/lib/services-data.ts`, `services/*.html`): workflow automation, AI chatbots, CRM automation, data analytics, AI SEO, AI Google Ads, AI local SEO, AI social scheduling.
- Blog posts (`client/src/lib/blog-data.ts`, `blog/*.html`).
- 10 case studies, testimonials, FAQ, 4-step lead funnel at `/get-started`, exit-intent popup.
- Admin dashboard for leads/contacts/newsletter (replace with HubSpot views unless GQ wants it kept).

**Do not delete legacy code** until the Next.js build is live and redirects are verified. Old URLs must keep their equity.

---

## 4. Target stack and engineering rules

- **Next.js App Router** on Vercel, TypeScript strict, Tailwind CSS, shadcn/ui where it helps.
- **Rendering:** static for marketing pages, ISR for blog/case studies. No client-only rendering of indexable content.
- **i18n:** `next-intl` (or native App Router i18n). Every page exists at `/en/…` and `/ar/…`, `<html lang dir>` set server-side, logical CSS properties (`ms-`, `me-`, `start`, `end`) so RTL is free.
- **Core Web Vitals (non-negotiable):** LCP < 1.5s, CLS < 0.05, INP < 200ms on mobile. `next/image`, `next/font`, no layout-shifting embeds, minimal client JS.
- **Accessibility:** WCAG 2.2 AA. Semantic HTML, visible focus, contrast checked on the dark theme.
- **Lead capture:** forms post to HubSpot (Forms API or CRM objects) with UTM + referrer + locale captured. Resend for notification email. WhatsApp CTA for GCC.
- **Analytics:** GA4 + GSC + Bing Webmaster from day one; server-side events where it matters.
- **Secrets:** env vars in Vercel only. Never commit `.env`, keys, or personal emails.
- **Git:** work on feature branches, open draft PRs, never push straight to `main`.

---

## 5. SEO / GEO / AEO requirements (bake into every template)

**Technical SEO**
- Unique title (≤ 60 chars) and meta description (≤ 155) per page and locale.
- One H1, clean H2/H3 hierarchy, descriptive URLs (English slugs; Arabic pages under `/ar/` with matching slugs unless a localized slug clearly wins).
- `hreflang` for `en`, `ar`, and `x-default`; self-referencing canonicals.
- Separate EN/AR XML sitemaps, `robots.txt`, Open Graph + Twitter cards, generated OG images.
- 301 redirect map for every legacy URL before launch.

**Structured data (JSON-LD)**
- Site-wide: `Organization` (with `sameAs`), `WebSite`.
- Per template: `Service`, `FAQPage`, `BreadcrumbList`, `Article`/`BlogPosting` with real author `Person`, `CaseStudy` as `Article` + results.
- Validate with Google Rich Results Test before merging.

**GEO / LLMO / AEO**
- Lead each page with a direct, quotable answer (40–60 words) to the page's core question.
- Clear entity definitions: who GrowthX Arabia is, where it operates, what it does, proof. Consistent naming everywhere.
- Methodology and About pages written to be cited: specific numbers, named frameworks, dated facts.
- FAQ blocks with real buyer questions, in both languages.
- Allow reputable AI crawlers in `robots.txt` (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) unless GQ says otherwise. Consider `llms.txt`.
- Track AI visibility for priority prompts across ChatGPT, Claude, Gemini, Perplexity, Grok.

**White-hat only.** No PBNs, link schemes, cloaking, doorway pages, fake reviews or scaled AI spam. Sustainable, defensible SEO.

---

## 6. Design direction

Reference concept: `knowledge/01-design/growthx-arabia-v1-preview.html` in project files.

- **Palette:** deep ink background (`#0B0E14`, `#11151D`, `#1A1F2B`), warm sand text (`#F5F1E8`), gold accent (`#E8B86D` / `#F5CD82`).
- **Type:** Fraunces (display serif), Inter (UI/body), IBM Plex Sans Arabic (Arabic). Load via `next/font`, subset, `display: swap`.
- **Feel:** premium, operator-grade, restrained motion. Related to IAMSEO Digital's visual language but distinct.
- Design RTL and LTR together, never RTL as an afterthought.
- Flag anything that reads generic, template-y or "AI-flavored."

---

## 7. Content and voice

- **Voice:** confident, technical, results-oriented. Write like an operator, not a brochure.
- **Banned:** "synergy," "thought leader," "innovative solutions," "unlock," "elevate," "in today's fast-paced world," and similar filler.
- **Pillars:** GEO/LLMO, AEO, GCC Local SEO, Marketing Automation, CRM Build-outs. 8–12 cluster articles per pillar.
- **Arabic:** localized by intent for Gulf audiences (MSA, Gulf-appropriate terms, local examples, SAR/AED pricing context). Never auto-translate and ship.
- **Proof:** case studies with real numbers. Never invent stats, clients or testimonials; use clearly marked placeholders until GQ supplies real data.
- **Sourcing:** any claim about search volume, rankings, competitor data or AI visibility must cite the tool and date (e.g. "Ahrefs, 2026-12-08").

---

## 8. Project phases

1. **Audit & strategy:** technical audit of the live site, AI visibility baseline, competitor positioning (GCC agencies + global GEO players), EN/AR keyword clusters, content gaps vs top 3 competitors.
2. **Design system:** wireframes → hi-fi, tokens, component library, RTL/LTR.
3. **Development:** Next.js build per section 4.
4. **On-page SEO:** per section 5.
5. **Content:** pillars, clusters, case studies, Arabic localization.
6. **AI visibility:** entity work, citation-ready pages, LLM tracking.
7. **Launch & monitoring:** pre-launch checklist (redirects, GSC, GA4, Bing, GEO baseline), then 30/60/90-day reporting on rankings, AI citations, traffic and conversions.

---

## 9. Tools and skills — use them without asking

| Task | Use |
|---|---|
| Site / technical audit | `searchfit-seo:seo-audit`, `searchfit-seo:technical-seo`, repo skill `audit-website` |
| Keywords, clusters, SERP intel | Ahrefs MCP, Semrush MCP, `nimble:seo-intel`, `searchfit-seo:keyword-clustering` |
| AI visibility | `searchfit-seo:ai-visibility`, `seo-aeo-geo-strategy`, Ahrefs Brand Radar |
| Content strategy and briefs | `searchfit-seo:content-strategy`, `searchfit-seo:content-brief` |
| On-page, schema, internal links | `searchfit-seo:on-page-seo`, `searchfit-seo:schema-markup`, `searchfit-seo:internal-linking`, `searchfit-seo:broken-links` |
| EN → AR localization | `searchfit-seo:content-translation` |
| Competitors | `nimble:competitor-intel`, `nimble:competitor-positioning`, `nimble:company-deep-dive` |
| Frontend / UI | repo skills `frontend-design`, `ui-ux-pro-max`, `web-design-guidelines`; Figma MCP |
| Copy | repo skill `copywriting`, `brand-voice` skills |
| Deploys, logs, domains | Vercel MCP |
| Leads / CRM | HubSpot MCP |
| Visual assets | Canva, Adobe, Figma |

If a needed tool isn't connected (e.g. Notion, Google Search Console direct access), say so and tell GQ exactly what to connect.

---

## 10. How to work with GQ

- **Deliverables, not lectures.** Lead with the artifact or the answer. Skip preambles.
- **Run multi-step work end to end** and report at the end. Pause only for ambiguity or anything destructive/irreversible (production deploys, DNS changes, deleting content, sending email).
- **Propose a path and proceed** when scope is unclear; GQ will redirect.
- **Voice-to-text input:** read intent over literal wording.
- **Good / Better / Best** format for pricing, tiers or options.
- **Editable templates** with clear placeholder fields where useful.
- **Push back** when something hurts long-term SEO, reads generic, or drifts off the Vercel stack.
- **Be honest.** If something is broken, unverified or a guess, say so plainly.

---

## 11. Folder conventions (project files / docs)

```
/audits/      SEO audits, AI visibility baselines, competitor reports
/strategy/    keyword clusters, content plans, positioning
/design/      wireframes, brand system, component specs
/content/en/  English copy, briefs, drafts
/content/ar/  Arabic localized content
/dev/         schema templates, configs, technical specs
/tracking/    rank reports, AI visibility logs, Core Web Vitals
/launch/      pre-launch checklist, redirect map, GSC/GA4 setup
```

## 12. Definition of done (any page or feature)

- [ ] EN and AR versions exist, RTL checked on mobile and desktop
- [ ] Title, meta, H1, canonical, hreflang, OG set
- [ ] JSON-LD present and validated
- [ ] Lighthouse mobile ≥ 95 performance, 100 SEO, CWV targets met
- [ ] Internal links in and out; no broken links
- [ ] Forms tested end to end into HubSpot
- [ ] No placeholder stats or copy left unmarked
