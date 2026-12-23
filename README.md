# ChatPilot

AI-powered live chat backend for websites. Drop a widget on any site and let visitors chat with your team or an AI assistant in real time.

Built with Laravel 12, PostgreSQL, Redis, and Laravel Reverb for WebSocket support.

## Features

- **Multi-site support** — Manage multiple websites from a single installation
- **AI auto-reply** — Pluggable AI providers (Gemini, OpenAI, Claude) respond when admins are offline
- **Real-time messaging** — WebSocket-powered via Laravel Reverb (typing indicators, instant delivery)
- **Auto-translation** — Messages translated between admin and visitor languages via Google Translate
- **Admin presence** — Real-time online/offline status with heartbeat; AI only responds when every admin of the site is offline
- **Ending and rating** — Visitors can end a conversation and rate it from 1 to 5; admins see the rating in the panel
- **Admin panel** — Built-in SPA at `/admin` with Alpine.js (dashboard, conversations, sites)
- **Schema-driven settings** — Add new site settings without code changes
- **Rate limiting** — Per-site message throttling, per-client conversation limits, and a per-site cap on AI requests
- **Usage tracking** — Token counts, response times, and error logs for every AI call
- **Role-based access** — Super admin and admin roles with middleware-protected endpoints
- **Test suite** — Feature and unit tests covering all endpoints and services

## Architecture

```
┌─────────────┐     ┌─────────┐     ┌──────────┐
│  Widget JS  │────▶│  Nginx  │────▶│  Laravel  │
└─────────────┘     └─────────┘     └────┬─────┘
                                         │
                    ┌────────────────┬────┴────┬──────────────┐
                    ▼                ▼         ▼              ▼
              ┌──────────┐   ┌───────────┐  ┌───────┐  ┌──────────┐
              │ PostgreSQL│   │   Redis   │  │Reverb │  │  Queue   │
              │          │   │  (cache/  │  │(WS)   │  │ Worker   │
              │          │   │   queue)  │  │       │  │          │
              └──────────┘   └───────────┘  └───────┘  └────┬─────┘
                                                            │
                                                     ┌──────┴──────┐
                                                     │  AI Provider │
                                                     │ Gemini/GPT  │
                                                     └─────────────┘
```

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | Laravel 12, PHP 8.4+ (Docker images and CI use 8.5) |
| Database | PostgreSQL 16 |
| Cache / Queue | Redis 7 |
| WebSocket | Laravel Reverb |
| Auth | Laravel Sanctum (token-based) |
| AI Providers | Google Gemini, OpenAI, Anthropic Claude (pluggable) |
| Translation | Google Cloud Translation when `GOOGLE_TRANSLATE_API_KEY` is set, otherwise the free, unofficial `stichoza/google-translate-php` client |
| Admin Frontend | Alpine.js + Tailwind CSS |
| Containerization | Docker Compose |
| Testing | PHPUnit 11, SQLite in-memory |

## Quick Start

### Prerequisites

- Docker & Docker Compose
- A Gemini or OpenAI API key (optional, for AI features)

### Setup

```bash
# Clone the repository
git clone <repo-url> ChatPilot && cd ChatPilot

# Copy environment file
cp .env.example .env

# Build, start, and initialize the dev stack
./deploy-dev.sh

# If you update frontend assets manually, rebuild them
# Node.js 22 is required for Vite 7
npm run build

# Verify
curl http://localhost:8080/api/health
# → {"status":"ok","version":"1.0.0"}
```

`deploy-dev.sh` uses the correct development compose files, installs Composer dependencies, generates the app key, runs migrations/seeds, and verifies the health endpoint.

### Services

| Service | Port | Description |
|---------|------|-------------|
| Nginx | `8080` | HTTP API gateway |
| PostgreSQL | `5432` | Primary database |
| Redis | `6379` | Queue broker & cache |
| Reverb | `9090` | WebSocket server |
| `queue` | — | Worker for broadcasts and translations (`default`, `translations`) |
| `queue-ai` | — | Worker for AI responses (`ai`), so a slow provider does not delay the rest |

