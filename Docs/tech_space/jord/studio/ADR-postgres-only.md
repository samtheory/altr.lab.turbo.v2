---
title: "ADR — Postgres-only product default"
description: "New Studio projects and recommended server primary use Postgres only; libSQL is legacy"
created: 2026-12-06
updated: 2026-12-06
tags:
  - tech-space
  - jord
  - studio
  - adr
  - postgres
  - jord-F0021
---

# ADR — Postgres-only product default

> Parent: [[../../../feature_list/Jord/todo/jord-F0021-projects-provisioning|jord-F0021]]. Control-plane store: [[ADR-control-plane-store]]. Status: **Accepted**.

## Context

Jord historically defaulted to `file:` libSQL for zero-config local boots and offered `libsql-file` / `libsql-turso` / `postgres` when registering Studio projects. The product direction is a Supabase-like BaaS on a VPS: multi-project Studio, shared rate-limit / LISTEN-NOTIFY, and apps connecting via API keys. Dual-dialect create paths doubled surface area (Docker, wizard, CI, docs) without unlocking that SaaS path.

## Decision

1. **Server primary (recommended):** `DATABASE_URL` is **Postgres** (`docker compose` in [`cloud/jord/docker-compose.yml`](../../../../cloud/jord/docker-compose.yml) or any hosted Postgres).
2. **New project engines (HTTP + Studio wizard):** **`postgres` only.** A Supabase database is registered the same way — `postgres://` / `postgresql://` URL — not a third dialect.
3. **libSQL / Turso / `file:`:** **Legacy.** `LibSqlAdapter` and existing `jord_projects` rows with libSQL engines keep working for open/data-plane. New create and connect-test APIs return `invalid_engine` for libSQL.
4. **Control plane:** Unchanged from [[ADR-control-plane-store]] — `jord_projects` stays on the server primary; no separate Studio-only database.

## Consequences

- Compose ships `JORD_MASTER_KEY`, `JORD_LEGACY_SECRET_ROLE=admin` (local smoke), host-mapped Postgres (`54329`), and `docker/02-project-dbs.sh` for `project_alpha` / `project_beta`. Connect-test runs inside `jord-server`, so compose targets use host `postgres` (not `localhost:54329`).
- A later card may remove `LibSqlAdapter` and file: CI jobs after operators migrate.
- First-boot “pick dialect” UI is out of scope; operators set `DATABASE_URL` via env / compose.

## Rejected

| Option | Why rejected |
|--------|----------------|
| Keep dual-engine parity for new features | Doubles every Studio v2 / SaaS card |
| Separate lightweight Studio DB | Already rejected in control-plane ADR |
| Treat Supabase as a distinct engine | Same Postgres wire protocol; confuses adapters |
