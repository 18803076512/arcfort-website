# Product Intelligence Validation Reproducibility

Reviewed: 2026-09-14
Scope: Product Intelligence Console V1 Milestone 1 validation tooling, not a data-authority change.

## Locked Tools Are Part Of The Evidence

Run `npm ci` before generating Supabase types or comparing generated files. Having a lockfile in Git
does not prove the currently installed formatter matches it. On 2026-09-02, Prettier `3.9.6` and locked
`3.8.4` produced different helper-type layout for the same CLI schema output. The locked formatter
resolved drift without changing any table, column, function or domain type.

Do not hand-edit a generated schema to imitate CI output. Reinstall locked dependencies, regenerate,
review the diff and run `npm run console:db:types:check` against the migrated database.

## Minimal Cross-Platform Lock Repair

A successful Windows install is not proof that Linux clean install will pass. Optional native/WASM
dependency trees must remain complete in the committed npm lockfile.

When repairing a missing optional-dependency tree:

1. Preserve the committed `package.json` and `package-lock.json` together in an isolated directory.
2. Use the reviewed npm version and `install --package-lock-only --ignore-scripts --include=optional`.
3. Compare package versions and additions against the original lock; reject unrelated upgrades.
4. Verify a real clean install and CI on the target operating system, not only a dry-run.

Discarding the lock and resolving only from `package.json` can upgrade unrelated semver ranges. It
is not an acceptable substitute for a narrowly scoped optional-dependency repair.

## Three Different Environment Claims

- Static validation proves repository contracts, not PostgreSQL behavior.
- An isolated local Supabase stack on a Linux CI runner can prove migrations, pgTAP, generated types
  and repeated exact-row shadow parity for the tested commit. Record the run and commit together.
- Hosted staging parity requires the named authorized Supabase project, a reviewed dry-run and real
  remote evidence. A green local-stack job never grants hosted, production or publishing approval.

For every schema/importer change, repeat reset, all current pgTAP assertions, type drift validation
and two exact-row imports. Do not preserve a green label while changing the candidate beneath it.
Keep public CSV/TypeScript sources canonical throughout shadow migration.

## Evidence And Handoff

The Product Intelligence REST client must distinguish modern opaque Supabase secret keys from
legacy service-role JWTs. Modern `sb_secret_` keys go in `apikey` only; sending them as Bearer JWTs is
not the supported transport. Legacy JWTs retain both headers. Keep the existing server-only
environment variable compatible with both and test GET, PATCH and RPC requests without a real key or
network request. See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys).

Owner authorization, browser Dashboard login, CLI login and project API credentials are separate
states. An unauthenticated 401 from the expected endpoint proves reachability only. The operator
must verify the named project using authenticated metadata before migrations; never treat a project
reference or a green local test as access credentials. Keep local staging files ignored by Git and
the explicit write flag off until the reviewed operation is ready.

On Windows, a PowerShell execution-policy error for a helper `.ps1` is not a Supabase authentication
failure: the CLI may never have started. Inspect the installed `supabase/dist/supabase.js` launcher to
resolve its native package, then invoke the verified `.exe` directly or from a local `.cmd` helper.
Do not weaken machine/user execution policy or permanently trust a publisher just to run this login.
The owner enters browser verification codes locally; no token belongs in logs or chat.

A later Windows probe found the CLI exiting with a non-interactive error in the launched console.
Using `--agent no` and explicit `CON` streams produced a login link, but did not prove an active
verification prompt or successful login; the owner still could not see the browser. A live shell
process, a browser process or HTTP 200 for the sign-in page is not authentication evidence.

