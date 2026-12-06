---
title: "plan/Jord/phase-03/done — completed task cards"
description: "Archived phase-03 cards after Done-when + proof. Queue index stays in ../README"
created: 2026-11-01
updated: 2026-12-06
tags:
  - plan
  - jord
  - phase-03
  - done
---

# phase-03 / done

Completed single-task cards. Active queue: [[../README]].

| Id | Title | Done |
|----|-------|------|
| [[S0034-health-probes\|S0034]] | `/health/live` + `/health/ready` | 2026-10-29 |
| [[S0035-structured-json-logs\|S0035]] | Structured JSON request logs | 2026-10-29 |
| [[S0036-shared-rate-limit-idempotency\|S0036]] | Shared PG rate limit + idempotency | 2026-10-29 |
| [[S0037-listen-seq-fanout\|S0037]] | LISTEN/NOTIFY fan-out + shared watermark | 2026-10-29 |
| [[S0038-pg-write-concurrency\|S0038]] | `JORD_PG_WRITE_CONCURRENCY` | 2026-11-01 |
| [[S0039-otel-traces\|S0039]] | OpenTelemetry traces + metrics | 2026-11-01 |
| [[S0040-backup-restore-drill\|S0040]] | Backup + restore drill | 2026-11-01 |
| [[S0041-dockerfile-deploy\|S0041]] | Dockerfile + deploy recipe | 2026-11-01 |
| [[S0042-control-plane-store-adr\|S0042]] | Control-plane store + ADR + secret port | 2026-11-01 |
| [[S0043-project-registry-api\|S0043]] | Project registry API + keys + connect test | 2026-11-01 |
| [[S0044-new-project-wizard\|S0044]] | Projects list + New project wizard | 2026-11-01 |
| [[S0045-project-scoped-routes\|S0045]] | `/p/[project]` scoping + switcher | 2026-11-01 |
| [[S0046-three-pane-shell\|S0046]] | Three-pane Studio shell + nav contextual | 2026-11-01 |
| [[S0047-contextual-sidebar\|S0047]] | Contextual sidebar per section | 2026-11-01 |
| [[S0048-right-inspector\|S0048]] | Right inspector drawer + deep links | 2026-11-01 |
| [[S0049-schema-scoped-introspection\|S0049]] | Schema-scoped introspection / DDL / table API | 2026-11-01 |
| [[S0050-schema-picker-ui\|S0050]] | Schema picker + scoped table list (Data sidebar) | 2026-11-01 |
| [[S0051-workspace-tabs\|S0051]] | Workspace tab bar (one tab per table) | 2026-11-02 |
| [[S0052-type-registry\|S0052]] | Dialect type registry + introspection model | 2026-11-02 |
| [[S0053-column-settings\|S0053]] | Column settings + server-side validation | 2026-11-02 |
| [[S0054-id-strategies\|S0054]] | Generated id strategies | 2026-11-02 |
| [[S0055-fk-relationship-editor\|S0055]] | FK / relationship editor (cross-schema) | 2026-11-02 |
| [[S0056-grid-column-ops\|S0056]] | DataGrid column ops + filters + saved views | 2026-11-02 |
| [[S0057-row-ops-pagination\|S0057]] | Row ops, bulk delete, fetch-more paging, 10k virtualization | 2026-11-02 |
| [[S0058-inline-edit-live-sync\|S0058]] | Inline double-click edit + optimistic write + live merge | 2026-11-02 |
| [[S0059-policies-apis-drawers\|S0059]] | Per-table Policies + APIs inspector drawers | 2026-11-02 |
| [[S0060-table-relationships-view\|S0060]] | Per-table relationships view (incoming / outgoing) | 2026-11-02 |
| [[S0061-erd-canvas\|S0061]] | ERD canvas (pan, zoom, drag, relations) | 2026-11-02 |
| [[S0062-canvas-layout\|S0062]] | Canvas layout persistence, auto-layout, FK drag, export | 2026-11-02 |
| [[S0063-monaco-sql-editor\|S0063]] | Monaco SQL editor + project-scoped completion | 2026-11-02 |
| [[S0064-query-tabs-history\|S0064]] | Query tabs, saved queries, audit history | 2026-11-02 |
| [[S0065-results-explain-cancel\|S0065]] | Results grid, export, explain, cancel | 2026-11-02 |
| [[S0066-bucket-registry\|S0066]] | `jord_buckets` registry + per-bucket provider resolution | 2026-11-02 |
| [[S0067-bucket-config-api\|S0067]] | Bucket config API + encrypted credentials + test | 2026-11-02 |
| [[S0068-storage-studio-ui\|S0068]] | Bucket wizard, object browser, settings | 2026-11-03 |
| [[S0069-auth-settings-store\|S0069]] | Auth settings store + config API | 2026-11-03 |
| [[S0070-auth-console-users\|S0070]] | Auth console shell + Users (create/invite, metadata, ban, delete, revoke) | 2026-11-03 |
| [[S0071-auth-console-sections\|S0071]] | Providers, URL config, JWT key/claims, rate limits | 2026-11-03 |
| [[S0072-email-templates\|S0072]] | Email templates + test send (console mailer until S0073) | 2026-11-03 |
| [[S0073-mailer-port\|S0073]] | Real `MailerPort` (console \| Resend \| SES) | 2026-11-03 |
| [[S0074-magic-link\|S0074]] | Magic-link sign-in (single-use, rate-limited, allowlisted) | 2026-11-03 |
| [[S0075-oauth-provider\|S0075]] | One OAuth provider (Google, state + PKCE, linking policy) | 2026-11-03 |
| [[S0076-sessions-claims\|S0076]] | Sessions list/revoke + `sid` enforcement + cleanup job | 2026-11-03 |
| [[S0079-keyset-pagination\|S0079]] | Keyset pagination (HMAC cursor, total order) | 2026-11-03 |
| [[S0081-multipart-uploads\|S0081]] | Multipart + resumable uploads (local + S3 presign) | 2026-11-03 |
| [[S0083-presence-broadcast\|S0083]] | Presence + broadcast, policy-gated join | 2026-11-03 |
| [[S0078-fk-embeds\|S0078]] | FK embeds with per-table policy parity | 2026-11-03 |
| [[S0082-image-transforms\|S0082]] | Image transforms (pure JS, worker thread, DB-marked derivatives) | 2026-11-03 |
| [[S0087-gen-types-cli\|S0087]] | `jord gen types` (in `@altr/jord-client`) | 2026-11-03 |
| [[S0094-dependency-audit-ci\|S0094]] | Dependency audit in CI (9 open findings) | 2026-11-03 |
| [[S0080-bulk-upsert-rpc\|S0080]] | Bulk upsert (per-row savepoints) + RPC (exposure-gated) | 2026-11-03 |
| [[S0084-realtime-app-endpoint\|S0084]] | Realtime app endpoint (publishable key, snapshot + deltas) | 2026-11-03 |
| [[S0088-typed-client-builder\|S0088]] | Typed table builder in `@altr/jord-client` | 2026-11-03 |
| [[S0093-key-rotation-runbook\|S0093]] | Key rotation (JWT, blob HMAC, project keys) + runbook | 2026-11-03 |
| [[S0095-project-stats-endpoint\|S0095]] | Project stats endpoint | 2026-11-03 |
| [[S0077-policy-tester\|S0077]] | Policy tester ("run as user"): endpoint + Studio panel | 2026-11-03 |
| [[S0085-realtime-reconnect\|S0085]] | Realtime client: reconnect, resume, resync | 2026-11-03 |
| [[S0086-live-toggle-snippet\|S0086]] | Live toggle, realtime stats, client snippets | 2026-11-03 |
| [[S0089-react-bindings\|S0089]] | `@altr/jord-react` (provider, query, live hooks) | 2026-11-03 |
| [[S0096-dashboard-ui\|S0096]] | Project dashboard UI | 2026-11-03 |
| [[S0090-functions-worker-pool\|S0090]] | Functions worker pool + timeout/memory caps | 2026-11-11 |
| [[S0091-functions-client-logs\|S0091]] | Functions principal-bound client + invocation logs | 2026-11-11 |
| [[S0097-project-data-plane\|S0097]] | Per-project data-plane fan-out (`X-Jord-Project`) | 2026-11-25 |
| [[S0098-project-realtime-plane\|S0098]] | Per-project realtime / outbox plane | 2026-11-25 |
| [[S0099-postgres-only-product\|S0099]] | Postgres-only create + compose operator path | 2026-12-06 |
