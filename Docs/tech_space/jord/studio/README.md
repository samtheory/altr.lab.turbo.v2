---
title: "Jord Studio"
description: "Next.js control plane: BFF, session cookie, Apolyx-only UI; S0042–S0071 projects + shell + DataGrid tables + policies/APIs + relations + ERD + Monaco SQL + storage buckets + auth console (users, providers, URLs, JWT, limits)"
created: 2026-10-24
updated: 2026-12-06
tags:
  - tech-space
  - jord
  - studio
---

# Jord Studio

> Who: anyone changing `apps/jord-studio`. Product intent: [[../../../feature_list/Jord/done/jord-F0012-studio]] · multi-project [[../../../feature_list/Jord/todo/jord-F0021-projects-provisioning|jord-F0021]]. Server behavior lives in the other categories — this note is only the control plane.

## Why

Operators need tables, jobs, APIs, and files without a SQL shell and without the browser opening `data/jord.db`. The app is a proxy plus screens.

## What

| Piece | Fact |
|-------|------|
| Package | `apps/jord-studio` (`@altr/jord-studio`), Next.js |
| UI | `@altr/apolyx` only. No local Dialog/Table kit |
| Upstream | `JORD_SERVER_URL` default `http://127.0.0.1:8787` |
| Dev | `pnpm dev:jord` then `pnpm dev:jord-studio` (`:3005`) |
| Gate | `/login` sets `jord_session`. `JORD_STUDIO_OPEN=1` skips the gate for local dev |
| Proxy | `src/lib/jord-proxy.ts` — `cache: "no-store"`. Upstream down → **503**. **409** passes through |

`body` on `records` is TEXT. The editor is column fields. A switch may validate JSON; storage is still a string.

## How — screens

Nav config: `apps/jord-studio/src/lib/studio-nav.ts` (`icon` + optional `contextual`). Shell: three-pane `StudioShell` (S0046) — primary `NavList`, contextual sidebar slot, `StudioContent`, overlay `StudioInspector`.

