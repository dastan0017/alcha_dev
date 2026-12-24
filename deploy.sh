#!/usr/bin/env bash
#
# alcha.dev — production deploy. Run ON THE SERVER, from /opt/alcha.
#
#   ./deploy.sh              full deploy (pull, build, restart, verify)
#   ./deploy.sh --no-pull    skip git pull (deploy the working tree as-is)
#   ./deploy.sh --skip-build restart only, no image rebuild
#
# The site is static: its words and prices live in apps/web/src/content/site.ts,
# so a content change is a commit followed by this script.
#
# The same Caddy also serves TOMO Chat (chat.alcha.dev). This script only reloads
# its config, which drops no connections; it never restarts or recreates Caddy
# unless the container is missing or its compose definition changed.

set -euo pipefail

cd "$(dirname "$0")"

COMPOSE="docker compose -f docker-compose.prod.yml"
DO_PULL=1
DO_BUILD=1

for arg in "$@"; do
  case "$arg" in
    --no-pull)    DO_PULL=0 ;;
    --skip-build) DO_BUILD=0 ;;
    *) echo "unknown flag: $arg" >&2; exit 2 ;;
  esac
done

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31mFAILED: %s\033[0m\n' "$*" >&2; exit 1; }

[ -f .env ] || fail ".env not found in $(pwd). Copy .env.example and fill it in."

# Parse .env literally — do NOT `source` it: a value containing '&' or spaces
# would be read by bash as shell syntax.
load_env() {
  local line key val
  while IFS= read -r line || [ -n "$line" ]; do
    case "$line" in ''|\#*) continue ;; esac
    [ "${line#*=}" = "$line" ] && continue
    key=${line%%=*}
    val=${line#*=}
    case "$val" in
      \"*\") val=${val#\"}; val=${val%\"} ;;
      \'*\') val=${val#\'}; val=${val%\'} ;;
    esac
    export "$key=$val"
  done < "$1"
}
load_env ./.env

[ -n "${NEXT_PUBLIC_SITE_URL:-}" ] || fail "NEXT_PUBLIC_SITE_URL is empty in .env"

# ---------------------------------------------------------------- 1. get code --
if [ "$DO_PULL" = 1 ]; then
  log "Pulling latest code"
  git pull --ff-only
fi
git --no-pager log --oneline -1

# ------------------------------------------------------------------- 2. build --
if [ "$DO_BUILD" = 1 ]; then
  log "Building the web image"
  docker build -f apps/web/Dockerfile -t alcha-web:latest \
    --build-arg NEXT_PUBLIC_SITE_URL="$NEXT_PUBLIC_SITE_URL" \
    --build-arg NEXT_PUBLIC_GA_ID="${NEXT_PUBLIC_GA_ID:-}" \
    --build-arg NEXT_PUBLIC_YANDEX_METRIKA_ID="${NEXT_PUBLIC_YANDEX_METRIKA_ID:-}" \
    --build-arg NEXT_PUBLIC_GSC_VERIFICATION="${NEXT_PUBLIC_GSC_VERIFICATION:-}" \
    --build-arg NEXT_PUBLIC_YANDEX_VERIFICATION="${NEXT_PUBLIC_YANDEX_VERIFICATION:-}" \
    . || fail "web image build failed"
fi

# ---------------------------------------------------------------- 3. bring up --
log "Checking the Caddy config before anything restarts"
docker run --rm -v "$(pwd)/deploy:/etc/caddy:ro" caddy:2-alpine \
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null \
  || fail "deploy/Caddyfile is invalid — nothing was restarted"

log "Starting web and Caddy"
$COMPOSE up -d web caddy

log "Waiting for web to report healthy"
for i in $(seq 1 60); do
  status=$(docker inspect -f '{{.State.Health.Status}}' alcha_web 2>/dev/null || echo starting)
  [ "$status" = healthy ] && break
  [ "$i" = 60 ] && { $COMPOSE logs --tail=40 web; fail "web never became healthy"; }
  sleep 2
done
echo "web is healthy."

log "Reloading the Caddy config"
docker exec alcha_caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile \
  || fail "Caddy reload failed — it keeps serving the previous config"

# ------------------------------------------------------------------ 4. verify --
log "Service status"
$COMPOSE ps

log "Public endpoints"
for u in "$NEXT_PUBLIC_SITE_URL" "$NEXT_PUBLIC_SITE_URL/en" "https://www.alcha.dev" \
  "$NEXT_PUBLIC_SITE_URL/sitemap.xml" "$NEXT_PUBLIC_SITE_URL/favicon.ico" \
  "$NEXT_PUBLIC_SITE_URL/manifest.webmanifest" "$NEXT_PUBLIC_SITE_URL/brand/logo-512.png" \
  "https://chat.alcha.dev"; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$u" || echo 000)
  printf '  %-44s %s\n' "$u" "$code"
done

log "Deploy complete"
