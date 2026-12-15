# GrowthX Arabia — Next.js staging application

This is the proposed Next.js application, isolated under `/next-app` so the existing production application and its root deployment configuration remain untouched during migration.

## Local development

```bash
cd next-app
npm install
npm run dev
```

## Vercel staging setup

1. Import the existing GitHub repository `iamseo6/GrowthX-Arabia` into Vercel if it is not already connected.
2. Create a separate Vercel project for staging (do not repoint the current production project).
3. Set the Vercel project Root Directory to `next-app`.
4. Set the staging project production branch to `staging/nextjs-vercel-migration`.
5. Use the default Next.js build settings; build command `npm run build` and output directory managed by Next.js.
6. Do not add `growthxarabia.com` or `www.growthxarabia.com` to the staging project. Use the generated Vercel preview/staging URL.
7. Add the two custom domains to the eventual production Vercel project only after the replacement passes QA and DNS records have been inspected.

## Infrastructure guardrails

- Cloudflare remains registrar (if applicable), authoritative DNS and edge-security provider.
- Vercel remains the only production website host.
- Do not use Cloudflare Pages or migrate the app to Workers.
- Do not change DNS or email records during staging.
- Keep Vercel records DNS-only initially if Cloudflare proxy compatibility has not been proven.
- Preserve MX, SPF, DKIM, DMARC and all existing verification records.

## Migration note

The existing root application is React + Vite + Express and contains authentication, admin functions and database-backed lead/contact endpoints. This Next.js front-end is a staging foundation, not a claim that those backend capabilities have already been migrated. Before production cutover, migrate and test these features, configure secure environment variables and verify all existing routes, data and integrations.