## API Reference

Base URL: `http://localhost:8080/api`

### Health Check

```
GET /health → {"status":"ok","version":"1.0.0"}
```

### Error Envelope

API errors return a stable envelope:

```json
{
  "error": "validation_failed",
  "code": "CP-REQ-001",
  "message": "The email field is required."
}
```

`error` is machine-friendly category, `code` is the stable application error code.

### Widget API

Used by the chat widget embedded on customer websites. Authenticated via `X-Site-Key` header.

A site key only works in browsers on the site's own domain. The `domain` field of a site takes one or more comma-separated domains (`example.com, localhost`); subdomains are included. Other origins get `403 origin_not_allowed`. The check is skipped when `APP_ENV=local`, and for requests without an `Origin` header (server-side clients), so it does not replace the rate limits.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/v1/site/config` | Get widget configuration |
| `POST` | `/v1/conversations` | Start a new conversation |
| `GET` | `/v1/conversations/{id}/messages` | Get message history |
| `POST` | `/v1/conversations/{id}/messages` | Send a visitor message |
| `POST` | `/v1/conversations/{id}/heartbeat` | Mark visitor online (30s TTL, the widget calls it every 10s) |
| `POST` | `/v1/conversations/{id}/offline` | Mark visitor offline |
| `POST` | `/v1/conversations/{id}/end` | End the conversation at the visitor's request |
| `POST` | `/v1/conversations/{id}/rating` | Rate an ended conversation (`rating`: 1–5, 5 is most satisfied) |
| `POST` | `/v1/conversations/{id}/broadcasting/auth` | Authorize the private WebSocket channel of this conversation |

**Required headers:**
```
X-Site-Key: sk_your_site_api_key
X-Visitor-Token: token_from_create_conversation    # all /v1/conversations/{id}/... endpoints
```

### Admin Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/v1/auth/login` | Login, returns Bearer token |
| `GET` | `/v1/auth/user` | Get current user (includes `role`) |
| `POST` | `/v1/auth/logout` | Invalidate token |
| `PATCH` | `/v1/auth/password` | Change own password (`current_password`, `password`, `password_confirmation`); logs out other sessions |
| `POST` | `/v1/admin/broadcasting/auth` | Authorize a private WebSocket channel |

### Admin Conversations

All endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/v1/admin/conversations` | List conversations (`?status=active&search=john`) |
| `GET` | `/v1/admin/conversations/{id}` | Conversation detail with messages |
| `PATCH` | `/v1/admin/conversations/{id}` | Update status (`active` / `closed` / `archived`) |
| `POST` | `/v1/admin/conversations/{id}/messages` | Send message as admin |
| `POST` | `/v1/admin/conversations/{id}/read` | Mark visitor messages as read |

### Admin Sites

Super admin only.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/v1/admin/sites` | List all sites |
| `GET` | `/v1/admin/sites/settings-schema` | Get dynamic settings schema |
| `POST` | `/v1/admin/sites` | Create a new site |
| `PATCH` | `/v1/admin/sites/{id}` | Update site settings |
| `POST` | `/v1/admin/sites/{id}/regenerate-key` | Regenerate API key |

### Admin Presence

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/v1/admin/presence/heartbeat` | Mark admin online (30s TTL, the panel calls it every 10s) |
| `POST` | `/v1/admin/presence/offline` | Mark admin offline (on logout/tab close); the site stays online while another admin is |

### Admin User Management (Super Admin Only)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/v1/admin/users` | List all users |
| `POST` | `/v1/admin/users` | Create a new user (`role`: `admin` or `super_admin`) |
| `PATCH` | `/v1/admin/users/{id}/password` | Reset another user's password (`password`); logs them out everywhere |
| `DELETE` | `/v1/admin/users/{id}` | Delete a user (cannot delete self) |

### Admin Analytics

