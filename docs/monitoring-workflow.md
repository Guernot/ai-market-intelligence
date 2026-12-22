# Operational research workflow

The prototype is a research register / decision workspace, **not a scheduled monitoring service**. A real working process could be:

1. Define a research question, target country, commercial offering, time horizon and review owner.
2. Collect original sources; capture publication and access date externally where required, issuer, URL, claims, period and methodology. Verify original documents, eligibility, updates and closing date. No auto-fetched evidence is claimed.
3. Add opportunities and evidence in a blank user-entered workspace; use a shared origin label for reprints and syndicated statements. Mark reviewed only after inspection.
4. Compare disagreements on identical time periods, units, scope and definitions; classify context separately. Capture methodological gaps and buyer uncertainty as opposed or contextual evidence where appropriate.
5. Review the evidence register; investigate stale and unreviewed sources before prioritising. Re-assess dates and ratings at a defined cadence.
6. Export the briefing for the weekly commercial review; store datasets and briefing files in an access-controlled location appropriate for the organisation. Re-import the dataset next session. Decision notes are in the briefing export, not imported automatically.

## Official public research starting points

Relevance checked 22 December 2026. These portals were inspected as reference sources; no real notices or economic statistics were copied into the simulation.

| Source | Use | URL |
|---|---|---|
| World Bank Data Help Desk | Indicator API definitions; macro context, years and units | https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries |
| African Development Bank | Project-related procurement notices and consulting calls | https://www.afdb.org/en/documents/project-related-procurement/Procurement-notices |
| United Nations Global Marketplace | Procurement opportunities, notices and deadlines | https://www.ungm.org/Public/Notice |
| Publications Office of the European Union (TED) | Access public procurement notices | https://ted.europa.eu/en/about-ted |

For competitive intelligence add official company announcements, annual reports, regulator publications and independent research; distinguish self-reported metrics from independent validation. Do not scrape sites without checking their access requirements and terms. A future production version would need explicit connector permissions, source capture and change history, a scheduled worker, data-retention/access controls, editorial review and retry/rate-limit handling. None of these are claimed as deployed here.

## Decision gates

- Do not approach an opportunity merely because a model classified it as attractive.
- Check source and deadline; validate buyer eligibility, budget, required delivery capacity and actual need.
- Flag contradictory evidence. An attractive hypothetical market may not represent a qualified opportunity.
- Avoid copying confidential employer or customer data into the public repository. Use the local workspace; only share explicit exports after review.
