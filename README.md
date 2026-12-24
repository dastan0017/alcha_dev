<p align="center">
  <a href="https://alcha.dev"><img src="apps/web/public/brand/logo-512.png" width="72" alt="alcha.dev logo"></a>
</p>

<h1 align="center">alcha.dev</h1>

<p align="center">
  The website of <b>Alcha Dev</b>, an IT company in Bishkek, Kyrgyzstan,<br>
  that builds websites, CRM systems and mobile apps for businesses.
</p>

<p align="center">
  <a href="https://alcha.dev"><b>alcha.dev</b></a> ·
  <a href="https://alcha.dev/en">English version</a>
</p>

![alcha.dev homepage on desktop](docs/screenshots/website-desktop.png)

## What it is

One Next.js 15 app in [`apps/web`](apps/web), written for business owners who do not know IT: the main idea first, headings of about five words, one short sentence under each, and a picture for every point.

- Russian lives at the root and English under [`/en`](https://alcha.dev/en). Every page has hreflang, a canonical URL and a sitemap entry.
- Every page is prerendered. There is no database, API or admin panel.
- Two project pages, [`/works/chaban`](https://alcha.dev/works/chaban) and [`/works/kit-store`](https://alcha.dev/works/kit-store), share one layout: three facts, the cover, what changed, what is inside, and the technology in plain words.
- Structured data: `WebSite`, `ProfessionalService` (with an offer catalog), `Person`, `BreadcrumbList` and `CreativeWork`.

## Changing the text or prices

Everything a visitor reads is in one file: [`apps/web/src/content/site.ts`](apps/web/src/content/site.ts), with a Russian and an English object of the same shape. Edit it, commit, and deploy.

Two things must stay as they are, because Meta Business Verification compares them with the registration certificate:

- the legal name, ИНН and address in [`apps/web/src/lib/legal.ts`](apps/web/src/lib/legal.ts), shown in the footer;
- the «Продукты» link to chat.alcha.dev and the ownership line on the TOMO Chat card.

## Run it locally

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The site opens at http://localhost:3000. Node 20.9+ and pnpm 9 are required.

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Deploy

Production is one Hetzner server running Docker Compose: Caddy (HTTPS, the only public ports) in front of the Next.js container.

```bash
ssh root@<server>
cd /opt/alcha && ./deploy.sh
```

The script pulls the code, builds the image, restarts the site and reloads the Caddy config. The same Caddy also serves TOMO Chat at chat.alcha.dev, whose containers join this project's `alcha_internal` network; keep the `chat*` blocks in [`deploy/Caddyfile`](deploy/Caddyfile).

## History

Until December 2026 this repository also held an admin panel with a visual editor, a NestJS API and a PostgreSQL database. They were removed when the site was simplified; the code is in the git history before the commit that removed `apps/api` and `apps/crm`.