Super admin only.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/v1/admin/stats?period=7d` | Dashboard statistics (`7d`, `30d`, `90d`) |

**Stats response includes:** total conversations, total messages, AI message count, average AI response time, conversations-by-day chart data, 5xx error rate, queue job failure rate, and `ratings`: average with the previous period, distribution, trend (per day, per week for `90d`), share of ended chats that were rated, and ratings per visitor. Visitors have no account, so they are grouped by the name they typed, per site.

## AI Providers

ChatPilot supports multiple AI providers through a pluggable interface. Each site can have its own provider and API key.

### Supported Providers

| Provider | Default Model | Config Value |
|----------|---------------|-------------|
| Google Gemini | gemini-2.5-flash-lite | `gemini` |
| OpenAI | gpt-4o-mini | `openai` |
| Anthropic Claude | claude-opus-5-6 (set `CLAUDE_MODEL` to change it) | `claude` |
| None (manual only) | — | `none` |

### Configuring AI for a Site

```bash
curl -X PATCH http://localhost:8080/api/v1/admin/sites/{site_id} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "ai_provider": "gemini",
    "ai_api_key": "your-gemini-api-key",
    "ai_system_prompt": "You are a helpful support assistant. Be concise and friendly."
  }'
```

### How AI Responses Work

```
Visitor sends message
  → MessageObserver detects new visitor message
  → Dispatches TranslateMessage job (visitor → admin language)
  → Checks: AI provider configured? respond_when_offline enabled? Admin offline?
  → Dispatches ProcessAiResponse job to the `ai` queue in Redis
  → Queue worker picks up the job
    → Broadcasts "AI is typing..." indicator
    → Builds conversation history (last 10 messages)
    → Calls AI provider API with message + history + system prompt
    → Saves AI response as message (sender_type: "ai")
    → Broadcasts message via WebSocket
    → Logs token usage and response time to ai_logs table
  → On 429/5xx: retries up to 3 times
  → On final failure: sends fallback message + logs error

Admin sends message
  → MessageObserver detects new admin message
  → Dispatches TranslateMessage job (admin → visitor language)
```

### Adding a New Provider

1. Create a class implementing `AiProviderInterface`:

```php
// app/Services/Ai/MistralProvider.php
class MistralProvider implements AiProviderInterface
{
    public function __construct(private string $apiKey, private string $model = 'your-model') {}

    public function chat(string $message, array $history, string $systemPrompt): array
    {
        // Call the API and return:
        return [
            'text'              => $responseText,
            'prompt_tokens'     => $inputTokens,
            'completion_tokens' => $outputTokens,
            'model'             => $this->model,
        ];
    }
}
```

2. Register it in `config/chatpilot.php`:

```php
'providers' => [
    'gemini'  => GeminiProvider::class,
    'openai'  => OpenAiProvider::class,
    'claude'  => ClaudeProvider::class,
    'mistral' => MistralProvider::class,  // ← add this
],
```

That's it. The provider is immediately available via the admin API.

## Real-time Events

ChatPilot uses Laravel Reverb for WebSocket broadcasting on three channel families.

### Conversation Channel (private): `conversation.{id}`

Open to the visitor who owns the conversation and to admins of its site.

| Event | Payload | Trigger |
|-------|---------|---------|
| `MessageSent` | `{message: {...}}` | Any new message (visitor, admin, or AI) |
| `MessageTranslated` | `{message_id, translations}` | Translation ready for a message |
| `TypingStarted` | `{sender_type: "ai"\|"admin"\|"visitor"}` | Someone started typing |
| `MessageRead` | `{read_at: "ISO8601"}` | Admin marks messages as read |
| `VisitorStatusChanged` | `{visitor_online: bool}` | Visitor goes online/offline |
| `ConversationUpdated` | `{conversation_id, status, rating}` | Conversation is closed (by an admin or the visitor), reopened, archived or rated |

### Admin Channel (private): `admin.site.{siteId}`

Open to admins of the site.

| Event | Payload | Trigger |
|-------|---------|---------|
| `NewConversation` | `{site_id}` | Visitor starts a new conversation (clients reload the list from the API) |

### Site Channel (public): `site.{siteId}`

| Event | Payload | Trigger |
|-------|---------|---------|
| `AdminStatusChanged` | `{online: bool}` | The site goes online/offline |

Anyone can listen to this channel, so never send conversation data to it.

### Connecting

Private channels need permission from the API: admins get it from `/v1/admin/broadcasting/auth` with their Bearer token (see `resources/js/echo.js`), visitors from `/v1/conversations/{id}/broadcasting/auth` with their site key and visitor token (see `src/websocket.js` in the ChatPilotWidget project).

```javascript
Echo.private(`conversation.${conversationId}`)
  .listen('MessageSent', (e) => appendMessage(e.message))
  .listen('MessageTranslated', (e) => updateTranslation(e.message_id, e.translations))
  .listen('TypingStarted', (e) => showTypingIndicator(e.sender_type));
