# Clarity — Remaining Improvements

Ordered by impact. Items already implemented are removed.

---

## P0 — Security

### 1. Add per-key rate limiting on ingest endpoints

**Files:** `apps/ingest/src/handlers/track.rs`, `apps/ingest/src/main.rs`

Authentication is now HMAC-based and correct. The remaining gap is **rate limiting** — a leaked token can still flood the ingest service. Add a per-`keyId` counter in `AppState` using a `DashMap<String, (u32, Instant)>` (count, window start). Reject with `429` if a key sends more than N requests in a 60-second window.

```rust
// In AppState
pub rate: Arc<DashMap<String, (u32, Instant)>>,

// In validate_api_key — after cache hit:
let (count, since) = state.rate.entry(key_id).or_insert((0, Instant::now()));
if since.elapsed() > Duration::from_secs(60) { *count = 0; *since = Instant::now(); }
*count += 1;
if *count > 1000 { return Err(AppError::TooManyRequests); }
```

`dashmap` is already a common Tokio ecosystem crate — `cargo add dashmap`.

---

### 2. Stack traces visible to any org member — gate on role

**File:** `apps/web/app/console/[org]/projects/[slug]/project-detail.tsx` — `ErrorDetail`

Stack traces can contain internal file paths, env variable names, and connection strings. The `ErrorDetail` pane renders them for all roles. Gate the full trace behind `owner`/`admin` — the membership role is already on `membership` in the layout, pass it into the tab as a prop.

---

## P1 — Performance

### 3. Org overview tRPC queries are not server-cached

**File:** `apps/web/app/console/[org]/page.tsx`, `apps/web/trpc/routers/orgs.ts` — `orgOverview`

`orgOverview` runs 5 parallel Prisma queries on every navigation. With Next.js 15 `unstable_cache` / `use cache`, wrap the procedure body tagged per org and revalidate when projects change:

```ts
import { unstable_cache } from "next/cache";
const cached = unstable_cache(
  async (orgId) => { /* the 5 queries */ },
  ["org-overview"],
  { revalidate: 60, tags: [`org-overview-${orgId}`] },
);
```

---

### 4. `project-detail.tsx` is ~2 400 lines — split into per-tab dynamic imports

**File:** `apps/web/app/console/[org]/projects/[slug]/project-detail.tsx`

All 8 tabs bundle together. Sessions tab alone includes the heatmap canvas renderer and rrweb replay logic. Split each into `./tabs/<name>-tab.tsx` and lazy-load:

```ts
const SessionsTab  = dynamic(() => import("./tabs/sessions-tab"));
const AnalyticsTab = dynamic(() => import("./tabs/analytics-tab"));
```

---

### 5. Sessions table — virtualise rows

**File:** `project-detail.tsx` — `SessionsTab`

50 rows stay mounted including any expanded `<SessionReplay>`. Use `@tanstack/react-virtual` — integrates directly with the existing TanStack Query setup.

---

## P2 — Architecture

### 6. Rust workspace lock file split

**Files:** root `Cargo.toml`, `apps/ingest/Cargo.lock`

`cargo update` at the root doesn't touch ingest. Either add `apps/ingest` to the root `[workspace]` members, or document why it's isolated.

---

## P3 — Developer Experience

### 7. No end-to-end tests

No automated coverage for signup → org → project → track event → view overview. A single Playwright test covers the full stack. Add `@playwright/test` as a dev dep and a `test:e2e` script.

---

### 8. API keys — `bun run db:push` required after first deploy

**File:** `apps/web/prisma/migrations/add_api_key_hmac.sql`

The `keyId` and `secretHash` columns are added by the migration SQL, but the Prisma client won't know about them until `bun run db:push` is run. Document this in the project README or `AGENTS.md` as a required post-deploy step. After running it, all existing keys (old `clr_live_*` format) must be revoked from the console and replaced — they use a different scheme and will never validate.

---

*P0 rate limiting is the only item that requires a new crate. Everything else is code-only.*
