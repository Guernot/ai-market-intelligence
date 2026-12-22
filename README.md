# AI Market Intelligence & Strategic Monitoring

> **Portfolio case study** · [View the full portfolio](https://guernot.github.io/#case-market) · [Market monitoring workspace](https://guernot.github.io/ai-market-intelligence/)
>
> **Business challenge:** Transparent market and opportunity prioritisation  
> **Demonstration:** Evidence provenance, confidence adjustment and analyst decisions.  
> **Synthetic reference:** 14 fictional opportunities · 41 fictional evidence records · 8 markets

**Evidence-led opportunity prioritisation | Competitive intelligence | Strategic monitoring | Optional AI-assisted review**

An independent portfolio project by **Guernot Exantus** (Revenue Operations, BI and business automation). A practical example of converting a research register into a transparent, actionable decision-support workspace.

## [Open the live interactive application](https://guernot.github.io/ai-market-intelligence/)

**Synthetic case study.** The demo covers 14 fictional opportunities, 41 fictional source records and eight African/European markets. No employer, customer, private or confidential records are included. All simulated deadlines, values, company names and assertions are invented. The four real public source portals are listed separately and do **not** provide the demo evidence.

## Analyst workflow

1. **Capture a lead:** market, sector, opportunity type, hypothesis, deadline, indicative value and three analyst ratings.
2. **Register evidence:** original HTTPS source URL (real workspace only), publisher, date, excerpt/paraphrase, common origin, source type, stance and review status.
3. **Triangulate:** collapse repeated source origins (including identical URLs), discount stale/unreviewed evidence, surface contradictory evidence and distinguish context from corroboration.
4. **Prioritise:** configurable business score, capped confidence adjustment and a decision gate; expired signals cannot be prioritised.
5. **Review:** inspect dossiers, compare market averages, record analyst decision and verification tasks, generate evidence-linked executive brief.
6. **Export:** dataset JSON, ranked CSV and brief JSON (with scope, decision notes and evidence). Import a validated JSON dataset or start a blank workspace to enter your own data.

The public demo has no backend, scraping, credentials, external API calls or analytics trackers. Source links open only when clicked. Session changes are not persisted automatically: export before refreshing or replacing your data. Analyst decisions are retained in the exported brief, not re-imported with the dataset.

## Run locally

No third-party runtime dependencies. Node.js 24 is tested.

```bash
cd ai-market-intelligence
node --test tests/*.test.cjs
node tools/analyze.cjs
node tools/analyze.cjs --market "Côte d’Ivoire" --csv
node tools/analyze.cjs --file market-intelligence-dataset.json
python3 -m http.server 8080 --bind 127.0.0.1 --directory web
```

Open http://127.0.0.1:8080/ in your browser. In a blank workspace choose an as-of date, enter an opportunity and add/edit evidence via its dossier. Use the source directory as a starting point for manual research.

## Architecture

| Layer | Responsibility |
| --- | --- |
| `web/demo.js` | Reproducible fictional case study and separate official portal directory |
| `web/engine.js` | Pure data validation, provenance grouping, staleness, triage, score, filtering and exports |
| `web/app.js` | Responsive analyst UI, local capture/edit, import/export, decision notes and brief |
| `tools/analyze.cjs` | Offline reusable CLI for validated JSON ranking and evidence-linked briefing |
| `tools/ai-review.cjs` | Optional consent-gated AI draft from selected evidence only |
| `tests/engine.test.cjs` | Unit and integration tests (including mocked model transport) |

## Optional AI review

The browser demo and CLI ranking are deterministic, not a live LLM. A separate local command can send selected evidence excerpts to a user-configured OpenAI Responses API model and generate structured research hypotheses and validation questions. Set your own model and API key locally; never commit the key or paste confidential records into the tool.

```bash
# Export OPENAI_API_KEY and OPENAI_MODEL securely in your local shell, then:
node tools/ai-review.cjs O01 --consent
# Or review an explicitly selected opportunity in your own exported dataset:
node tools/ai-review.cjs O01 --file market-intelligence-dataset.json --consent
```

**The --consent flag authorises transmission** of the selected opportunity's title, market, thesis and 1–30 evidence excerpts, titles, dates, source type, origin, stance, review state and evidence IDs to OpenAI. No other opportunities, analyst notes, or ranking values are sent. The model request uses `store:false`; this alone does not establish zero provider retention. The model receives no tools and cannot write, update ranking, or execute tasks. The structured schema requires evidence IDs and the client rejects unknown IDs, refusals or incomplete responses. This validates reference membership, **not whether the model's prose is semantically correct**. Model outputs are unverified drafts.

The API protocol is based on the [OpenAI Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses), checked 22 December 2026. Tests use a simulated API transport; paid/live model execution was not performed.

## Methodology and limits

[Scoring, data contract and evidence policies](docs/methodology.md) · [How to operationalise the research workflow](docs/monitoring-workflow.md)

The score is a documented prioritisation heuristic rather than an estimated win probability, a forecast, a market size, or investment advice. Ratings and evidence classifications come from analysts. Source URLs and group names do not guarantee independence or factual accuracy. Sources must be reviewed manually, especially where stakeholder interests, methodological limits or updates matter. No automatic crawler, scheduler, or real-time opportunity feed is included.

## Validation

26 automated tests cover validation, reproducibility, duplicate sources, contradictory/stale evidence, scoring, 80 weight scenarios, briefing, export safety and consent-gated model response handling. GitHub Actions runs the tests on each main-branch push.