When automatic browser login is unusable, let the owner create a personal access token in the
official account settings and enter it only into a local masked prompt. Pass it to the CLI using a
temporary process environment variable, never a command argument, transcript or repository file.
Clear the variable in `finally`. Native CLI credential storage can still fall back to a local
plaintext credential file when its secure store is unavailable; do not promise encryption without
checking that behavior. Verify access through a read-only lookup of the exact authorized project,
not merely the login success message. See the
[official CLI login reference](https://supabase.com/docs/reference/cli/supabase-login).

On 2026-09-03 the local token login succeeded, but the first Windows PowerShell helper displayed a
false failure. The native CLI emitted a non-fatal missing-project-link diagnostic on stderr while
returning valid project JSON with exit code zero. Windows PowerShell's `ErrorActionPreference=Stop`
turned that stderr into a terminating `NativeCommandError`, even with stderr redirected. The old
behavior was reproduced with a read-only query; the corrected lookup passed in Windows PowerShell.

For these native CLI calls only, collect output with non-terminating error handling, capture the
exit code immediately, then restore strict PowerShell handling. Always reject a nonzero code,
invalid JSON or a mismatched target. Keep diagnostics credential-free and clear temporary token
variables in `finally`. Do not relink a database just to silence a login-time warning, and do not
request another token when an independent authenticated lookup already succeeds.

Destination replacement requires fresh owner approval even when the project name stays the same.
Keep the superseded destination as historical evidence, update current local URL/reference together,
leave writes disabled and never reuse its project API key. The current scoped decision is
`knowledge-base/decisions/2026-09-03-product-intelligence-staging-replacement.md`.

The dated results, exact commit/run, Windows Docker limitation and owner project-creation steps are
maintained in `docs/operations/product-intelligence-console-milestone-1.md`. Approval and phase gates
remain in `knowledge-base/decisions/2026-08-30-product-intelligence-console-v1-foundation.md`.
No technical specification, image right, compatibility state or publication gate changes because a
toolchain test passes.

## Hosted Inspection Is Not A Test Runner

The installed CLI requires `--linked` together with `--project-ref` for explicit hosted SQL and
migration operations. This avoids relying on a stale persistent link. `db query` still performs
provider connection preflight, including possible temporary login-role initialization and local
cache writes, even when the supplied SQL is read-only.

A 2026-09-03 rollback-only probe against the authorized empty staging project returned only the last
of two SELECT result sets. Consequently, `db query --file <pgtap-file>` with exit code zero is not
proof that every TAP assertion passed. Require complete TAP results, assertion totals and failure
status from a proper test runner; distinguish CI assertions from actual hosted test execution.
Never weaken a release gate because a transport omits earlier results.

Use `db push --dry-run --skip-vault` with an explicit reviewed staging reference to inspect schema
scope without synchronizing unrelated Vault secrets. A successful dry-run is a preview, not an
applied migration. Inspect existing relations, functions, migration history, users and buckets before
applying; any unexpected state requires review, not an automatic reset. Record provider-verified
metadata separately from owner-reported plan/management information.

The official CLI `2.116.0` implementation confirms that `test db --linked` still runs pg_prove in
Docker, while local `db query` forces the extended query protocol. A hosted multi-statement result
observation therefore cannot be reused as proof of local query behavior. Relevant source:
[test runner](https://github.com/supabase/cli/blob/v2.116.0/apps/cli/src/legacy/shared/legacy-test-db.handler.ts)
and [query connection](https://github.com/supabase/cli/blob/v2.116.0/apps/cli/src/legacy/shared/legacy-db-connection.sql-pg.layer.ts).

The repository SQL-report adapter leaves pgTAP's assertion functions intact. It replaces only the
reviewed final `finish()` projection with suite/hash/plan/execution/failure/diagnostic reporting and
retains ROLLBACK. See [pgTAP's implementation](https://github.com/theory/pgtap/blob/main/sql/pgtap.sql.in)
for the counter and `finish(false)` contract. Missing/malformed version evidence, absent reports, partial
counts and failures must fail closed. Counters are not a substitute for source review: this adapter
must never execute arbitrary uploaded SQL.

Validate the adapter in the isolated CI stack alongside the original pg_prove runner, including
passing, deliberately failing and count-mismatch probes. Only the expected assertion-error type
may satisfy a negative probe; a connection error is not evidence of correct failure detection.
The new runner's real PostgreSQL contract was subsequently proven at
`202c189f1f062fa20fff8219aca3a0aba66f1c79` in
[isolated run 33714502709](https://github.com/18803076512/arcfort-website/actions/runs/33714502709).
The original runner and the new SQL path each passed 74 assertions on pgTAP `1.3.3`, including the
new runner's real positive, failing-assertion and plan-mismatch self-checks. Type parity and both
17-table shadow imports also passed. This isolated result alone did not prove the hosted transport.
Later on 2026-09-03, the authorized hosted project passed the same three controls and all 74
assertions on pgTAP `1.3.3`; both exact-row shadow imports passed too. The current runbook retains
the separate hosted commands, suite hashes, type comparison and aggregate audit.

The target-only organization endpoint returned HTTP 403 after a successful authenticated project
check. Its [official contract](https://supabase.com/docs/reference/api/v1-get-an-organization)
separates organization-read access from project access. Keep the owner's Free-plan statement as
owner evidence until the plan is independently visible; do not expand access or repeatedly request
tokens to resolve a billing-metadata gap. The owner subsequently provided paired project and Billing
Dashboard screenshots as requested. Record their provenance and limitations: the Billing crop omits
the organization header, so its linkage is the scoped owner response, not an API-verified plan.

## Hosted Type-Generator Metadata

With CLI `2.116.0`, locked Prettier `3.8.4` and the same migrated schema, hosted generation on
2026-09-03 added five lines absent from the local artifact: two comments and
`Database.__InternalSupabase.PostgrestVersion = "14.5"`. The full formatted diff contained no other
change. This is provider metadata, not a different product column or relationship. Never rewrite the
canonical local type artifact or remove an unknown schema difference merely to pass a comparison.

For the hosted comparison:

1. Generate `typescript` using the explicit authorized `--project-id` and
   `--schema public,graphql_public`. Capture the non-secret type output separately from credentials.
2. Format both outputs with locked Prettier and LF endings; inspect the entire diff, not just its
   first mismatch. Local exact-file validation still runs in isolated CI.
3. Parse both with the TypeScript compiler API. Extract the `Database` type literal, allow exclusion
   only of the known `__InternalSupabase` metadata property, and require the same schema-name set.
4. Print each actual schema member with the same compiler printer and compare exactly. This checks
   tables, Row/Insert/Update, relationships, views, functions, enums and composite definitions.
5. Stop on any actual schema difference. Report bounded generator metadata separately; do not call
   the raw files byte-identical when they are not.

Both schema members matched at the reviewed hosted M1 candidate. Temporary generated output and the
credential-free inspection helper remained outside Git. This operational comparison does not change
the existing local `console:db:types:check` gate or authorize a future schema drift.

## Bounded Staging Credentials And Audit

When already authenticated and authorized for the exact staging import, obtain an existing project
server key through the official CLI with stdout/stderr captured in memory. Recheck project
ref/name/organization/region first. Select an unambiguous server credential and, for legacy JWTs,
validate its `ref` and `service_role` claims. This is use of an existing authorized credential, not
permission to create keys, widen scopes or change another project's settings.

Pass the key only through the guarded import child-process environment. Never print raw key JSON,
put a key in command arguments, write it to the operational report or enable persistent write flags.
Suppress raw provider/parse errors in this path and clear references when the operation ends. On
failure stop and inspect non-sensitive batch/audit state before any retry.

The 2026-09-03 hosted replay retained one `RECONCILED` batch after two exact-row imports. Audit events
increased as expected and were retained; idempotency applies to source rows, not to erasing history.
Final checks found no Auth users/console roles, no storage objects and no verification/release/publish
records left from tests. Two private buckets exist, but no product media files were uploaded by this
shadow-record import. Hosted Auth settings and owner bootstrap still belong to the next scoped task.

## Local Auth Configuration Is Not Hosted Auth Evidence

The M2 read-only preflight on 2026-09-03 revalidated the exact staging identity, then used its existing
public client key in memory for `GET /auth/v1/settings`. Hosted `disable_signup` was `false`, while
the repository's local TOML has `enable_signup=false`. No signup attempt, invitation, email,
password change or role grant was made. The complete non-sensitive field whitelist and proposed
handoff are in the [M2 plan](../../docs/operations/product-intelligence-console-milestone-2-plan.md).

Public Auth settings reveal selected capabilities, not SMTP configuration, redirect allowlists,
delivery success or account ownership. Missing fields remain unknown. Do not obtain a broader token,
modify a provider setting or run a real signup merely to fill those gaps without authorization.
No public signup button, no existing users and working RLS are not equivalent to disabled registration.

Before private UI work, inspect the inherited root layout as well as the child route: existing
marketing analytics, attribution, canonical metadata or commercial components can leak into a new
Console if only its child layout is considered. Layout isolation and authenticated data access are
different controls. A route-group proposal must preserve URL/source-test behavior and remain an
explicit reviewed change, not a silent full-site rearrangement.

## September 13 Local Runtime Lessons

Existing migration version records and TOML configuration are not evidence that a retained local
container uses current object definitions or Auth settings. Read the actual policy and allowlisted
provider fields before a full test. An imported catalog is not an empty SQL-fixture baseline.
Retain the original database while using separate local QA schemas/databases; do not remove real
or adopted data to make fixture counts pass. Recreating `public` can also remove platform default
privileges, so a passing rebuilt schema is not evidence of identical platform ACLs.

Pre-adoption permission denial must precede adoption-state disclosure, without changing the
authority-then-role lock order. The M3 guards now make a non-locking role check first, then retain
their locked current-role recheck. Six real SQL negative regressions established the old failure
and the repaired behavior; none of the role matrix or publication rules was loosened.

For lock contention, count the dependency chain rooted at the owned test lock holder, not only its
direct blockers. A queued caller may wait behind another blocked caller. Materialize the current
database's PID/blocker graph and use cycle-safe recursive `UNION`. A targeted real two-session
duplicate probe reproduced the old observer failure and passed after this change; this targeted
proof still does not replace a fresh complete integrated run. See PostgreSQL's
[blocking-function contract](https://www.postgresql.org/docs/17/functions-info.html#FUNCTIONS-INFO-SESSION).

Preserve failed adopted fixtures, receipts and audit history. A new test-database switch involving
database names, platform settings and ACLs needs authorization for that exact local operation; it
is not an importer rollback and must not be smuggled into the fail-closed acceptance runner.
The [current runbook](../../docs/operations/console-m3-isolated-acceptance.md#september-13-post-restart-checkpoint)
retains the concrete targets and dated partial evidence. The owner subsequently approved and
completed one exact preservation operation; see the
[scoped decision](../decisions/2026-09-13-console-m3-local-baseline-preservation.md).

## Browser Transport And Retained Local Databases

Cloning a reviewed PostgreSQL schema/database does not by itself prove the destination has the
original database-level settings and ACLs. Compare those explicitly and keep secret setting values
in memory. OID JSON output can be a string: validate the actual typed representation rather than
loosely coercing it or dropping the guard. Stop at partial checkpoints and inspect current state
before resuming an authorized preservation operation. The runbook retains the concrete proof.

For malformed JSON HTTP tests with the locked Playwright runtime, supply raw bytes. Its installed
client JSON-encodes a non-JSON string under an application/json content type, changing what the
server receives. The September 14 real HTTP probe verified the difference; keep parser rejection
distinct from authentication or schema validation rejection.

A successful command can replace the document before Playwright retrieves its response body.
Moving the retrieval earlier alone did not resolve the observed race. The M3 browser harness now
retains bytes from the real same-origin upstream response and forwards that response unchanged.
This remains a live server/database test, not a fabricated success response. Preserve browser
status/header checks, exact request data, external-request denial and post-command database checks.
Use bounded synthetic diagnostics; do not retain session state, cookies, credentials or raw private
provider output just to debug a failed assertion. A repaired existing-receipt replay is narrower
evidence than a fresh integrated run and must be reported as such.

The September 14 retained-fixture diagnostic also reproduced an App Router redirect timing issue:
after logout returned 303 and cleared cookies, `page.goto()` completed on the protected URL before
the streamed redirect reached login. The unauthorized document had no product editing control.
Wait for the actual login URL before asserting the destination, then keep the absent-control and
forbidden-command checks. Do not replace them with a successful HTTP status check or a fixed sleep.
The before/after diagnostic passed on existing synthetic accounts without changing roles, technical
rows or handler behavior. It does not close the fresh full-run gate.

For retained-baseline comparisons, label the checkpoint before loading a large adoption JSON value
and use the existing local acceptance runner's bounded 4 MiB child-process buffer. A default-buffer
`ENOBUFS` is not a database mismatch; no source comparison may be skipped because output is large.

## Interrupted Acceptance Evidence

On September 17, the fresh M3 browser phase wrote PASS for all ten scenarios before a later Windows
reboot invalidated the terminal handle. Use the report and inspected runner ordering to distinguish
completed browser/API prerequisites from unavailable overall process-exit evidence. Independently
repeat remaining read-only original-row/publication assertions and verify retained archives after
normal runtime startup. Do not reset an adopted database or repeat the whole mutable test merely
because its terminal handle disappeared. Preserve this limitation until a clean isolated run records
its final result. A browser PASS report is not itself proof of subsequent cleanup or final assertions.

## November 14 Document Refresh Observation

PR #159 main CI `43598028983` first timed out after a document upload returned HTTP 200 and its
database row reported `recorded`, while the browser table still showed `Original missing`.
An unchanged rerun of only the failed database job passed. This does not establish the refresh
failure's cause or a repair; the RFQ browser rejection recorded that day is a separate event.

The old path-only observer could combine a newly started request, an older request's late 200
response and a failure into `1 request / 1 response / 1 failure`. That aggregate does not prove
that one response stream returned headers and then failed. The global `role=alert` count also
included Next's route announcer and did not prove a Console error. A zero `pageerror` count does
not exclude errors handled internally by the router.

The test-only document refresh observer now correlates events to request objects first seen during
its observation window. Matching late events from older requests are counted separately. Response
headers, `requestfinished` and `requestfailed` remain different observations; at most eight samples
retain local ordinals, status codes, lifecycle booleans and an allowlisted failure category.
Raw URLs, headers, error strings, identifiers, response bodies and account data are not reported.
All four listeners are removed when the observation stops, and application alerts are scoped to
the document component. No reload, longer timeout or weaker application assertion is introduced.

The no-network regression reproduces the old mixed-request counterexample and independently
checks actual same-request header/failure, completion, unrelated traffic, bounded private-value
suppression and listener cleanup. These checks establish diagnostic correctness, not successful
refresh application or native service parity. The existing isolated browser/database acceptance
must still check persisted rows against the rendered table. If it fails again, use the correlated
sample and database/UI state before selecting an application change.

## November 19 Refresh Timeline And Rejection Boundary

The same upload-accepted/database-recorded/stale-row pattern recurred in PR #167's first database
job on November 18. Its unchanged failed-job rerun and subsequent main acceptance passed; neither
result establishes the refresh failure's cause. The captured abort precedes ordinary teardown,
but the old diagnostic performed asynchronous database/UI reads before serializing traffic and
cannot establish the abort's ordering relative to the locator rejection.

The test-only observer now retains relative monotonic elapsed milliseconds for request, response,
finish and failure callbacks in its existing eight request-correlated samples. Missing callbacks
remain null. The origin of this clock is observer creation, not upload completion or locator-wait
start; absolute clock values, URLs, headers, identifiers, bodies and raw error strings stay absent.
When `samplesOmitted` is nonzero, only the retained samples support request-correlated timing;
aggregate counts do not establish the omitted requests' individual lifecycle or status pairing.

The upload harness records the locator-wait start on the same clock and takes a detached, deeply
frozen traffic snapshot as the first synchronous statement when the wait rejects, before any
diagnostic awaits. Its second snapshot records the end of diagnostic reads. The initial snapshot's
membership distinguishes a failure already observed at rejection from one first observed later.
Equal rounded millisecond values cannot establish ordering. The rejection marker is an observed
catch boundary, not the precise browser timer deadline, and the catch can receive non-timeout
failures too. Observed callback timing does not establish wire timing or causal responsibility.

The live traffic API and listener cleanup remain available to the existing reference/review
diagnostics. Upload count, row assertion, locator timeout and application navigation remain
unchanged. A successful HTTP header response still does not prove complete response bytes or a
React commit; the diagnostic's later database read does not reveal the failed refresh's own read.

Deterministic no-network regressions cover before/after rejection, equal-time events, nested
snapshot detachment, lifecycle/correlation, privacy bounds and cleanup. A separate synthetic local
HTTP/browser probe can validate real 200-header/abort callbacks; it is not an application failure
reproduction. Record any fresh isolated application acceptance and its actual exit separately.

## November 27 Reference Refresh Controls And Observation

PR #175's first native database job failed at the second document reference's library refresh:
the persisted row and local success message existed while the acting table remained stale. The
same request received 200 headers and then aborted before the unchanged row wait failed. Its
unchanged failed-job retry and the main acceptance passed; no cancellation cause was established.

Thirty-two separate local synthetic production-fixture cases using the unchanged document form
and command hook all passed. Across 64 RSC 200 responses, 40 requests aborted and all 64 exact row
waits succeeded. Controlled complete-byte stream tails also allowed two transport requests to
overlap while the new row remained visible. Thus the observed network signature and transport
overlap alone do not identify an unsuccessful UI update. These are bounded controls with a
persisted-file backend and Chromium 154, not native Auth/RLS/Storage or complete-flow equivalence.

Reference/version diagnostics now use the upload path's synchronous rejection boundary before
diagnostic awaits. Bounded MIME/header-presence categories, router/console categories and passive
CDP navigation add evidence without exposing private values or changing the row assertion,
functional deadline, command sequence or navigation. Same-document history/fragment events remain
separate from cross-document navigation. CDP setup/cleanup are bounded and late work is inert.
Successful reference checks also emit a bounded completion snapshot after the original row/action/
prior-version assertions, enabling comparison with the failure boundary in the complete native flow.

Outgoing pagehide delivery could not be validated through the attempted bridges. Both DOM lifecycle
capabilities remain unavailable, and no listener/script injection ships. An empty event list does
not prove lifecycle absence. Preserve these limits and any failed observations when interpreting
future native evidence; the original refresh cause remains open. The
[dated decision](../decisions/2026-11-27-document-reference-refresh-evidence.md) owns the contract.

## December 8 Framework Refresh-Rejection Signal

The locked Next.js refresh reducer reports a rejected non-root Flight patch through an exact
log-level `REFRESH FAILED` message before retaining its previous state. Earlier observer versions
ignored log-level messages. The test-only observer now records only that exact signature as
`router_refresh_rejected`, preserving category-only privacy, bounded events, frozen snapshots and
cleanup. The signal is page/window-level, not a request correlation identifier.

A pinned Chromium 151 / Next 15.5.22 local controlled response fault retained the old document table
through the unchanged 15-second assertion and demonstrated that the new category was captured
where the baseline reported none. Healthy controls remained healthy. This deliberate non-root
response is mechanism evidence, not proof that a historical native failure followed the same path.
Six upstream response reads are separate from three measured second-refresh browser terminal
outcomes (two finished, one aborted); do not infer unmeasured first-reference terminal outcomes.

The [dated signal decision](../decisions/2026-12-08-document-refresh-rejected-signal.md) records the
exact boundary and interpretation. Preserve the December 2 first failure and successful bounded
retry separately. The real cancellation/refresh cause remains unresolved until a native failure
provides the newly distinguishable evidence; no runtime repair, reload or relaxed assertion ships.
