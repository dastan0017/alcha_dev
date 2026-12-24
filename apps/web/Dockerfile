# syntax=docker/dockerfile:1
#
# @alcha/web — Next.js 15, every page prerendered from src/content/site.ts.
# Built from the REPO ROOT:
#   docker build -f apps/web/Dockerfile -t alcha-web .
#
# NEXT_PUBLIC_* are INLINED INTO THE BUNDLE AT BUILD TIME. They are build args,
# not runtime env: changing the site URL or an analytics id means rebuilding the
# image, and a `docker compose up -d` with new env does nothing.
#
# devDependencies stay in the runtime image on purpose: `next start` re-executes
# next.config.ts through its TypeScript loader, which requires `typescript` and
# `dotenv` to be resolvable. A --prod prune makes the container fail at BOOT.

FROM node:22-bookworm-slim AS base
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/* \
 && corepack enable && corepack prepare pnpm@9.15.4 --activate
WORKDIR /app

# ---------------------------------------------------------------- dependencies --
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc tsconfig.base.json turbo.json ./
COPY apps/web/package.json apps/web/
# Installed inside the Linux image so the correct @next/swc-linux-* and
# @img/sharp-linux-* binaries are fetched. Copying host node_modules from a Mac
# yields "Could not load the sharp module".
RUN pnpm install --frozen-lockfile

# --------------------------------------------------------------------- builder --
FROM deps AS builder
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_ID=""
ARG NEXT_PUBLIC_YANDEX_METRIKA_ID=""
ARG NEXT_PUBLIC_GSC_VERIFICATION=""
ARG NEXT_PUBLIC_YANDEX_VERIFICATION=""
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    NEXT_PUBLIC_YANDEX_METRIKA_ID=$NEXT_PUBLIC_YANDEX_METRIKA_ID \
    NEXT_PUBLIC_GSC_VERIFICATION=$NEXT_PUBLIC_GSC_VERIFICATION \
    NEXT_PUBLIC_YANDEX_VERIFICATION=$NEXT_PUBLIC_YANDEX_VERIFICATION \
    NODE_ENV=production

COPY apps/web apps/web
# Node heap is capped so a large build GCs instead of being OOM-killed on a small box.
RUN NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @alcha/web build

# --------------------------------------------------------------------- runtime --
FROM base AS runtime
ENV NODE_ENV=production
COPY --from=builder /app /app
WORKDIR /app/apps/web

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

EXPOSE 3000
# `next start -p 3000` — the port is hardcoded in the package script, so a PORT
# env var on this service would be ignored. Caddy must target 3000.
CMD ["pnpm", "start"]
