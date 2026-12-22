# Methodology and data contract

## Snapshot and provenance

The supplied dataset is explicitly **synthetic** (as-of 2026-12-22). Source statements and opportunity values describe fictional scenarios, not real events. A real blank workspace has mode `user-imported`, requires a valid HTTPS source URL, and records user assertions without attempting to check the source or link.

### Schema version 1

A JSON document contains `schemaVersion:1`, `mode:"synthetic"|"user-imported"`, `asOf:"YYYY-MM-DD"`, `opportunities:[]` and `evidence:[]`. Limit: 500 opportunities, 4,000 records, 5 MB browser upload. IDs are unique within each list; an evidence opportunity ID must resolve. Dates must be valid Gregorian calendar dates. Source publication date cannot be after the workspace as-of date. Synthetic evidence must have URL null; imported evidence requires HTTPS (no URL credentials). The validator reconstructs known fields; unknown input properties do not affect scores.

| Opportunity | Type / constraints |
|---|---|
| id | Unique string, 1–40 ASCII letters/digits/underscore/hyphen |
| market, sector | Nonempty strings, max 100 |
| kind | Procurement / Demand signal / Competitive move |
| title, thesis, action | Required text (max 200 / 1000 / 500) |
| deadline | ISO date or null |
| value | Nonnegative integer EUR up to 1bn or null; analyst estimate, not scored |
| fit, impact, feasibility | Integer 1–5, analyst inputs |

| Evidence | Type / constraints |
|---|---|
| id, opportunityId | Unique evidence ID / foreign key to opportunity |
| sourceType | primary / research / company / media |
| group | Shared original evidence origin; not just publication name |
| publisher, published, title | Publisher, ISO date, source title |
| excerpt | Source quote or analyst paraphrase, max 1200 characters |
| stance | support / counter / context, towards the stated opportunity hypothesis |
| review | reviewed / unreviewed (analyst classification) |
| url | HTTPS URL for user-input mode, null for synthetic mode |

An independent origin is a common origin of the evidence, not the URL domain, publication name or republisher. E.g. a company statement repeated by 10 publications is one origin. Group labels are normalised (Unicode NFKC, whitespace, lowercase); exact URLs with hash removed also join groups. This is a simple deduplication rule, not automated proof of independence; syndicated sources with different URLs must be manually grouped.

## Evidence quality

| Source type (analyst-assigned) | Weight |
|---|---:|
| Primary / original buyer or official document | 1.00 |
| Research with independently gathered evidence | 0.90 |
| Company / stakeholder statement | 0.65 |
| Media / secondary reporting | 0.45 |

These values are illustrative judgements, not calibrated reliability statistics. A source's publication age is measured in UTC calendar days against the dataset snapshot. Freshness factor = 1 for 0–30 days; 0.6 for 31–90; 0.3 for 91–180; 0 above 180. Unreviewed and contextual evidence never adds to support or opposition scores. Within each origin AND stance choose the highest quality × freshness weight. An origin can itself contain opposing statements; both stances are preserved and conflict surfaced, not averaged away. All excluded records remain visible.

Let S be summed supporting origin weights; C summed opposing origin weights.

```
confidence = round(100 × max(0, min(1, S/1.9) − 0.35 × min(1, C)))
```

"Confidence" = evidence coverage heuristic, not probability or confidence interval. Corroborated means at least two supporting origins, confidence at least 60, no counted opposing origin. Mixed support/opposition = Contested. Counter-only, Weak signal, Unverified are separate. Context is complementary information; it does not corroborate the specific opportunity.

## Business scoring

Default weights: strategic fit 30, impact 25, urgency 20, feasibility 25. Weights are configurable and normalised to sum to 1; all-zero rejected. Fit describes alignment with target offering; impact is a judgement of importance, not value; feasibility is delivery access/capability. Each is entered as integer 1–5. Urgency rating is derived: deadline 0–14 days = 5; 15–30 = 4; 31–60 = 3; beyond 60 (or no stated deadline) = 2; already passed = 0.

```
raw = 100 × (fit*wFit + impact*wImpact + urgency*wUrgency + feasibility*wFeasibility)/5
score = round(raw × (0.55 + 0.45 × confidence/100))
```

Expired deadlines always score 0 and move to end of ranking. For others, any counted opposing origin forces Resolve conflict, irrespective of score. If not Corroborated: Validate; if Corroborated and score ≥75: Prioritise; otherwise Monitor. A decision remains a human choice, recorded independently from recommendation.

### Reproducible O01 calculation

Synthetic O01 has fit=5, impact=5, feasibility=4, urgency=4 (28 days to 19 January 2027). Raw = (30×5 + 25×5 + 20×4 + 25×4)/5 = 91. E001 primary origin = 1.0 and E002 independent research origin = 0.9; E003 repeats E001 and E004 is context. S=1.9, C=0, confidence=100; score=91. This is a simulated evidence-weighted ranking, not a real project, verified source or win probability.

## Scope views and exports

The market comparison is the mean of active **opportunity** scores in each market under the current filter. It is not a country rating; unequal evidence coverage and sample selection mean it is not representative. The executive brief lists up to three highest-priority candidates and four unresolved conflicts/weak signals, with counted evidence IDs. CSV exports include the scope and formula-safe quoted values; user data beginning with spreadsheet formula-like characters is prefixed with an apostrophe. Dataset JSON exports raw data. Brief JSON includes computed result subset, scope evidence, weights and session analyst decisions. There is no persistent session storage.

## Model safety scope

The optional model review sends a selected opportunity's descriptive text and its source records only when expressly requested with --consent. The tool uses a strict JSON schema and checks field shapes and reference membership. Source excerpts are untrusted data and cannot run code, tools or alter scoring. Review model prose before any use; factual grounding can still be wrong.
