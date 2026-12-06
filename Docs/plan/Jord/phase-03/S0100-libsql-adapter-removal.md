---
title: "S0100 — remove LibSqlAdapter + file: primary (follow-up)"
description: "After operators migrate: drop libSQL create remnants, file: default, and dual-dialect CI where unused"
created: 2026-12-06
updated: 2026-12-06
tags:
  - plan
  - jord
  - phase-03
  - task
  - S0100
  - todo
---

# S0100 — remove LibSqlAdapter + file: primary

> **Status:** todo · **Depends on** [[done/S0099-postgres-only-product|S0099]] · Parent: [[../../../feature_list/Jord/todo/jord-F0021-projects-provisioning|jord-F0021]]

## Routing

| | |
|--|--|
| **Suggested agent** | mimir → sindri |
| **Companion skills** | `.agents/skills/graft/` |
| **Suggested model** | `gpt-5.6-sol-medium` |
| **Est. time** | **2–3 h** |
| **Parallel?** | **No** |

## Goal

Delete or quarantine legacy libSQL paths once no production `jord_projects` rows use `libsql-*` and no local boots rely on `file:./data/jord.db`.

## In scope

- Decide: hard-remove vs `JORD_ALLOW_LEGACY_LIBSQL=1` gate
- Drop file: as documented default; CI jobs that only exercise libSQL create
- Update dialects tech_space + mimir after code truth changes

## Out of scope

Hosted Turso as a paid product resurfacing · GraphQL

## Done when

- [ ] No new code paths create libSQL projects
- [ ] Adapter removal (or hard gate) + tests green on Postgres
- [ ] Docs/CI updated; proof pasted