```

## Auto-Translation

Messages are automatically translated between admin and visitor languages using Google Translate. Set `GOOGLE_TRANSLATE_API_KEY` to use the official Cloud Translation API (billed by Google). Without it an unofficial free client is used, which Google can block or change at any time.

- **Visitor messages** are translated to the admin's language (`site.settings.language`, default: `en`)
- **Admin messages** are translated to the visitor's language (`conversation.metadata.language`)
- Translations are stored in the `translations` JSON column — the original text is never overwritten
- Only languages in the allowlist are translated (configured in `config/chatpilot.php`):

```php
'translation' => [
    'allowed_languages' => ['en', 'nl', 'de', 'fr', 'es', 'pt', 'tr', 'zh', 'ja', 'ko', 'ar', 'ru', 'hi'],
],
```

Translation runs asynchronously via the `TranslateMessage` queue job. When complete, a `MessageTranslated` event is broadcast so the widget/admin panel can update in real time. Missing translations are queued again when a conversation is opened, but a failed one is not retried for 10 minutes.

## Schema-Driven Settings

Site settings are defined in `config/chatpilot.php` and validated automatically. Add a new field to the schema — it appears in the API with no migrations or code changes.

```php
// config/chatpilot.php → settings_schema
'widget' => [
    'label'  => 'Widget Appearance',
    'fields' => [
        'theme'    => ['type' => 'select',  'default' => 'light',        'options' => ['light', 'dark']],
        'position' => ['type' => 'select',  'default' => 'bottom-right', 'options' => ['bottom-right', 'bottom-left']],
        'greeting' => ['type' => 'text',    'default' => 'Hi! How can we help you?'],
    ],
],
'ai' => [
    'label'  => 'AI Behavior',
    'fields' => [
        'respond_when_offline' => ['type' => 'boolean', 'default' => true],
    ],
],
```

The frontend fetches the schema via `GET /v1/admin/sites/settings-schema` and renders forms dynamically.

## Project Structure

```
app/
├── Console/
│   └── Commands/
│       ├── CreateAdminCommand.php   # php artisan chatpilot:create-admin
│       └── ResetPasswordCommand.php # php artisan chatpilot:reset-password
├── Events/                          # WebSocket broadcast events
│   ├── AdminStatusChanged.php       # Admin online/offline status
│   ├── ConversationUpdated.php      # Closed, reopened, archived or rated
│   ├── MessageRead.php
│   ├── MessageSent.php
│   ├── MessageTranslated.php        # Translation ready notification
│   ├── NewConversation.php          # New visitor conversation
│   └── TypingStarted.php
├── Http/
│   ├── Controllers/Api/V1/
│   │   ├── Admin/                   # Admin panel endpoints
│   │   │   ├── AuthController.php
│   │   │   ├── ConversationController.php
│   │   │   ├── PresenceController.php   # Admin online heartbeat
│   │   │   ├── SiteController.php
│   │   │   ├── StatsController.php
│   │   │   └── UserController.php     # User management (super admin)
│   │   └── Widget/                  # Chat widget endpoints
│   │       ├── BroadcastAuthController.php # Private channel permission for visitors
│   │       ├── ConfigController.php
│   │       ├── ConversationController.php
│   │       └── MessageController.php
│   └── Middleware/
│       ├── EnsureSuperAdmin.php       # Role-based access control
│       ├── RateLimitChat.php
│       ├── ValidateSiteKey.php
│       └── ValidateVisitorToken.php
├── Jobs/
│   ├── ProcessAiResponse.php        # Async AI response generation
│   └── TranslateMessage.php         # Async message translation
├── Models/
│   ├── AiLog.php                    # AI usage tracking
│   ├── Conversation.php
│   ├── Message.php
│   ├── Site.php
│   └── User.php
├── Observers/
│   └── MessageObserver.php          # Triggers AI + translation on messages
├── Support/
│   └── AdminPresence.php            # Redis-backed admin online status
└── Services/
    ├── AiService.php                # Provider factory & history builder
    ├── SettingsValidator.php         # Dynamic validation from schema
    └── Ai/
        ├── AiProviderInterface.php
        ├── ClaudeProvider.php
        ├── GeminiProvider.php
        └── OpenAiProvider.php

