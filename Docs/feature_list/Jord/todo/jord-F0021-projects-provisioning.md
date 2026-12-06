---
title: "jord-F0021 — projects & provisioning"
feature_id: jord-F0021
description: "Studio Projects surface: define a project, pick libSQL/libSQL-Turso/Postgres, set credentials and keys at create time"
created: 2026-10-28
updated: 2026-12-06
tags:
  - feature
  - jord
  - todo
  - jord-F0021
  - studio
  - projects
  - S0043
  - S0044
  - postgres-only
---

# jord-F0021 — projects & provisioning

> **Status:** todo · **Id:** `jord-F0021` · Index: [[../INDEX]] · As-built today: [[../../../tech_space/jord/studio/README]] · Product ADR: [[../../../tech_space/jord/studio/ADR-postgres-only]]

## What

Studio becomes **multi-project**. A new **Projects** area lists projects and has a **New project** page. Each project owns one database connection and one credential set; every existing Studio screen is scoped to the active project instead of the single `JORD_SERVER_URL` database.

### New project form

| Field | Notes |
|-------|-------|
| Name / slug | Slug is immutable after create (used in routes, keys, realtime channels) |
| Engine | **`postgres` only** (product default 2026-12-06). Legacy rows may still show `libsql-file` / `libsql-turso` |
| Target | `postgres://host:port/db` or `postgresql://…` (Docker, VPS, or **Supabase**) |
| TLS mode | disable / require / verify-full |
| DB user | Postgres role |
| **DB password** | Set at create; write-only field, never echoed back |
| Publishable key | Generated at create — client-safe, header-scoped |
| **Secret key** | Generated at create, shown **once**, stored server-side only |
| API barrier key | Generated at create — rate-limit / origin barrier in front of the generated API |
| Notes / region | Free text |

Create flow: validate → **test connect** → write control-plane record → generate keys → baseline the project (`jord_tracked_tables` / audit tables as configured) → land on [[jord-F0022-project-dashboard|the project dashboard]].

### Project scoping

- Routes: `/p/[project]/…` (nav keeps its current shape once inside a project).
- Active project in session cookie; project switcher in the header.
- Existing invariants hold: **no connection secret or `data/jord.db` handle ever reaches the browser**; reveal/rotate go through an audited server route.
- Archive ≠ delete: archiving hides a project and revokes its keys; it never drops the database.

## Acceptance

1. A project can be created with engine **postgres** (local compose DB or Supabase URL) and opened from the switcher. libSQL create attempts return `invalid_engine`.
2. DB password and secret key are set at create, never returned in list/detail JSON, and are rotatable with an audit row.
3. Two projects keep separate tables, keys, policies, and realtime channels in the same Studio session.
4. Connect-test failure surfaces the engine error and does not write a half-created project.

## Overlap

| Id | Change |
|----|--------|
| [[../done/jord-F0012-studio\|jord-F0012]] | Studio today is one database from env; this adds the project layer |
| [[../done/jord-F0002-dialects\|jord-F0002]] | Reuses the existing dialect/connection logic; don't fork a second connector |
| [[../done/jord-F0005-auth\|jord-F0005]] | Studio session/roles gate every project route |

## Open questions — settled in S0042

ADR: [[../../../tech_space/jord/studio/ADR-control-plane-store]].

- **Control-plane store** — `jord_projects` / `jord_project_keys` on the **server primary** `DATABASE_URL` (not inside project targets; not a separate control-plane file in v1).
- **Create-vs-register** — **register + test** only; hosted provisioning stays out.
- **Secret-at-rest** — AES-256-GCM + `JORD_MASTER_KEY`; missing key fails when the secret port is used.

## Out of scope

Billing · per-project team RBAC · hosted provider APIs (Turso/Neon) · database deletion · cross-project queries.

## Plan tasks

| Task | Est. | Status |
|------|------|--------|
| [[../../../plan/Jord/phase-03/done/S0042-control-plane-store-adr\|S0042]] — control-plane store + ADR | 2–3 h | **done** 2026-11-01 |
| [[../../../plan/Jord/phase-03/done/S0043-project-registry-api\|S0043]] — project registry API + keys | 2.5–3 h | **done** 2026-11-01 |
| [[../../../plan/Jord/phase-03/done/S0044-new-project-wizard\|S0044]] — New project wizard | 2.5–3 h | **done** 2026-11-01 |
| [[../../../plan/Jord/phase-03/done/S0045-project-scoped-routes\|S0045]] — /p/[project] scoping + switcher | 2.5–3 h | **done** 2026-11-01 |
| [[../../../plan/Jord/phase-03/done/S0097-project-data-plane\|S0097]] — per-project data-plane fan-out | 2–3 h | **done** 2026-11-25 |
| [[../../../plan/Jord/phase-03/done/S0099-postgres-only-product\|S0099]] — Postgres-only product default | 1.5–2 h | **done** 2026-12-06 |
| [[../../../plan/Jord/phase-03/S0100-libsql-adapter-removal\|S0100]] — LibSqlAdapter removal | 2–3 h | todo |

Queue: [[../../../plan/Jord/phase-03/README]].

**Acceptance note (2026-11-25):** S0097 closes the S0045 gap — registered project targets are live data planes for Studio schema/tables/SQL. Realtime bus isolation across projects is still shared on the primary (S0084).

**Acceptance note (2026-12-06):** S0099 — HTTP/Studio create is Postgres-only; compose documents two project DBs; libSQL create rejected.
