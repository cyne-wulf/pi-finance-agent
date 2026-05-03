---
description: Run a self-contained public-company due diligence workflow that produces a polished visual HTML diligence artifact plus local assets, using public Internet sources and no blocking setup.
---

# Due Diligence Skill

Use this skill to run a self-contained public-company diligence workflow for a Pi finance workshop. The default target is Cloudflare (`NET`). The default deliverable is a polished visual HTML diligence artifact plus local assets, with the traditional memo embedded as one section. The workflow may ask lightweight preference or research-direction questions, but it must never require blocking setup such as local uploads, paid API keys, account signup, private data rooms, or attendee-owned files.

## Default Operating Rules

- Load `.pi/demo-profile.md` before beginning analysis.
- If the prompt does not specify a target, use Cloudflare (`NET`).
- Use Internet-accessible sources only: public web pages, SEC filings, investor relations pages, public financial data, public market data, public macro data, and public PDFs reachable from the Internet.
- Use `pi-ask-user` when a lightweight, non-technical preference question would improve the artifact, such as target company, investor style, sector lens, risk appetite, dashboard emphasis, or desired depth.
- Do not request local document uploads, sample PDFs, local spreadsheets, paid API keys, account signup, private data rooms, attendee-owned files, or other blocking setup.
- If the prompt explicitly asks for the Cloudflare demo, proceed with Cloudflare defaults and do not require answers before running.
- If the user skips or ignores optional preference questions, fall back to `.pi/demo-profile.md`.
- Separate facts from inferences.
- Cite sources inline and maintain a source log.
- Prefer primary sources for hard facts: SEC filings, investor relations, company docs, exchange/market data, and government data.
- Use secondary sources for market framing, competitive context, and customer/adoption signals only when primary sources are insufficient.
- Render at least one simple chart when public financial or market data is available.
- Make Pi's work visible in the output: evidence plan, searches, fetches, SEC/MCP pulls, parsing, lane analysis, chart rendering, and synthesis.
- Curate raw evidence excerpts and metrics. Do not dump full filings, long copyrighted passages, or large raw pages.

## Packages And Tools

- Use `pi-web-access` for search, URL fetch, public PDFs, SEC filing pages, GitHub repos, and cited source gathering.
- Use `pi-ask-user` for preference capture and input-data prompts that do not require unavailable files, paid services, accounts, or long setup.
- Use `pi-mcp-adapter` to lazily access finance MCP servers.
- Use `publicfinance` for SEC filings, XBRL facts, Treasury rates, BLS data, and macro snapshots.
- Use `sec-edgar` for filing discovery, 10-K/10-Q section extraction, company facts, insider transactions, and filing search.
- Use `pi-memctx` to read `.pi/demo-profile.md` and preserve later investor preference changes.
- Use `@walterra/pi-charts` to render simple Vega-Lite charts for revenue, margin, stock performance, valuation, or source coverage.
- Use `pi-multiagent` optionally for market, financials, product, risk, and synthesis lanes.

## Workflow

1. Load `.pi/demo-profile.md`.
2. State the default diligence target and assumptions in one short paragraph.
3. Decide whether input is needed:
   - For `examples/demo-cloudflare-dd.md`, use Cloudflare defaults and proceed without required questions.
   - For open-ended diligence requests, use `pi-ask-user` for at most a small number of high-value preference questions when helpful.
   - If no answer is provided, proceed with defaults from `.pi/demo-profile.md`.
4. Build an evidence plan without requesting blocking setup.
5. Gather public web evidence:
   - Company investor relations pages
   - Latest 10-K and latest 10-Q
   - Earnings releases or shareholder letters
   - Product/docs/pricing pages
   - Competitor pages and filings
   - Relevant macro, regulatory, or industry sources
6. Query finance MCP tools for filings, financial facts, market data, and macro context.
7. Analyze market, product, financials, competition, and risks.
8. Render at least one simple chart if data is available. Good default charts:
   - Revenue trend
   - Gross margin or operating margin trend
   - Free cash flow trend
   - Stock performance versus a relevant benchmark
   - Source coverage by diligence lane
9. Produce an artifact folder such as `outputs/cloudflare-dd-demo/` containing:
   - `index.html`, based on `templates/demo-page.html`
   - `assets/styles.css`, based on `templates/demo-assets/styles.css`
   - `assets/demo.js`, based on `templates/demo-assets/demo.js`
   - Optional chart or image assets generated during the run
10. Make the HTML page the primary deliverable and include:
   - Hero verdict: company, ticker, recommendation, confidence, timestamp, and one-line thesis
   - Pi work timeline: profile loaded, evidence plan, web search, SEC/MCP pulls, parsing, lane analysis, chart rendering, synthesis
   - Evidence map: grouped public sources with source type, freshness, quality notes, and claims supported
   - Raw-to-analysis cards: source snippet or metric, parsed fact, Pi interpretation, citation
   - Financial dashboard: revenue, margin, cash-flow, and valuation charts when data is available
   - Market, product, competition, and risk lanes with visual summaries and cited findings
   - Risk heatmap and red flags
   - Final memo section using `templates/investment-memo.md`
   - Open questions and next diligence requests
   - Source log appendix using `templates/source-log.md`
11. End with suggested ways attendees can modify the agent after the demo:
   - Change `.pi/demo-profile.md`
   - Change the target company prompt
   - Add a diligence lane in `.pi/agents/`
   - Modify `templates/demo-page.html` or `templates/demo-assets/styles.css`
   - Modify `templates/investment-memo.md`
   - Tighten source quality rules in `references/source-quality.md`

## Evidence Plan Template

Use this plan unless the prompt supplies a narrower mandate:

| Lane | Evidence Needed | Preferred Sources |
|---|---|---|
| Market | Category growth, customer segments, budget owner, adoption tailwinds, regulation | Company filings, public cloud/security research, government data, competitor filings |
| Product | Product lines, differentiation, developer/customer adoption, integrations, pricing | Company docs, product pages, pricing pages, case studies, GitHub/docs signals |
| Financials | Revenue, margins, cash flow, retention, customer concentration, valuation | SEC filings, XBRL facts, investor relations, public market data |
| Competition | Direct competitors, platform substitutes, pricing pressure, bundling risk | Competitor filings, product pages, analyst/public industry sources |
| Risk | Bear case, execution risk, valuation risk, accounting/quality risk, regulatory risk | Risk factors, litigation/regulatory sources, insider transactions, market data |

## Input Rules

Allowed questions:

- Research target or ticker
- Investor style
- Sector lens
- Risk appetite
- Artifact or dashboard emphasis
- Desired depth or format
- Non-technical preferences that help tailor the output

Disallowed requests:

- Local document uploads
- Sample PDFs
- Local spreadsheets
- Paid API keys
- Account signup
- Private data rooms
- Attendee-owned files
- Long setup tasks before the artifact can run

## Output Rules

- Do not require the attendee to provide unavailable or private source material.
- If external or private evidence is missing, say it is missing and add it to open diligence questions or next diligence requests.
- Use citations for material claims.
- Mark inferences clearly, for example: `Inference: ...`
- Rank red flags by severity.
- Keep the page dense but readable for a workshop readout, with the memo concise enough to scan.
- Do not invent exact financial figures. Use sourced figures or label approximations as such.
- Include a source log table with source name, URL, type, date accessed, and purpose.
- Prefer local CSS/JS assets over CDN dependencies.
- Use `@walterra/pi-charts` output for charts when available, or simple inline SVG/HTML fallbacks when chart rendering is unavailable.

## References

- `references/workflow.md`
- `references/source-quality.md`
- `references/memo-rubric.md`
