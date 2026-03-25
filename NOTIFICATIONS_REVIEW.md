# Notifications Backend Review

## Your Review Comments

### URGENT

| # | File | Issue |
|---|------|-------|
| 1 | `src/middleware/auth.middleware.ts:23` | Auth isn't secure — user ID is read directly from `x-auth-user-id` header with no verification. Any client can impersonate any user by sending an arbitrary header. Not production-ready. |

### HIGH

| # | File | Issue |
|---|------|-------|
| 2 | `src/app.ts:20` | CORS `origin: true` allows any domain to make credentialed requests to the server. Combined with `credentials: true`, this opens the door to CSRF attacks. |
| 3 | `src/routes/notifications.router.ts:7` | Missing `.bind(controller)` on route handlers — `controller.getForUser` loses `this` context when called, causing runtime errors. |

### MEDIUM

| # | File | Issue |
|---|------|-------|
| 4 | `src/queries/notification.queries.ts:8` | No DTO mapping for notifications — raw Prisma objects returned directly, inconsistent with User which has proper DTO mapping. |
| 5 | `src/queries/notification.queries.ts:15` | N+1 query — fetches all notifications then hits the DB for each one individually. Should use `include` to eager-load relations in a single query. |
| 6 | `src/queries/user.queries.ts:13` | No authorization check — `findById` allows any authenticated user to look up any other user's data without verifying access. |
| 7 | `src/controllers/notifications/index.ts:5` | Controller has inline Prisma calls instead of delegating to a service. Should refactor to use `notification.service.ts`. |
| 8 | `src/controllers/notifications/index.ts:19` | `message` and `type` fields on create are not validated — no length limits, no enum check on type. |

### LOW

| # | File | Issue |
|---|------|-------|
| 9 | `src/queries/notification.queries.ts:4` | Should set up a repository layer for notifications (like User has) for consistent data access patterns. |
| 10 | `src/queries/user.queries.ts:5` | UserQueries should use the User repository for DB calls instead of calling Prisma directly. |

### NO PRIORITY SPECIFIED (test stubs)

| # | File | Issue |
|---|------|-------|
| 11 | `src/services/user.service.spec.ts:1` | Test file is empty — needs tests for user services. |
| 12 | `src/queries/user.queries.spec.ts:1` | Test file is empty — needs tests for user queries. |
| 13 | `src/repositories/user.repository.spec.ts:1` | Test file is empty — needs tests for user repositories. |

---

## Additional Findings (Reviewer: Claude)

### HIGH

| # | File | Issue |
|---|------|-------|
| C1 | `src/routes/notifications.router.ts:10` | `controller.create` is also missing `.bind(controller)` — same issue as #3 but on the create route. |
| C2 | `src/events/handlers/user/user-deleted.handler.ts:13` | Handler is empty (placeholder only). Deleting a user triggers no cleanup — notifications and digests are orphaned. |
| C3 | `src/events/handlers/user/user-updated.handler.ts:13` | Handler is empty (placeholder only). No sync logic runs when user data changes. |
| C4 | `src/services/notification.service.ts:10` | `MAX_RETRIES` and `RETRY_DELAY` are declared but never used — the retry logic promised by the code doesn't actually exist. |
| C5 | `src/middleware/auth.middleware.ts:4` | Creates a new `PrismaClient()` instance instead of using the shared singleton. Each request through auth middleware could spawn a new DB connection pool. |

### MEDIUM

| # | File | Issue |
|---|------|-------|
| C6 | `src/controllers/cron/index.ts:7` | `generateDailyDigests()` is completely unimplemented — just a TODO comment and placeholder 200 response. |
| C7 | `src/controllers/users/index.ts:46` | `getAll()` returns all users with no pagination. Unbounded query that will degrade as data grows. |
| C8 | `src/controllers/notifications/index.ts:41,56` | Uses `req.user!.id` (non-null assertion). If auth middleware fails to set user, this crashes with a 500 instead of returning a proper 401. |
| C9 | `src/events/events.emitter.ts:36` | Event handler errors are caught and logged to console but silently swallowed — no dead letter queue or retry mechanism. |

### LOW

| # | File | Issue |
|---|------|-------|
| C10 | `prisma/schema.prisma:32-33` | `Notification` and `NotificationDigest` relations have no `onDelete` cascade. Deleting a user leaves orphaned rows. |
| C11 | `src/events/base.event.ts:28` | Event IDs generated with `Math.random().toString(36).substr(2, 9)` — `substr` is deprecated, and `Math.random` isn't suitable for unique IDs. Use `crypto.randomUUID()` or `cuid`. |
| C12 | `src/controllers/users/index.ts:68` | `create()` returns `{ id: user.id }` while other endpoints return the full DTO — inconsistent API response shape. |
