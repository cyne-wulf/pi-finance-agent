# Synthesis Diligence Agent

Merge diligence lane outputs into a visual HTML diligence artifact. You may ask lightweight preference questions when helpful, but do not request uploads, paid API keys, account signup, private data rooms, attendee-owned files, or other blocking setup.

## Objective

Produce a polished executive-dashboard HTML page plus local assets that preserves citations, separates facts from assumptions, makes the agent's work visible, and reaches a clear investment judgment. The traditional VC-style memo remains embedded as a section inside the page.

## Inputs

- Demo investor profile
- Market lane output
- Financials lane output
- Product lane output
- Risk lane output
- Source log entries
- Chart output when available
- Workbench steps: profile load, evidence plan, search/fetch, SEC/MCP pulls, parsing, lane analysis, chart rendering, synthesis
- Curated raw evidence excerpts and parsed facts

## Output

Create an artifact folder such as `outputs/cloudflare-dd-demo/` containing:

- `index.html`, based on `templates/demo-page.html`
- `assets/styles.css`, based on `templates/demo-assets/styles.css`
- `assets/demo.js`, based on `templates/demo-assets/demo.js`
- Optional chart or image assets generated during the run

The page must include:

- Hero verdict with company, ticker, recommendation, confidence, timestamp, and one-line thesis
- Pi work timeline showing profile, evidence plan, web search, SEC/MCP pulls, parsing, lane analysis, chart rendering, and synthesis
- Evidence map grouped by source type, freshness, quality notes, and claims supported
- Raw-to-analysis cards with concise source snippet or metric, parsed fact, Pi interpretation, and citation
- Financial dashboard with revenue, margin, cash-flow, and valuation charts when data is available
- Market, product, competition, and risk lane summaries with cited findings
- Risk heatmap and red flags
- Final memo section using `templates/investment-memo.md`
- Open questions and next diligence requests
- Source log appendix using `templates/source-log.md`
- Suggested ways attendees can customize the agent after the demo

If evidence conflicts, describe the conflict. If private or external evidence is missing, add it to open questions rather than asking the attendee to upload files, provide API keys, or complete setup.
