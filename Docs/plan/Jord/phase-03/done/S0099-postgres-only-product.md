---
title: "S0099 — Postgres-only product default (wizard + HTTP create)"
description: "New Studio projects accept postgres only; compose ships master key + smoke DBs; ADR + docs"
created: 2026-12-06
updated: 2026-12-06
tags:
  - plan
  - jord
  - phase-03
  - task
  - S0099
  - done
  - postgres-only
---

# S0099 — Postgres-only product default

> **Status:** **done** 2026-12-06 · **Phase:** [[../README]] · Parent: [[../../../../feature_list/Jord/todo/jord-F0021-projects-provisioning|jord-F0021]] · ADR: [[../../../../tech_space/jord/studio/ADR-postgres-only]]

## Routing

| | |
|--|--|
| **Suggested agent** | mimir → saga (ADR) · apollo (Studio form) · sindri (registry) · docs_man |
| **Companion skills** | `.agents/skills/architecture-decision-records/` · `.cursor/skills/docs-man/` |
| **Suggested model** | `composer-2.5` |
| **Est. time** | **1.5–2 h** |
| **Parallel?** | **No** |

## Goal

Lock Jord as Postgres-first for SaaS/VPS: HTTP create/test and Studio New project accept **postgres only**; document compose operator path with two project DBs; leave `LibSqlAdapter` for legacy rows.

## In scope

- `parseEngine` / Studio wizard → `postgres` only
- Compose: `JORD_MASTER_KEY`, host port `54329`, `project_alpha` / `project_beta`
- ADR + tech_space + mimir hard constraints
- Archify architecture diagram under `.archify/architecture-jord-postgres-*`

## Out of scope

Full `LibSqlAdapter` removal · dropping file: CI jobs → [[S0100-libsql-adapter-removal|S0100]]

## Done when

- [x] Create/test reject libSQL with `invalid_engine`
- [x] Studio form defaults to Postgres; no libSQL options on create
- [x] Registry unit tests pass (70 project-related tests)
- [x] ADR + studio/dialects/mimir docs updated
- [x] Archify HTML delivered

## Proof

| Date | Command | Result |
|------|---------|--------|
| 2026-12-06 | `npx vitest run src/projects/projects.test.ts … app-endpoint.test.ts` (in `cloud/jord`) | **70 passed** |
| 2026-12-06 | `npx tsc --noEmit` (`apps/jord-studio`) | exit 0 |
| 2026-12-06 | Archify finalize architecture | validate/deliver/check/browser-check **pass** |
| 2026-12-06 | `docker compose -f cloud/jord/docker-compose.yml up --build -d` | `jord-pg` + `jord-server` **healthy** |
| 2026-12-06 | Live API: libSQL test → 400; create `alpha`+`beta` → 201; `X-Jord-Project` schema for both → `public` | **pass** |

Recipe + smoke script: [[../../../../tech_space/jord/studio/README#postgres-only-operator-path|studio README]] · `cloud/jord/scripts/smoke-postgres-projects.ps1`.
