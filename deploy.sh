#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$APP_DIR"

COMPOSE_FILES=(-f docker-compose.yml -f docker-compose.prod.yml)

echo "[1/6] Pull latest code"
git pull --ff-only

# The example secret is in the repository, so anyone could publish fake chat events with it.
EXAMPLE_REVERB_SECRET="chatpilot-reverb-secret"
if grep -qE "^REVERB_APP_SECRET=[\"']?(${EXAMPLE_REVERB_SECRET})?[\"']?[[:space:]]*$" .env; then
  echo "ERROR: REVERB_APP_SECRET in .env is empty or still the example value." >&2
  echo "Set every REVERB_APP_SECRET line to a new value, for example: openssl rand -hex 32" >&2
  exit 1
fi

echo "[2/6] Build and start containers"
docker compose "${COMPOSE_FILES[@]}" up -d --build
# git pull replaces the mounted nginx config file; recreate nginx so it reads the new one
docker compose "${COMPOSE_FILES[@]}" up -d --no-deps --force-recreate nginx

# The app container caches its config before it takes requests. Never clear or rebuild caches in a
# running container: requests that arrive in between fail.
echo "[3/6] Wait for the app"
wait_for_app() {
  curl -fsS --retry 60 --retry-delay 1 --retry-max-time 60 --retry-all-errors \
    "http://localhost:${NGINX_PORT:-8090}/api/health" >/dev/null 2>&1
}
if ! wait_for_app; then
  echo "ERROR: the app does not answer. Check: docker compose ${COMPOSE_FILES[*]} logs app nginx" >&2
  exit 1
fi

echo "[4/6] Sync public assets into shared volume"
docker compose "${COMPOSE_FILES[@]}" cp public/chatpilot-widget.js app:/var/www/html/public/chatpilot-widget.js

echo "[5/6] Run database migrations"
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan migrate --force

echo "[6/6] Health check"
curl -fsS "http://localhost:${NGINX_PORT:-8090}/api/health" >/dev/null
echo "Deploy OK"