| Screen | Route | Talks to |
|--------|-------|----------|
| Records editor | `/p/[project]/records` | [[../writes/README]] + Live [[../realtime/README]] |
| Tables | `/p/[project]/tables`, `…/tables/[name]` | [[../schema/README]] [[../writes/README]] |
| Schema | `/p/[project]/schema` | [[../schema/README]] |
| Connection | `/p/[project]/database/connection` | [[../dialects/README]] — labels only; **no URL editor** |
| SQL editor | `/p/[project]/database/sql` | `POST /sql/execute` + `/sql/cancel` — admin; Monaco + DataGrid results (S0063–S0065) |
| Migrate | `/p/[project]/database/migrate` | `POST /migrate/jobs` — admin; never deletes source |
| Auth console | `/p/[project]/auth/…` | Users, Providers, URL, JWT, Rate limits, Settings, Email live (S0070–S0072); Sessions gated (S0076) |
| Projects | `/projects`, `/projects/new`, `/projects/[id]/edit` | BFF → `GET/POST /admin/projects` · test · rotate · archive · one-time key reveal (control plane, not project-prefixed) |
| Project home | `/p/[project]` | Scoped landing + switcher target |
| Policies / Triggers | `/p/[project]/database/…` | [[../policies/README]] |
| Generated / Function / Custom / Table APIs | `/p/[project]/apis/…` | [[../apis/README]] |
| Jobs / Logs | `/p/[project]/jobs`, `…/logs` | [[../jobs/README]] — logs batch into `jord_logs` |
| Storage | `/p/[project]/storage` | [[../blobs/README]] + [[#storage-buckets-s0066--s0067--s0068]] — bucket detail (S0068) |
| Vectors | `/p/[project]/vectors` | [[../vectors/README]] |

Legacy unscoped paths (`/tables`, `/records`, …) **redirect** via middleware to `/p/<cookie|default>/…`.

BFF routes live under `apps/jord-studio/src/app/api/` and mirror the server paths.

## SQL editor (S0024 + S0063 + S0064 + S0065)

Admin operator only. Read-only default uses a **dedicated** libSQL connection with `PRAGMA query_only=ON` (Postgres: `BEGIN READ ONLY` + `statement_timeout`). Those reads never enter the write queue. Writes require the toggle off and go through `enqueueWrite`. Every statement is audited in `jord_sql_audit`. Raw SQL bypasses the migration runner and, on libSQL, the outbox. Each statement **auto-commits** — `BEGIN` / `COMMIT` / `ROLLBACK` are rejected.

S0063 replaced the textarea with the Apolyx `SqlEditor` (Monaco). S0064 adds query tabs, project saved queries, and audit-backed history in the Queries sidebar. S0065 adds DataGrid results, explain plan tree, cancel, and CSV/JSON export of the visible set.

| Piece | Fact |
|-------|------|
| Kit | `SqlEditor` + `formatSql` / completion helpers in `elements/ui-kit` (`components/ui/sql-editor.tsx`, `lib/sql-language.ts`), exported from `@altr/apolyx`; docs [[../ui-kit/README]] |
| Engine | `monaco-editor@0.57.0` behind `loadSqlEditorEngine()` (`import("monaco-editor")` in a mount effect) — 5 lazy chunks, 4160 kB, none in the route manifest. Route first load stays **177 kB** |
| Dialect | Registry engine → `postgres`; `libsql-*` → `libsql`; `env` projects infer from `GET /api/schema/schemas` (`main` only → libSQL, otherwise Postgres). Monaco language ids `pgsql` / `sql` |
| Completion | Built from the **active project's** introspection only: `GET /api/schema/schemas` → `GET /api/schema/tables?schema=` → `GET /api/schema/tables/:name?schema=`, table details capped at 6 concurrent. Keywords/functions per dialect, tables, columns with type + pk, and `a.col = b.col` FK conditions inside `ON …` |
| Scope guard | One `SqlCompletionModel` per project slug in `lib/studio-sql-editor.ts` (`createSqlModelCache`); the editor reads only the active slug |
| Refresh | **Refresh schema** button; refetch on window focus when the model is older than 60 s |
| Editing | Find/replace, multi-cursor, bracket matching/pair guides; `Shift+Alt+F` formats via a document-formatting provider (`formatSql`); `Ctrl/Cmd+Enter` runs |
| Tabs (S0064) | `SqlWorkspaceProvider` — create / rename / drag reorder / close with unsaved guard; `dirty = sql !== baseline` (baseline set on save or successful execute); persist `localStorage` `jord.studio.sql.tabs:v1:<projectSlug>` |
| Saved queries | Table `jord_saved_queries` (migration `0014`); `GET/POST /sql/saved-queries`, `GET/PATCH/DELETE /sql/saved-queries/:id` (admin); Studio BFF under `/api/sql/saved-queries` |
| History | `GET /sql/history?q=&failed=&limit=` reads **`jord_sql_audit` only** (no duplicate table); sidebar Failed-only filter |
| Open policy | Opening a saved query or history row always creates a **new** tab |
| Sidebar | `StudioSqlSidebar` when `contextual === "queries"` — Saved / History sections with search |
| Shortcuts | `Ctrl/Cmd+Enter` run · `Ctrl/Cmd+T` new tab · `Ctrl/Cmd+W` close · `Ctrl/Cmd+S` save |
| Results (S0065) | Apolyx `DataGrid` — client sort/filter/search; copy row/cell; CSV/JSON export of the **visible** set; fetch-more bumps `rowCap` (max 1000); JSON/blob cell detail dialog |
| Explain (S0065) | Leading `EXPLAIN` → Postgres `FORMAT JSON` / libSQL `QUERY PLAN`; response includes `plan: { node, detail, rows, cost, children[] }` |
| Cancel (S0065) | Client query `id` on `POST /sql/execute`; `POST /sql/cancel` aborts via `AbortSignal` + Postgres `pg_cancel_backend`; cancelled runs audited `ok=0`. File libSQL sync statements block the Node thread so cancel cannot interleave there |
| Guards | Default timeout 30 s (Studio) / engine clamp 100–60_000 ms; `rowCap` default 200 (clamp 1–1000) with `truncated: true` |
| Anchor | [[../../../plan/Jord/phase-03/done/S0065-results-explain-cancel\|S0065]] |

## Migrate wizard (S0024)

File libSQL → Turso or Postgres. Type map: TEXT→text, INTEGER→bigint, REAL→double precision, BLOB→bytea. Skip `jord_vix_*`. Destination URL is accepted once for the job, never returned in JSON, and the source is never deleted.

## Example

```bash
pnpm dev:jord
pnpm dev:jord-studio
```

Sign in as admin, open **SQL console**, run `SELECT 1`, then flip read-only off only when you intend a queued write.

## Control-plane store (S0042) + registry API (S0043) + Studio wizard (S0044) + scoping (S0045)

ADR: [[ADR-control-plane-store]] · product default [[ADR-postgres-only]]. **Decision:** project metadata lives in `jord_projects` / `jord_project_keys` on the **server primary** `DATABASE_URL` (never inside a registered project target). Secrets at rest use **AES-256-GCM** + `JORD_MASTER_KEY` (`putSecret` / `getSecret` / `rotate` on `@altr/jord`). Create flow is **register + test** only (no hosted provisioning). **New projects are Postgres-only** (including Supabase URLs); libSQL engines are legacy for existing rows.

### Postgres-only operator path

```bash
# From repo root — start primary Postgres + jord-server
# Fresh DBs (project_alpha / project_beta): add -v once if an old volume skipped init
docker compose -f cloud/jord/docker-compose.yml up --build -d
curl -sf http://127.0.0.1:8787/health/ready

# API smoke (two projects + libSQL reject):
pwsh cloud/jord/scripts/smoke-postgres-projects.ps1

# Studio (separate terminal) — point at the compose server
# JORD_SERVER_URL=http://127.0.0.1:8787
pnpm --filter @altr/jord-studio dev
```

Compose provides `JORD_MASTER_KEY`, `JORD_LEGACY_SECRET_ROLE=admin` (compose smoke), host Postgres on `localhost:54329`, and empty DBs `project_alpha` / `project_beta` (via `docker/02-project-dbs.sh` on empty PGDATA). Connect-test runs **inside** `jord-server`, so New project targets use the compose hostname:

| Field | Example (compose server) |
|-------|---------|
| Engine | Postgres (only choice) |
| Target | `postgres://postgres:5432/project_alpha` |
| DB user | `jord_owner` |
| Password | `jord_owner_dev` |
| TLS | `disable` for local compose |

Host tools (psql, Studio on a host-run server) use `localhost:54329` instead of `postgres:5432`. Create a second project against `project_beta` (or any Supabase `postgres://` URL) to prove two data planes. Architecture diagram: `.archify/architecture-jord-postgres-20261206-180141/jord-postgres.html`.

| Piece | Fact |
|-------|------|
| Migration | `0009_control_plane_projects.sql` + `0010_project_db_password_sealed.sql` (libSQL + Postgres) |
| Types | `elements/jord/src/schema/projects.ts` |
| Secret port | `elements/jord/src/control-plane/secret-port.ts` · wired on `createJordApp` as `secrets` (null when master key unset) |
| Registry | `cloud/jord/src/projects/` · mounted at `/admin/projects*` (admin operator only) |
| Keys | `jord_pub_…` / `jord_sec_…` / `jord_bar_…` — SHA-256 hashed in `jord_project_keys`; secret returned **once** on create/rotate |
| Connect test | `POST /admin/projects/test` — ephemeral ping; failed create writes **no** row |
| Archive | `DELETE /admin/projects/:id` → `status=archived`, keys deleted, subsequent GET → **410** |
| Studio UI (S0044) | `apps/jord-studio` — `/projects` list, `/projects/new` wizard, `/projects/[id]/edit`, BFF under `src/app/api/admin/projects/` |
| Studio scoping (S0045) | Screens under `app/p/[project]/…`; cookie `jord_project`; header switcher; BFF fail-closed; slug `default` = env DB |

### Admin project routes

| Method | Path | Notes |
|--------|------|-------|
| GET | `/admin/projects` | List (no passwords / secret keys) |
| POST | `/admin/projects/test` | Connect check only |
| POST | `/admin/projects` | Register + baseline; returns `secret_key` once |
| GET | `/admin/projects/:id` | Detail; **410** if archived |
| PATCH | `/admin/projects/:id` | Notes (active only) |
| DELETE | `/admin/projects/:id` | Archive + revoke keys (never drops target DB) |
| POST | `/admin/projects/:id/rotate-keys` | New key set; secret returned once |

Zero-project / single-DB boots stay valid without `JORD_MASTER_KEY` (registry routes return **503** until the key is set). Outside production, `ensureLocalDevMasterKey` persists `data/jord-master.key` on boot so local Studio `/projects` works without a hand-written env (opt out with `JORD_DEV_MASTER_KEY=0`).

### Studio create flow (S0044)

1. Admin opens **Projects → New project**.
2. Name auto-fills slug (editable until submit); engine is **Postgres only**; target / TLS+user / write-only password / notes.
3. **Test connection** must succeed (client latency shown) before **Create** enables.
4. Create proxies to jord-server; reveal panel shows publishable / secret / barrier keys once with copy + “I stored it” confirm.
5. Continue lands on `/p/[slug]/tables`. Secrets never go in the URL or `localStorage`.

### Project-scoped routes (S0045)

| Piece | Fact |
|-------|------|
| Routes | All former Studio screens live under `apps/jord-studio/src/app/p/[project]/…` |
| Resolve | Layout calls `resolveStudioProject` — slug `default` is synthetic (env `JORD_SERVER_URL`); others via `GET /studio/projects/:slug` (404 unknown, 410 archived) |
| Cookie | `jord_project` set by middleware on `/p/…` and by switcher `POST /api/studio/project-cookie` |
| Switcher | Header `ProjectSwitcher` (Apolyx `Select`) — keeps sub-path when changing slug |
| BFF | `proxyToJord` reads cookie + `x-jord-project`; mismatch → **403** `project_mismatch`; forwards `X-Jord-Project` upstream |
| Catalog | `GET /studio/projects` (any auth) lists active summaries for the switcher |
| Nav | `navForRole(role, projectSlug)` prefixes data/runtime/API/database/help hrefs |

**Note (S0097):** Studio BFF still sends `X-Jord-Project`. The server now opens (and caches) each registered project's target for schema / tables / rows / SQL / records. Slug `default` or a missing header stays on the primary `DATABASE_URL`. Control-plane routes (`/admin/projects`, `/studio/projects`, operator login) always use the primary. Realtime outbox/bus isolation across projects remains a follow-up (S0084 caveat).

### Three-pane shell (S0046)

| Piece | Fact |
|-------|------|
| Grid | CSS vars `--jord-nav-w` / `--jord-sidebar-w`; primary nav icon-collapsible; contextual column only when active item has `contextual` |
| Slots | `StudioSidebar` · `StudioContent` (`#main`) · `StudioInspector` (overlay + blur; no content reflow) in `studio-panes.tsx` |
| Prefs | `localStorage` key `jord.studio.shell:v1:<projectSlug>` — nav + sidebar collapsed |
| Responsive | Below `lg`: primary nav + contextual sidebar + inspector each use Apolyx `Sheet` |
| Placeholder | Contextual kinds `tables` / `jobs` / `endpoints` / `queries` / `users` / `buckets` show a reserved frame (loading/empty/error ready) |
| A11y | Skip links → nav / sidebar / content |

### Contextual sidebars (S0047)

Real second-column lists for the wired sections; selection is URL-driven and the width/collapse persist per project.

| Piece | Fact |
|-------|------|
| Primitive | `StudioSidebarList` + `SidebarBadge` in `src/components/studio-sidebar-list.tsx` — layout only, no Jord data fetch |
| Tables | `StudioTablesSidebar` (S0050) — see schema picker below |
| Jobs | `StudioJobsSidebar` reads `GET /api/jobs`, status filter + last-run badge, selection drives `?job=` |
| APIs | `StudioEndpointsSidebar` reads `GET /api/apis/generated` + `/api/custom-apis` + `/api/functions`, grouped by Tables/Custom with method badges |
| Mount | `ContextualSidebarMount` in `studio-shell.tsx` registers the active section body into the slot |
| SQL | Reserved `queries` slot; real list is [[../../../plan/Jord/phase-03/S0064-query-tabs-history\|S0064]] |
| Auth | `StudioUsersSidebar` (S0070) — search + 25/page pagination, status badge, `?user=` / `?q=` / `?new=`; create + invite actions; non-admin sees an admin-only list |
| Storage | `StudioBucketsSidebar` (S0068) — provider badge, object count, paused state, `?bucket=` selection; non-admin falls back to `/api/blobs/buckets` |
| Resize + persist | Drag handle with 12rem–30rem clamp; `sidebarWidth` + `sidebarCollapsed` kept in the S0046 shell prefs |
| Selection | `?table=`, `?job=`, `?endpoint=` rewritten on item click; restored on reload |
| Search | Debounced ~150 ms; `/` focuses, Escape clears |

### Schema picker + scoped table list (S0050)

Data sidebar order is fixed: **schema dropdown → + Add new table → search/filter → table list**. Search/filter never hide the picker or add action.

| Piece | Fact |
|-------|------|
| BFF | `GET /api/schema/schemas` · `GET/POST /api/schema/tables?schema=` (query forwarded upstream) |
| Prefs | `localStorage` `jord.studio.schema:v1:<projectSlug>` + URL `?schema=` (omitted for dialect default) |
| All schemas | Optional `schema=all` — lists `schema.table` labels; add-table disabled in that mode |
| libSQL | Single read-only `main` option (no fake multi-schema list) |
| Add table | Inspector `create-table` + `?schema=` prop · stub form until [[../../../plan/Jord/phase-03/S0052-type-registry\|S0052]] |
| Hotkeys | `/` search · `n` add table |
| Leading slot | `StudioSidebarList` `leading` prop keeps picker + add above search |

### Workspace tabs (S0051)

Tab strip above `StudioContent` when the Data section is active. Keys are always `schema.table` so same-named tables in different schemas never collide.

| Piece | Fact |
|-------|------|
| UI | `WorkspaceTabsStrip` + `WorkspaceTabsProvider` in `src/components/workspace-tabs.tsx` — Apolyx `Button` / `DropdownMenu` / `Badge`; drag reorder; overflow menu |
| Open | Sidebar (or Tables index) click → `openTab`; existing key focuses instead of duplicating |
| Close | Per-tab × · overflow Close/Close others/Close all · `Ctrl/Cmd+W` · `Alt+←/→` reorder |
| URL | `?tabs=public.users,auth.users&active=public.users` + path `/tables/[name]` for the active table; `schema` query when not the dialect default |
| Persist | `localStorage` `jord.studio.tabs:v1:<projectSlug>` — order, active, per-tab `{ offset, scrollY, filters[], columnOrder, columnWidths, hiddenColumns, pinnedColumns, sort, quickSearch, activeViewId, inspector }` |
| Missing | 404 on table info/rows → “Table missing” panel with Close tab |
| Scope | Tables only (records / SQL / functions stay out of the strip) |
| Motion | &lt;150 ms transitions; `useReducedMotion` disables |

### Tables DataGrid + saved views (S0056)

Tables `[name]` renders through `@altr/apolyx` **DataGrid** (not a local grid). Kit owns virtualization, header menu, typed filter builder, and controlled column layout.

| Piece | Fact |
|-------|------|
| Kit | `DataGrid` / `DataGridFilterBuilder` in `elements/ui-kit` · docs `/docs/components/data-grid` · registry `data-grid` |
| Wire-up | `apps/jord-studio/src/components/table-browser.tsx` maps introspected SQL types via `sqlTypeToGridType` |
| Header ops | Sort cycle · hide/show · pin left/right · resize · drag reorder · reset view |
| Filters | Typed operators (text/number/boolean/date/json/fk) + quick search; AND chips above the grid; client-side on the loaded page |
| Tab persist | Filter/sort/layout/quickSearch written into workspace tab state (survives tab switch + reload) |
| Named views | `localStorage` `jord.studio.table-views:v1:<projectSlug>` keyed by `schema.table` — create / rename / update / delete / set default; default applied on tab open |
| Column merge | New columns from DDL append via `mergeColumnLayout` without wiping widths/pins/hidden |
| Out of scope here | Bulk row ops → [[../../../plan/Jord/phase-03/done/S0057-row-ops-pagination\|S0057]] · inline edit + live merge → [[../../../plan/Jord/phase-03/done/S0058-inline-edit-live-sync\|S0058]] |

### Tables row ops + fetch-more (S0057)

| Piece | Fact |
|-------|------|
| Insert | Inspector `insert-table-row` — form from column model (defaults, generated-id blank, validation messages) |
| Duplicate | Seeds via ephemeral `putRowSeed` + `seedPk` prop; PK cleared for a fresh insert |
| Delete | Confirm dialog names the row; waits for write-queue ack before refresh |
| Multi-select | Apolyx DataGrid `selectionMode="multi"` + select-all on loaded page |
| Bulk delete | Chunked (`BULK_DELETE_CHUNK=25`); progress + per-row failure list; successes kept |
| Paging | Offset fetch-more append; page size 25/50/100; `?total=1` returns exact `COUNT(*)`; jump-to-end when total known |
| Empty | Primary **Insert row** when `total === 0` |
| Perf | Kit virtualization: 10k-row test mounts &lt; 200 DOM rows |
| Helpers | `lib/studio-row-ops.ts` · `lib/studio-row-seed.ts` |

### Tables inline edit + live merge (S0058)

| Piece | Fact |
|-------|------|
| Kit | DataGrid `editable` + typed editors + `onCellCommit` pending/error chrome · `applyDataGridExternalPatch` skips the editing cell |
| Editors | text · number · boolean switch · date · json textarea · fk text (select when `editorOptions` set) |
| Commit | Optimistic overlay → `PATCH /schema/tables/:name/rows/:pk` with `{ values, old }` compare-and-swap → ack clears pending; rejection restores + toast |
| OCC | Engine `UpdateTableRowInput.old` → null-safe WHERE (`IS` / `IS NOT DISTINCT FROM`); mismatch → `conflict` **409** |
| Live | SSE `jord.change`: delete removes by pk (warns if that row is under edit); update/insert/resync refetch while preserving the editing cell |
| Helpers | `lib/studio-inline-edit.ts` |
| Toast | Root layout mounts Apolyx `Toaster` |

### Tables Policies + APIs drawers (S0059)

| Piece | Fact |
|-------|------|
| Entry | Table header **Policies** / **APIs**; table-index row actions deep-link the same inspectors |
| URL | `?inspector=policies\|apis&table=&schema=` (table required) |
| Policies | `TablePoliciesDrawer` — list/create/edit/delete for `table_name`; rule builder (`role_in` / `bucket_*` / `owner_eq` / `claim_eq` / `always`); affected-rows preview via `GET /api/v1/:table?count=exact` (+ optional draft column filter); link to Database → Policies |
| APIs | `TableApisDrawer` — tabs Generated / Table API / Custom; copyable curl + fetch (publishable-key placeholder, no secret/JWT); try-it through Studio cookie; realtime channel `jord.change:<table>` |
| Cross-link | Save/toggle policy dispatches `jord:policies-changed`; APIs drawer reloads the policy summary |
| Helpers | `lib/studio-table-policies.ts` · `lib/studio-table-apis.ts` |

### Storage buckets (S0066 + S0067 + S0068)

Registry rows live in the project DB (`jord_buckets`, migration `0015`); credentials stay sealed in the control-plane AES-GCM store. Studio never renders a secret — only `configured` plus the access-key prefix/last4.

| Piece | Fact |
|-------|------|
| Sidebar | `StudioBucketsSidebar` when `contextual === "buckets"` — `GET /api/admin/buckets`; rows show provider badge, object count and paused state. Non-admin 403 falls back to `/api/blobs/buckets` with an `env` badge |
| Wizard | Inspector `?inspector=create-bucket` — provider matrix (local / s3 / r2 / minio / s3-compatible), per-provider connection fields, write-only credentials, `POST /admin/buckets/:name/test` gate. Create is disabled until the tested draft fingerprint still matches |
| Detail | `/storage?bucket=<name>` — drag-and-drop + picker upload with per-file XHR progress, search, image/PDF/text preview, download, signed URL copy (`POST …/sign`, TTL from the row, expiry shown), delete confirm |
| Settings | Connection, path-style, max size, MIME allowlist, signed TTL, public read, linked table, test, rotate, pause/resume — `PATCH /admin/buckets/:name` |
| BFF | `src/app/api/admin/buckets/…` mirrors `/admin/buckets`; `src/app/api/blobs/[bucket]/objects/[key]/sign` |
| Errors | Server reason shown inline (`413` size, `415` MIME, probe detail), parsed from JSON or Hono plain text — not a generic toast |
| Helpers | `src/lib/bucket-admin.ts` — provider matrix, draft validation/serialization, test signature, error reader |
| Kit | Apolyx `Tabs` / `Progress` / `Dialog` / `AlertDialog` / `PasswordInput` / `Switch` / `Field` only |
| Anchor | [[../../../plan/Jord/phase-03/done/S0068-storage-studio-ui\|S0068]] |

Rotation probes with the new keys first; a failed probe keeps the old seals, a successful rotate revokes them immediately (S0067 `bucket-admin.test.ts`).

### Auth console (S0070)

Top-level **Auth** group in `studio-nav.ts` (left the Database group). Users, Providers, URL configuration, JWT, Rate limits, Settings and Email are wired to the server; Sessions remains an explicit gate naming S0076.

| Piece | Fact |
|-------|------|
| Sections | `/p/[project]/auth/{users,sessions,providers,url-configuration,jwt,email,rate-limits,settings}`; `auth` is a scoped root in `project-scope.ts` |
| Users sidebar | `StudioUsersSidebar` — `GET /api/admin/auth/users`; search by email/id, 25-row pages, banned/unconfirmed/active badge, `?user=` selection, `?new=create\|invite` opens the dialog, `jord:auth-users-changed` refreshes after mutations |
| Users panel | `UsersAdminPanel` — detail (id, created, updated, last sign-in, banned-at), `user_metadata` + `app_metadata` JSON editors with validation, mark email confirmed, revoke-all, ban/un-ban with reason, delete confirm |
| Create / invite | Create needs a password checked against `password_min_length`; invite creates an unconfirmed account with a confirm token + mail. Both accept metadata JSON |
| Gated sections | `AuthSectionGate` — warning alert + planned bullet list; Sessions → [[../../../plan/Jord/phase-03/done/S0076-sessions-claims\|S0076]] |
| Server | `cloud/jord/src/auth/admin-routes.ts` at `/admin/auth/users*`; data layer `admin.ts`; migration `0017_auth_user_admin.sql` |
| BFF | `src/app/api/admin/auth/users/…` mirrors the server paths (old `/api/admin/users/*` deleted) |
| Guards | Operator-admin only; responses are `AdminUser` (no hash/token); ban revokes refresh tokens; create/update/ban/revoke/delete each write a `jord_logs` row with `source = auth.users` |
| Role UI | Non-admin gets an Admin-only alert and an admin-only sidebar state |
| Helpers | `src/lib/studio-auth-users.ts` (status/filter/pagination/JSON) · `src/lib/studio-api.ts` (error + timestamp readers) |
| Anchor | [[../../../plan/Jord/phase-03/done/S0070-auth-console-users\|S0070]] |

### Auth console (S0071)

Configuration sections over the S0069 settings row. Every save is a `PATCH /admin/auth/settings`; secrets are write-only.

| Piece | Fact |
|-------|------|
| Components | `AuthProvidersSection`, `AuthUrlsSection`, `AuthJwtSection`, `AuthRateLimitsSection`, `AuthSettingsSection` in `auth-console-sections.tsx`; shared fetch/save hook, all admin-only with an Admin-only alert for other roles |
| Providers | Email/password and anonymous toggles save immediately (`403 provider_disabled` when off). Magic link (S0074) and OAuth (S0075) are disabled cards with the dependency named |
| URL configuration | Site URL + one-pattern-per-row allow-list, add/remove, client mirror of the server wildcard check; server still fails closed |
| JWT | Key source/fingerprint/rotated-at, rotate confirm (names the immediate invalidation), reset-to-env, TTL field, custom-claims JSON editor and a decoded **shape** preview from a sample principal (reserved claims win; nothing is signed in the browser) |
| Rate limits | Six endpoint rows with default/current values, reset-to-default, save applies on the next request |
| Settings | Sign-up toggle, autoconfirm, minimum password length, session TTL |
| BFF | `src/app/api/admin/auth/settings` (GET/PATCH) · `…/jwt/rotate` (POST) · `…/jwt/key` (DELETE) |
| Helpers | `src/lib/studio-auth-settings.ts` — defaults, bounds, rate normalization, allowlist validation, claims parse, preview builder |
| Errors | Server validation `details` shown inline (`readStudioError`), including reserved-claim and wildcard errors |
| Anchor | [[../../../plan/Jord/phase-03/done/S0071-auth-console-sections\|S0071]] |

### Auth console Email (S0072)

| Piece | Fact |
|-------|------|
| Component | `AuthEmailSection` — four templates, variable chips, preview, reset, sender identity, test send |
| Warning | When `email_provider === "console"`, shows **Console mailer — no real delivery** (set `JORD_MAILER=resend|ses` for real delivery — [[../../../plan/Jord/phase-03/done/S0073-mailer-port\|S0073]]) |
| BFF | `POST /api/admin/auth/email/send-test` → `/admin/auth/email/send-test` |
| Helpers | `src/lib/studio-auth-email.ts` (+ unit tests) |
| Anchor | [[../../../plan/Jord/phase-03/done/S0072-email-templates\|S0072]] · server [[../auth/README#email-templates-s0072]] |

### Right inspector (S0048)

One host overlays the **content pane only** (primary nav stays clear). State is URL-addressable; ESC / backdrop / browser Back close it.

| Piece | Fact |
|-------|------|
| API | `InspectorProvider` + `useInspector()` in `inspector-host.tsx` — `open(id, props)`, `close()` |
| URL | `?inspector=<id>` plus optional `recordId` / `table` / `schema`; helpers in `lib/studio-inspector.ts` |
| Panels | `create-record` · `create-table` · `record-detail` · `migrate` · `insert-table-row` · `policies` · `apis` · `create-bucket` |
| Frame | `StudioInspector` — FocusScope trap + restore, dim+blur backdrop, ~420–520 px, &lt;200 ms motion, `useReducedMotion` |
| Chrome | Sticky title + close; `InspectorFooter` for primary actions |
| Deep links | `/records/new` and `/records/[id]` redirect to `?inspector=…`; migrate page auto-opens `migrate`; tables deep-link policies/apis |
| Responsive | Below `lg`: Apolyx `Sheet` full-height (same slot content) |

### Per-table relationships (S0060)

| Piece | Fact |
|-------|------|
| Entry | Schema **Relations** tab · table toolbar **Relationships** |
| URL | `/schema?view=relations&table=&schema=&edge=` |
| UI | `TableRelationshipsView` — center / incoming / outgoing cards; constraint detail; empty → column editor |
| As-built | [[../schema/README#per-table-relationships-view-s0060]] · card [[../../../plan/Jord/phase-03/done/S0060-table-relationships-view\|S0060]] |

### ERD canvas (S0061 + S0062)

| Piece | Fact |
|-------|------|
| Entry | Schema toolbar **ERD** |
| URL | `/schema?view=visualizer` |
| UI | `ErdCanvas` — pan/zoom/fit, table cards, orthogonal FK lines, multi-select drag, snap + guides, autosave layout, auto-layout + undo, schema sync, FK handle drag, SVG/PNG export |
| Persist | Control-plane `GET/PUT /admin/projects/:idOrSlug/layout` (BFF `/api/admin/projects/.../layout`); `default` project → `localStorage` |
| As-built | [[../schema/README#erd-canvas-s0061--s0062]] · cards [[../../../plan/Jord/phase-03/done/S0061-erd-canvas\|S0061]] · [[../../../plan/Jord/phase-03/done/S0062-canvas-layout\|S0062]] |

### Project stats endpoint (S0095)

`GET /admin/projects/:id/stats?window=1h|24h|7d` (operator admin) returns the dashboard numbers `{version:1, window, generated_at, partial, partial_sections, requests, latency, errors, sqlAudit, queue, db, blobs, policies, jobs, realtime}` from existing sources only: persisted `jord_logs` http rows (newest 20 000 in the window, exact nearest-rank p50/p95, `truncated` flag), `jord_sql_audit`, job-run failures, the write-queue depth, database introspection, blob sums and a bus counter. Each section has a 2 s timeout (a slow section is `null` with `partial:true`), all-failed = `503 stats_unavailable`, results are single-flight cached for 5 s per window, and error paths are templated (`:id`, `:key`) so ids and object keys are not exposed. Open: no EXPLAIN capture for the index plan, no OpenAPI host for admin routes, Postgres branch untested; the dashboard UI is [[../../../plan/Jord/phase-03/done/S0096-dashboard-ui|S0096]].

### Project dashboard (S0096) and live data (S0086)

`/p/[project]` shows health, request / error / latency charts (window `?window=1h|24h|7d`), a database report, top tables, realtime counters, recent errors and the connect card, fed by the admin BFF `GET /api/admin/projects/[id]/stats` (and `.../realtime-stats` every 10 s) which proxy the S0095 stats endpoint and the new `GET /admin/projects/:id/realtime-stats` (`subscribers`, `eventsPerMin`, `lastEventAt`, top tables). Proxied admin responses carry `Cache-Control: no-store`. Charts and tiles come from `@altr/apolyx` (`StatTile`, `CopyButton`, `SegmentedControl`, `TimeSeriesChart`). The connect card never receives a full key: it shows `prefix...last4`, copies a publishable key only after a rotation in this session, and shows the secret once through `ProjectKeyReveal`. The grid has a per-tab **Live** toggle on the existing SSE feed (single S0058 merge path), the APIs drawer shows `p:<project>:<schema>.<table>` and a snippet panel (JS/TS, Python, cURL; `lib/studio-snippets.ts`, secret key never included). Policy tester UI: see [[../policies/README#policy-tester-s0077|policy tester]]. Open: none of these pages were viewed authenticated in this session; `next lint` is not configured; the Studio `build` was not run.

## Not in Jord yet

Multi-tenant hosting, Artemis screens inside Studio, image transforms and multipart uploads ([[../../../plan/Jord/phase-03/done/S0081-multipart-uploads|S0081]]). Waves C–H closed through [[../../../plan/Jord/phase-03/done/S0068-storage-studio-ui|S0068]]; auth settings [[../../../plan/Jord/phase-03/done/S0069-auth-settings-store|S0069]], Users [[../../../plan/Jord/phase-03/done/S0070-auth-console-users|S0070]], config sections [[../../../plan/Jord/phase-03/done/S0071-auth-console-sections|S0071]], Email templates [[../../../plan/Jord/phase-03/done/S0072-email-templates|S0072]], MailerPort [[../../../plan/Jord/phase-03/done/S0073-mailer-port|S0073]]. Next Studio card: [[../../../plan/Jord/phase-03/done/S0076-sessions-claims|S0076]] (sessions); next auth card [[../../../plan/Jord/phase-03/S0074-magic-link|S0074]].
