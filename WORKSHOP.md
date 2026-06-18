# FT1 Pi Finance Agent Workshop Flow

This workshop teaches attendees how to run and customize a Pi-powered due diligence agent. The baseline path requires no uploads, paid API keys, account signup, local files, or other blocking setup. Lightweight preference questions are allowed when they help attendees shape the visual diligence artifact.

## Goals

- Run a self-contained public-company diligence demo.
- Walk through a visual diligence page that shows how the agent gathered public evidence.
- Understand the role of skills, agents, templates, memory, and MCP tools.
- Customize the investor profile or target company after the baseline demo.

## 1. Clone And Run The Repo

```bash
git clone https://github.com/cyne-wulf/FT1-Pi-Finance-Agent
cd FT1-Pi-Finance-Agent
pi
```

Explain that the repo is configured locally for Pi through:

- `.pi/settings.json`
- `.mcp.json`
- `.agents/skills/due-diligence/SKILL.md`
- `.pi/demo-profile.md`

## 2. Run The Cloudflare Demo

Prompt:

```text
Use the due-diligence skill to run examples/demo-cloudflare-dd.md.
```

Expected result:

- `outputs/cloudflare-dd-demo/index.html`
- Local assets at `outputs/cloudflare-dd-demo/assets/styles.css` and `outputs/cloudflare-dd-demo/assets/demo.js`
- Hero verdict, KPI tiles, Pi work timeline, evidence map, raw-to-analysis cards, diligence lanes, risk heatmap, embedded memo, red flags, open questions, next diligence requests, and source log
- At least one chart when public financial or market data is available

The agent should not require attendee preparation. It may ask optional preference questions, but it must proceed from defaults if no extra input is provided.

## 3. Walk Through The HTML Diligence Page

Discuss:

- Hero verdict: the recommendation, confidence, timestamp, and one-line thesis.
- Pi work timeline: how profile loading, evidence planning, web search, SEC/MCP pulls, parsing, lane analysis, chart rendering, and synthesis build trust.
- Evidence map: which claims came from SEC filings, investor relations, product pages, market data, or risk sources.
- Raw-to-analysis cards: how a public excerpt or metric becomes a parsed fact and then an investment interpretation.
- Charts: where financial or market data is available, and what is a sourced metric versus an inference.
- Final judgment: how red flags, open questions, and next diligence requests temper the recommendation.

Use `.agents/skills/due-diligence/references/source-quality.md` to explain the source hierarchy.

## 4. Discuss Public Evidence Gathering

Show how the workflow uses:

- `pi-web-access` for public web evidence and cited source gathering
- `pi-ask-user` for lightweight preference capture and input-data prompts
- `pi-mcp-adapter` for lazy finance MCP access
- `publicfinance` for filings, XBRL facts, Treasury rates, BLS data, and macro snapshots
- `sec-edgar` for filing discovery, section extraction, company facts, insider transactions, and filing search
- `@walterra/pi-charts` for simple charts
- `pi-multiagent` for optional diligence lanes

No step requires local file uploads, local spreadsheets, sample PDFs, paid API keys, account signup, private data rooms, or attendee-owned files.

## 5. Modify The Investor Profile

Open `.pi/demo-profile.md` and change the style. Example:

```markdown
Investment lens:
- Early-stage AI infrastructure investor
- Values developer adoption, usage intensity, technical moat, and credible monetization
- Skeptical of undifferentiated model-wrapper claims
```

Rerun:

```text
Use the due-diligence skill to run examples/demo-cloudflare-dd.md.
```

Discuss how the artifact emphasis changed, including the dashboard, evidence cards, lane summaries, and embedded memo.

## 6. Modify The Target Company

Prompt:

```text
Run the same self-contained diligence workflow for Datadog (`DDOG`). Do not require uploads, API keys, account signup, private data rooms, or local files.
```

Discuss what changed in:

- Market framing
- Product differentiation
- Financial profile
- Competition
- Red flags

## 7. Optional Extension

Pick one:

- Add a new diligence lane in `.pi/agents/`
- Add a new artifact section in `templates/demo-page.html`
- Add a new memo section in `templates/investment-memo.md`
- Tighten evidence rules in `.agents/skills/due-diligence/references/source-quality.md`
- Add a sector-specific rubric in `.agents/skills/due-diligence/references/`

Recommended lane ideas:

- `dd-customer.md` for customer proof and case-study analysis
- `dd-security.md` for cybersecurity incident and trust posture
- `dd-ai-infra.md` for AI infrastructure adjacency

## Wrap-Up

Close by reinforcing the core pattern:

1. Encode default assumptions.
2. Ask only useful, lightweight preference questions.
3. Make evidence gathering explicit.
4. Prefer public primary sources.
5. Separate facts from inferences.
6. Make the output auditable with citations and source logs.
7. Make the agent's work visible for non-technical attendees.
8. Customize the agent through plain Markdown, HTML, CSS, and JS templates.
