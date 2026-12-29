# weai-solutions-web

Public homepage for **WEAI.solutions** — the missing execution layer between AI
intelligence and the real economy.

## Site structure

The public site has six pages — **Foundation · Capabilities · Ops · Workforce ·
Payments · Platforms** — and **Contact** as the button on the right. This repository is
the public facade only: product facts live as typed content records in `src/content/`
and pages import them. An unconfirmed fact is omitted, never guessed. A slot that is not
finished is shown with its state, `in development` or `pending`, and leads to Contact.
The **Ops guide** on every page is a signpost with fixed words; there is no model behind
it. `/contact` keeps the place for a conversation with Ops. The former form is not shown;
its route `/api/contact` and `CONTACT_WEBHOOK_URL` stay until the Owner decides.

## Stack

- [Next.js](https://nextjs.org) 15 (App Router) · React 19 · TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deployment

Deployed on Vercel from the `main` branch. See
[`docs/deployment/vercel.md`](docs/deployment/vercel.md) for project settings and
domain-wiring instructions. The only environment variable is `CONTACT_WEBHOOK_URL`
(Vercel only, see `.env.example`); the site builds and runs without it.

## Project structure

```
docs/public-copy-rules.md                   Six rules for what the public site may say
src/content/landing.ts                      Centralized landing copy (single source)
src/app/                                     App Router entry (layout, page, styles)
src/components/                              Homepage UI sections + intake bridge
```

## Scope & copy rules

This is the public facade only. Six rules in [`docs/public-copy-rules.md`](docs/public-copy-rules.md):
pain points not mechanisms · progress by confirmed public version only · nothing claimed as
running unless it is · product names public, codenames private · no business attribution
without Owner ruling · no commercial surfaces, AI chat or analytics.