resources/js/admin/                  # Admin SPA (Alpine.js)
├── app.js                           # Main Alpine application
├── api.js                           # API client
├── components/layout.js             # Layout component
└── pages/
    ├── login.js
    ├── dashboard.js
    ├── conversations.js
    └── sites.js

config/
└── chatpilot.php                    # Providers, rate limits, settings schema, translation

docker/
├── nginx/
│   ├── default.conf               # Development nginx config
│   └── prod.conf                  # Production nginx config (Cloudflare)
└── php/
    ├── Dockerfile                 # Development Dockerfile
    └── Dockerfile.prod            # Production Dockerfile (multi-stage)

tests/
├── Feature/
│   ├── Auth/                      # Login, logout, user tests
│   ├── Widget/                    # Config, conversation, message tests
│   ├── Admin/                     # Conversations, sites, stats, presence, user management tests
│   └── HealthTest.php
└── Unit/
    ├── Jobs/                      # TranslateMessage tests
    ├── Middleware/                 # EnsureSuperAdmin tests
    ├── Services/                  # AiService, SettingsValidator tests
    └── Observers/                 # MessageObserver tests
```

## Environment Variables

```bash
# Application
APP_KEY=                             # Generated by php artisan key:generate
APP_URL=http://localhost:8080

# Database
DB_CONNECTION=pgsql
DB_HOST=postgres
DB_DATABASE=chatpilot
DB_USERNAME=chatpilot
DB_PASSWORD=secret

# Queue & Cache
QUEUE_CONNECTION=redis
CACHE_STORE=redis
REDIS_HOST=redis

# WebSocket
BROADCAST_CONNECTION=reverb
REVERB_HOST=reverb
REVERB_PORT=9090

# AI (optional — can also be configured per site via the admin API)
CHATPILOT_DEFAULT_AI_PROVIDER=none   # gemini, openai, claude, or none
CHATPILOT_DEFAULT_AI_KEY=            # fallback API key if site has none
GEMINI_API_KEY=                      # for app-level Gemini access
CLAUDE_API_KEY=                      # for app-level Claude access
CLAUDE_MODEL=claude-opus-5-6

# Translation (optional)
GOOGLE_TRANSLATE_API_KEY=            # official Cloud Translation API; empty = free, unofficial client

# Network
NGINX_BIND=127.0.0.1                 # host address nginx listens on; 0.0.0.0 opens it to the network

# Limits and sessions (optional)
CHATPILOT_CONVERSATIONS_PER_MINUTE=5 # new conversations per client IP and site (raise for load tests)
CHATPILOT_CONVERSATIONS_PER_HOUR=30
SANCTUM_EXPIRATION=10080             # admin login lifetime in minutes (7 days)

