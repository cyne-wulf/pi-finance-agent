# Pi Finance Due Diligence Agent

This is a clone-and-run GitHub template repo for a Pi-powered public-company due diligence demo. The default workflow researches Cloudflare (`NET`) and produces a polished visual HTML diligence artifact using Internet-accessible public data only. The page shows both the final investment judgment and the work Pi performed to reach it.

The demo is frictionless: attendees can run the default Cloudflare prompt immediately, and the agent will not require paid API keys, account signup, local document uploads, sample PDFs, or spreadsheet files. The agent may ask lightweight preference questions when they help personalize the diligence artifact.

## Quick Start

```bash
git clone https://github.com/Cyne-wulf/pi-finance-agent
cd pi-finance-agent
pi
```

First prompt:

```text
Use the due-diligence skill to run examples/demo-cloudflare-dd.md.
```

## What The Demo Does

- Uses Cloudflare (`NET`) as the default target.
- Loads the investor profile from `.pi/demo-profile.md`.
- Uses `pi-ask-user` for optional preference capture and input-data prompts.
- Searches public Internet sources and public filings.
- Uses lazy finance MCP servers through `pi-mcp-adapter`.
- Produces `outputs/cloudflare-dd-demo/index.html` plus local CSS/JS assets.
- Shows a hero verdict, KPI tiles, Pi work timeline, evidence map, raw-to-analysis cards, diligence-lane summaries, risk heatmap, embedded memo, open questions, next diligence requests, and source log.
- Renders at least one simple chart when public financial or market data is available.

## Data Sources

The default demo uses only Internet-accessible data:

- Public web pages
- SEC filings
- Investor relations pages
- Public financial data
- Public market data
- Public macro data
- Public PDFs reachable from the Internet

The default demo does not use local document uploads, sample PDFs, spreadsheet workflows, paid services, account signup, private data rooms, or attendee-provided files.

## Pi Packages

`.pi/settings.json` loads:

- `npm:pi-web-access` for web search, URL fetch, public PDFs, GitHub repos, and cited source gathering.
- `npm:pi-ask-user` for lightweight preference capture and input-data prompts.
- `npm:pi-mcp-adapter` for lazy finance MCP access.
- `npm:pi-memctx` for the demo investor profile and later preference memory.
- `npm:@walterra/pi-charts` for simple Vega-Lite charts.
- `npm:pi-multiagent` for optional parallel diligence lanes.

The default bundle includes `pi-ask-user`, because asking attendees what they want to research or how they want the artifact framed can make the demo feel customized and reactive. It intentionally does not include `pi-docparser`, because the baseline demo should not rely on local files.

## MCP Servers

`.mcp.json` configures lazy, no-key public finance servers:

- `publicfinance`: SEC filings, XBRL facts, Treasury rates, BLS data, and macro snapshots.
- `sec-edgar`: filing discovery, 10-K/10-Q section extraction, company facts, insider transactions, and filing search.

Optional: some SEC clients recommend setting a descriptive `SEC_EDGAR_USER_AGENT`, such as:

```bash
export SEC_EDGAR_USER_AGENT="Your Name your.email@example.com"
```

The baseline demo is designed to run without requiring attendees to set this.

## Customize After The Demo

Try changing:

- `.pi/demo-profile.md` for a different investor style.
- `examples/demo-public-company-dd.md` for another public-company target.
- `.agents/skills/due-diligence/SKILL.md` to change the diligence workflow.
- `.pi/agents/` to add or modify diligence lanes.
- `templates/demo-page.html` and `templates/demo-assets/` to change the visual artifact.
- `templates/investment-memo.md` to change the embedded memo shape.
- `.agents/skills/due-diligence/references/source-quality.md` to tighten source rules.

## Manual Test Prompts

```text
Use the due-diligence skill to run examples/demo-cloudflare-dd.md.
```

```text
Run the same self-contained diligence workflow for Datadog (`DDOG`). Do not require uploads, API keys, account signup, private data rooms, or local files.
```

```text
Customize the demo profile for early-stage AI infrastructure investing, then rerun the Cloudflare visual diligence artifact.
```

## Acceptance Criteria

- Fresh clone can start Pi from the repo root.
- The default Cloudflare demo runs without requiring attendee preparation.
- Optional preference questions are allowed, but blocking setup requests are not.
- The agent only uses Internet-accessible sources.
- The Cloudflare demo creates a visual HTML artifact plus assets.
- The artifact includes citations, source log, curated raw evidence, parsed facts, red flags, open questions, next diligence requests, and an embedded memo.
- The page visibly shows Pi's evidence plan, searches, SEC/MCP pulls, parsing, lane analysis, chart rendering, and synthesis.
- Finance MCP tools are available lazily through `pi-mcp-adapter`.
- At least one chart is generated when public financial data is available.
- The repo clearly documents how to customize the agent after the baseline demo.
