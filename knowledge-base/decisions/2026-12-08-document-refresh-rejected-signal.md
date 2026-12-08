# Observe The Framework Refresh-Rejection Signal

Date: 2026-12-08. Scope: test-only Console document-refresh diagnostics. This extends the
[November 27 evidence contract](2026-11-27-document-reference-refresh-evidence.md); it does not
change application refresh, publication or data-authority behavior.

## Evidence And The Missing Observation

The December 2 main workflow `46970190954` failed its first database job at the second document
reference's library refresh. The command succeeded and a later independent read found the new
reference, but the acting browser did not display it within the unchanged 15-second assertion.
The same source passed PR acceptance and one unchanged failed-database-only retry. The first
failure, successful quality execution and database retry remain separate release evidence.

Both healthy and failed native observations include an HTTP 200 Flight response followed by an
abort. That signature remains insufficient to identify a failed refresh or its cause. The later
database read does not expose the failed refresh's own server read or decoded response.

Source review of locked Next.js `15.5.22` identifies a narrower observable path: its
`refresh-reducer` emits `console.log("REFRESH FAILED")` when a normalized Flight patch is not a
root render, then returns the previous router state. The existing observer only inspects error
and warning console messages, so it cannot report this log-level signal. An empty prior
`browserEvents` array therefore does not rule out this branch.

## Decision

Capture only the exact `log` message `REFRESH FAILED` as the fixed category
`router_refresh_rejected`. Keep other log/info/debug messages excluded. Existing error/warning
classification remains unchanged. Do not serialize message text, URLs, query values, header values,
identifiers, cookies, tokens or stacks; retain only the fixed category and relative observer time.

The console signal belongs to the page observation window, not a particular request ordinal.
Presence does not identify which overlapping request or navigation produced it. Retain the
separate request-correlated traffic samples and their omission/capability limits; callback timing
alone must not be turned into request causality.

Preserve the eight-event cap, omission counts, frozen detached snapshots, failure timing boundary,
late-event inertness and owned-listener cleanup. An unavailable metadata getter stays a diagnostic
failure, not a replacement for the original functional assertion or error.

The native first-reference, receipt replay, second-version, exact-row assertions, 15-second deadline,
write sequence and application navigation remain unchanged. No reload, second write, longer timeout
or less strict success condition is added.

## Verification And Interpretation

Verify the missing signal against the unchanged observer, then exercise the fixed observer with
exact and near-match messages, private prefixes/suffixes, other levels, unavailable getters,
bounded overflow, frozen rejection membership and post-stop events. Keep existing correlation,
privacy and navigation-cleanup regressions.

A controlled local framework probe may deliberately supply a non-root Flight patch to distinguish
this branch from a healthy refresh. Record the real framework/browser versions, imported source
hashes, actual exit, injected response boundary and retained stale-row observation. A successful
controlled probe establishes the observation mechanism, not that the native server emitted that
patch or that the historical bug has been reproduced or fixed. Pinned-browser parity alone is not
native Auth, RLS, Storage or complete-workflow parity.

The December 8 controlled probe used locked Next.js `15.5.22`, Playwright `1.62.1` and repository-
pinned Chromium `151.0.7922.34`. Two independent healthy controls rendered the exact second
reference. One intentionally modified Flight entry retained its final four fields but gained a
non-root segment path. The genuine reducer emitted the fixed marker, kept the old table, and the
unchanged 15,000 ms row wait rejected after 15,001 ms. The old observer recorded no marker category;
the new observer recorded it in the synchronous frozen rejection snapshot.

All six upstream route-fetched bodies returned HTTP 200 Flight responses. Only three second-
refresh browser terminal outcomes were measured: two finished and the controlled fault aborted.
The three first-reference terminal outcomes were not collected. Do not equate an upstream body
read with a completed browser request, or extrapolate a six-request terminal total. The preliminary
short-window observation and corrected initial summary remain separate from the final report.
This deliberate response fault reproduced a mechanism; the native historical cause remains open.

When a future native failure includes this signal, inspect the exact refresh request's tree/patch
boundary. If it does not, do not infer a successful patch: other silent rejection, incomplete
payload or discarded-action paths remain possible. Choose an application repair only after the
failing boundary is supported by evidence.

## Boundaries And Reversal

Public and private application components, product facts, media, compatibility, database schema,
provider/account settings, runtime dependencies, URLs, SEO and RFQ delivery are unchanged. All
reproduction data must remain synthetic in a disposable local fixture; no retained or hosted data
may be reset or used as a test target.

Retain this test-only signal if it is useful and privacy-bounded. Remove or update it when a future
locked framework version changes the marker, log level or meaning; an absent message must never
be promoted into proof of a healthy refresh. Roll back this scoped diagnostic commit if it changes
acceptance behavior or leaks private data, while retaining prior failure evidence.
