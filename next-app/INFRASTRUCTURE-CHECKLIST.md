# Production infrastructure and cutover checklist

## Current staging state
- [x] Create isolated Git branch from `main`.
- [x] Keep existing production branch and root application untouched.
- [x] Add a Next.js application under `next-app/`.
- [x] Add SEO metadata, Organization JSON-LD, robots, sitemap and `llms.txt`.
- [x] Add CI build workflow for the staging branch.
- [ ] Create a separate Vercel staging project connected to this repository.
- [ ] Set Vercel staging Root Directory to `next-app` and branch to `staging/nextjs-vercel-migration`.
- [ ] Run the Vercel preview build and resolve all build/runtime issues.
- [ ] Migrate and test current backend, authentication, admin, database, forms, integrations and every retained route.

## Before production Vercel setup
1. Inspect the existing Vercel account and projects; identify the current production project and its deployment branch.
2. Add `growthxarabia.com` and `www.growthxarabia.com` to the intended production project and retrieve the exact DNS instructions Vercel returns.
3. Inspect the complete Cloudflare DNS zone before editing. Record all A, AAAA, CNAME, MX, TXT, CAA and verification records.
4. Preserve mail routing and authentication records, including MX, SPF, DKIM and DMARC, plus all existing ownership verifications.
5. Do not change authoritative nameservers. Cloudflare remains authoritative DNS.
6. Apply only the exact Vercel-required web records. Start with DNS-only unless proxy compatibility is deliberately tested.
7. Verify Vercel ownership, certificate issuance, apex and `www` resolution, canonical redirect and application routes before cutover.

## Cloudflare edge and AI readiness
- Enable AI Crawl Control and review crawler analytics and policy settings.
- Review robots.txt and crawler access rules; do not block legitimate search or AI retrieval crawlers by accident.
- Enable Markdown for Agents only after confirming plan availability and ensuring web requests traverse Cloudflare proxy.
- Test `Accept: text/markdown` against representative pages. Require HTTP 200, `text/markdown`, correct metadata/frontmatter, accurate main content, preserved canonical context and JSON-LD handling, `Vary: Accept`, and correct cache behavior.
- Cloudflare documents that conversion may omit JSON-LD under content limits; test actual responses rather than assume preservation.
- Set Content Signals deliberately. Do not signal permission for AI training or reuse unless the business has explicitly chosen that policy.
- Test TLS end-to-end, redirect behavior, cookies, authentication, API routes, webhooks, client IP handling and cache bypass rules before enabling proxying on production host records.

## Cutover gates
- [ ] All existing URL paths inventoried and redirects mapped.
- [ ] Existing data and integrations migrated and verified.
- [ ] Forms submit to a secured backend and deliver notifications reliably.
- [ ] Authentication and admin routes pass security tests.
- [ ] SEO crawl, metadata, canonicals, structured data and sitemap QA complete.
- [ ] Mobile accessibility, Core Web Vitals and cross-browser QA complete.
- [ ] Preview build and production build pass.
- [ ] Rollback deployment identified and documented.
- [ ] Owner approves production cutover.

No production DNS change is authorized by this checklist. Staging is isolated until all gates are met.