# Observability (optional)
SENTRY_DSN=                          # enables Sentry capture when sentry-laravel is installed
CHATPILOT_ALERT_WEBHOOK_URL=         # webhook for critical alerts (queue failures, unhandled 5xx)
```

## Admin Panel

ChatPilot includes a built-in admin panel at `/admin`, built with Alpine.js and Tailwind CSS.

**Pages:**
- **Login** — Email/password authentication
- **Dashboard** — Conversation stats, message counts, AI usage, visitor satisfaction (7d/30d/90d)
- **Conversations** — Real-time messaging with visitors, translation support, search & filters
- **Sites** — Site CRUD, AI provider config, widget settings, API key management, embed snippet

Access it at `http://localhost:8080/admin` (development) or `https://your-domain/admin` (production).

## User Roles

ChatPilot has two user roles:

| Role | Description | Can manage users? |
|------|-------------|-------------------|
| `super_admin` | Full access. Created via artisan command. | Yes |
| `admin` | Conversation management only. Created by super admin. | No |

### Initial Setup (First Super Admin)

```bash
# Interactive mode
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app php artisan chatpilot:create-admin

# Non-interactive
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app php artisan chatpilot:create-admin \
  --name="Admin" --email="admin@example.com" --password="secret123"
```

### Managing Users via API (Super Admin)

```bash
# List all users
curl http://localhost:8080/api/v1/admin/users \
  -H "Authorization: Bearer <super_admin_token>"

# Create a new admin
curl -X POST http://localhost:8080/api/v1/admin/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <super_admin_token>" \
  -d '{"name":"John","email":"john@example.com","password":"secret123","role":"admin"}'

# Delete a user
curl -X DELETE http://localhost:8080/api/v1/admin/users/{user_id} \
  -H "Authorization: Bearer <super_admin_token>"

# Reset a password (at least 8 characters)
curl -X PATCH http://localhost:8080/api/v1/admin/users/{user_id}/password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <super_admin_token>" \
  -d '{"password":"new-password"}'
```

### Passwords

Everyone can change their own password with "Change password" in the admin panel, and super admins can reset the password of other users on the Users page. There is no reset by e-mail. A super admin who is locked out can be reset on the server (asks for the password when `--password` is left out):

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec app php artisan chatpilot:reset-password admin@example.com
```

### Via Database Seeder

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app php artisan db:seed
# Creates super admin: admin@chatpilot.com / password
```

## Production Deployment

### Prerequisites

- Docker & Docker Compose on the production server
- A domain or subdomain (e.g., `chatpilot.sezginyurdakul.com`)
- Cloudflare Tunnel (or any reverse proxy) pointing to the server

### Setup

```bash
# Clone and enter the project
git clone <repo-url> ChatPilot && cd ChatPilot

# Create production .env from example
cp .env.example .env

# Edit .env — set these at minimum:
#   COMPOSE_PROJECT_NAME=chatpilot_prod
#   PHP_DOCKERFILE=docker/php/Dockerfile.prod
#   NGINX_CONF=prod.conf
#   NGINX_PORT=8090
#   POSTGRES_PORT=5433
#   POSTGRES_VOLUME_NAME=chatpilot_postgres_data
#   DB_PASSWORD=<strong-password>
#   APP_URL=https://your-domain.com
#   REVERB_APP_KEY=chatpilot-reverb-key (public; the widget uses this value unless you pass wsKey to init)
#   REVERB_APP_SECRET=<random-string>   (deploy.sh stops if this is still the example value)
#   VITE_REVERB_APP_KEY=<same as REVERB_APP_KEY>, VITE_REVERB_HOST=your-domain.com,
#   VITE_REVERB_PORT=443, VITE_REVERB_SCHEME=https
nano .env

# Deploy (builds, starts containers, runs migrations)
./deploy.sh

# Verify
curl http://localhost:8090/api/health
# → {"status":"ok","version":"1.0.0"}
```

Production PostgreSQL is bound to `127.0.0.1:5433`, not all network interfaces. Containers access it internally via `postgres:5432`, while host-machine access uses `localhost:5433`.

### Production Services

