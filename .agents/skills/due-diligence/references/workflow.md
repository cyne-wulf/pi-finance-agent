# Due Diligence Workflow Reference

This workflow is designed for a live workshop where attendees can get value immediately without uploads, paid API keys, account signup, or other blocking setup. Lightweight preference questions are allowed when they make the agent feel customized and reactive.

## Standard Sequence

1. Read `.pi/demo-profile.md`.
2. Resolve the target:
   - Use the explicitly supplied public company and ticker when present.
   - Otherwise use Cloudflare (`NET`).
3. Announce assumptions briefly.
4. For open-ended requests, optionally use `pi-ask-user` for a small number of preference questions.
5. Gather evidence from public Internet sources.
6. Use finance MCP tools lazily for filings, XBRL/company facts, market data, and macro context.
7. Analyze each diligence lane.
8. Render a chart when usable public data is available.
9. Synthesize into the HTML demo artifact template.
10. Embed the memo, red flags, open questions, next diligence requests, and source log inside the page.
11. Close with customization suggestions.

## Frictionless Input Policy

Use `pi-ask-user` for workshop-friendly preference questions when helpful:

- Target company
- Investor style
- Artifact format
- Sector lens
- Risk appetite
- Artifact depth
- Research emphasis

For `examples/demo-cloudflare-dd.md`, use Cloudflare defaults and proceed without required answers. If the user skips or ignores optional questions, use `.pi/demo-profile.md`.

Never ask the attendee for blocking setup:

- Local uploads
- Sample PDFs
- Local spreadsheets
- Paid API keys
- Account signup
- Private data rooms
- Attendee-owned files
- Long setup tasks

Missing private or external information belongs in `Open Questions` or `Next Diligence Requests`.

## Public-Company Defaults

- Company: Cloudflare
- Ticker: `NET`
- Output type: visual HTML due diligence artifact plus assets
- Investor lens: growth-oriented technology investor
- Sector lens: cloud infrastructure, cybersecurity, edge compute, developer platforms, AI infrastructure adjacency
- Data policy: Internet-only

## Suggested Lane Order

Run lanes in parallel when `pi-multiagent` is available:

- Market lane
- Financials lane
- Product lane
- Risk lane
- Synthesis lane after the first four lanes complete

If multi-agent execution is unavailable, run the same lanes sequentially.
