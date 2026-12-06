# Jord Postgres-only architecture

Interactive diagram: [jord-postgres.html](./jord-postgres.html)

## Decision

libSQL is **not** required for Studio + SaaS/VPS use. Product default:

- **Primary** `DATABASE_URL` → Postgres (compose / VPS)
- **New projects** → `postgres` engine only (Docker PG, self-hosted, or Supabase URL)
- **Control plane** → `jord_projects` on the server primary (no separate Studio DB)
- **libSQL** → legacy adapters only; not offered in the New project wizard

## Topology

Product apps and jord-studio talk to jord-server. The server keeps control-plane metadata on primary Postgres and opens each registered project Postgres (including Supabase) via `X-Jord-Project`.