| Service | Port | Description |
|---------|------|-------------|
| Nginx | `localhost:8090` | HTTP gateway (Cloudflare Tunnel target); host-local unless `NGINX_BIND` is changed |
| PHP-FPM | — | Laravel application |
| PostgreSQL | `localhost:5433` | Database (host-local only, persistent external volume) |
| Redis | `6379` | Queue, cache, sessions |
| Reverb | `9090` | WebSocket server |
| `queue` | — | Broadcasts and translations |
| `queue-ai` | — | AI responses |

### Cloudflare Tunnel

1. Go to Cloudflare Dashboard → Zero Trust → Tunnels
2. Add a public hostname to your existing tunnel:
   - Subdomain: `chatpilot`, Domain: `sezginyurdakul.com`
   - Service: `http://localhost:8090`
3. Save — `https://chatpilot.sezginyurdakul.com` is now live

### Useful Commands

```bash
# View logs
docker compose -f docker-compose.yml -f docker-compose.prod.yml logs -f

# Restart all services
docker compose -f docker-compose.yml -f docker-compose.prod.yml restart

# Run migrations
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec app php artisan migrate --force

# Open tinker
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec app php artisan tinker

# Rebuild (after code changes)
docker compose -f docker-compose.yml -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### Production Runbook: DB Password Rotation

Use this runbook whenever you rotate `DB_PASSWORD` in production:

- [docs/db-password-rotation.md](docs/db-password-rotation.md)

This keeps `.env` and PostgreSQL user credentials in sync and prevents:

- `SQLSTATE[08006] [7] ... password authentication failed for user "chatpilot"`

### Widget Integration

After deploying, embed the widget on any website:

```html
<script src="https://chatpilot.sezginyurdakul.com/chatpilot-widget.js"></script>
<script>
  ChatPilotWidget.init({
    siteKey: 'sk_your_site_api_key',
    apiUrl: 'https://chatpilot.sezginyurdakul.com'
  });
</script>
```

Get the site key from the admin panel at `/admin#sites`. The domain of the page must be in the site's `domain` field. To try the live widget on your own machine, add `localhost` to it.

### Development Notes

- Do not use `./deploy.sh` in development. That script is for production and uses `docker-compose.prod.yml`.
- Use `./deploy-dev.sh` for local development.
- If `/admin` fails with a missing Vite manifest, run `npm run build` to generate `public/build/manifest.json`.
- The published widget file lives at `public/chatpilot-widget.js`. If widget source changes are built in the separate `ChatPilotWidget` project, copy the built output into this file before deploying.

## Testing

```bash
# Check code style
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app vendor/bin/pint --test

# Run all tests safely (isolated test container + SQLite in-memory)
docker compose -f docker-compose.yml -f docker-compose.test.yml run --rm test

# Run a specific test file
docker compose -f docker-compose.yml -f docker-compose.test.yml run --rm test php artisan test --filter=LoginTest

# Run only unit or feature tests
docker compose -f docker-compose.yml -f docker-compose.test.yml run --rm test php artisan test --testsuite=Unit
docker compose -f docker-compose.yml -f docker-compose.test.yml run --rm test php artisan test --testsuite=Feature
```

Do not run tests with `docker compose exec app php artisan test` on live/dev data. Use the dedicated `test` service above.

CI runs both style checks and the full PHPUnit suite on every push and pull request via GitHub Actions (`.github/workflows/ci.yml`).

Tests use SQLite in-memory database with `RefreshDatabase` trait. The suite includes:
- **Feature tests:** Auth (login, logout, user), Widget API, Admin Conversations, Admin Sites, Admin Stats, Admin Presence, Admin User Management, Passwords, Channel Authorization, Health
- **Unit tests:** AiService, ClaudeProvider, ProcessAiResponse, SettingsValidator, MessageObserver, TranslateMessage, EnsureSuperAdmin

## Postman Collection

Import the included files into Postman for interactive API testing:

- `ChatPilot.postman_collection.json` — 24 endpoints with auto-tests
- `ChatPilot.postman_environment.json` — Local environment with auto-populated variables

**Quick start:** Run **Login** → **List Sites** → all variables auto-populate. Then test any endpoint.

## License

MIT
