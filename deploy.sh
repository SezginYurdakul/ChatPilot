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

echo "[3/6] Sync public assets into shared volume"
docker compose "${COMPOSE_FILES[@]}" cp public/chatpilot-widget.js app:/var/www/html/public/chatpilot-widget.js

echo "[4/6] Run database migrations"
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan migrate --force

echo "[5/6] Refresh caches (app + queues)"
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan optimize:clear --except=cache
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan config:cache
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan route:cache
docker compose "${COMPOSE_FILES[@]}" exec -T app php artisan view:cache
for worker in queue queue-ai; do
  docker compose "${COMPOSE_FILES[@]}" exec -T "$worker" php artisan config:clear
  docker compose "${COMPOSE_FILES[@]}" exec -T "$worker" php artisan config:cache
done
docker compose "${COMPOSE_FILES[@]}" restart queue queue-ai

echo "[6/6] Health check"
curl -fsS "http://localhost:${NGINX_PORT:-8090}/api/health" >/dev/null
echo "Deploy OK"

