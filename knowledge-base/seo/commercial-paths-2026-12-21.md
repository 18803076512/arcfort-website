# English sourcing paths and market evidence

Reviewed 2026-12-21 against website base `ebe2f70`. Local candidate only.
Prioritize overseas distributors and OEM buyers on the existing English URLs.
Keep existing domestic access and catalog identifiers intact.

## From product selection to a sourcing brief

| Existing entry                                                                                     | Existing destination                             |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| MIG/MAG torch parts, TIG torch parts, plasma cutting consumables and each matching selection guide | Distributor sourcing brief and OEM project brief |
| Welding machine sourcing checklist                                                                 | Distributor sourcing brief                       |
| Private label guide                                                                                | OEM project brief                                |
| Distributor supply                                                                                 | MIG tip, TIG part, plasma and machine guides     |
| OEM service                                                                                        | MIG tip, TIG part and plasma guides              |

Both brief targets use the existing builder fragments. These are optional links.
The direct RFQ and page-specific product selection paths remain available. Do not
carry any buyer input in the URL. Each guide resolves from the existing topic map.
The added link groups opt out of snippets and speculative prefetch.

## Acceptance and rollback

- In a local production build, check 10 paths at widths 360, 390, 768, 1024, 1280 and 1440. Verify the canonical, indexing directive, single H1, keyboard activation,
  target uniqueness and the first editable control below the sticky navigation.
- Local evidence recorded 60 page-width combinations, 126 rendered links, 71
  activations including 54 brief jumps and no blocking browser errors. Live
  behavior, indexing and improvements in acquisition remain unverified.
- Reverse just the imports and calls in the two service pages, guide template and
  category template, then remove `components/content/SourcingLinks.tsx`. Keep the
  existing brief IDs, the native reporting tool and historical evidence. Rebuild
  and rerun SEO, RFQ and small-screen checks before any release.

## Measurement and open evidence

Use the [native CSV procedure](../../docs/seo/search-console-markets.md) to compare two
adjacent, completed 28-day windows for the same property and filters. Retain only
reviewed aggregates. The [historical baseline](search-console-baseline.md) cannot
support current priority markets. No fresh native export was available at review.
The connected reporting service returned a payment requirement on December 20.
No subscription was enabled. The 50-impression and 2-click floors are proposed
screening thresholds for the five commercial pages. Review candidates against
the actual product mix, query intent and qualified inquiries before localization.

Track overseas search clicks separately from observed non-brand impressions,
consent-based sessions, confirmed sales inbox receipts, first human replies and
quotes. After a GA4 web stream exists, verify consent denial, consent acceptance,
event parameters and absence of buyer data before interpreting visits. Review
the production change separately. Track the first full 28 days after publication
against the preceding comparable period and record any overlapping campaigns.

Keep sales mailbox checks independent. December 20 public DNS checks did not
resolve the domain's DMARC record. Verify all sending sources, alignment, report
destination and rollback before considering DNS changes. Public SPF or DKIM
records alone cannot establish inbox delivery. No provider settings changed.
