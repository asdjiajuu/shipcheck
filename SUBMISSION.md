# ShipCheck — Devpost submission draft (Codegeist 2026)

## Category
**Apps for Software Teams**

## Bonus prizes entered
- **Best Agents — Rovo/Assignable agents** ($1,500): Forge app includes the
  `rovo:agent` module (`shipcheck-agent`), the `rovo:skill` module
  (`release-readiness`), and five `action` modules the agent invokes.
- **Best App with Atlassian MCP** ($1,500): Forge app exposes an MCP server
  via the `rovo:mcp` module (`shipcheck-mcp`), exposing the same five
  actions as tools to Rovo Studio and third-party MCP clients.
- NOT entered: Teamwork Graph, Marketplace (no TWG calls; not Marketplace
  published — say so plainly rather than claiming it).

## Short description (Devpost)
Release managers audit every release by hand: which issues are blocked, who
owns nothing, which stories have no spec. ShipCheck turns that audit into a
0–100 readiness score with a verdict, a Confluence report, and gap subtasks
— in Jira, in Rovo Chat via the ShipCheck agent, and from any MCP client.
Runs entirely on Forge; no external service.

## How it meets the technology requirement
Built on Atlassian Forge (manifest.yml, runtime nodejs24.x). Integrates with
Jira (issue search, subtask creation via REST) and Confluence (spec-link
detection, report page creation via REST). Rovo agent + MCP via
`rovo:agent` / `rovo:skill` / `action` / `rovo:mcp` modules. Installation
link: [PASTE FORGE DISTRIBUTION LINK AFTER PRODUCTION DEPLOY].

## Setup instructions for judges
1. Open the installation link and install ShipCheck on a Jira site that also
   has Confluence (same Atlassian site).
2. In Jira, open any project → ShipCheck page → enter a project key and fix
   version → "Check readiness".
3. In Rovo Chat, open the ShipCheck agent and ask "Is 2.4 ready to ship?"
   (use a project/version that exists on your site).
4. Ask it to publish the report; give a Confluence space key when asked.
5. MCP: Atlassian Administration → Apps → Connected apps → ShipCheck →
   enable Tools; connect any MCP client to
   `https://mcp.atlassian.com/forge/<app-id>` and call
   `get-release-readiness`.

## Demo video script (under 5 min; judges need watch only the first 3)
- 0:00–0:30 — Problem: release audit done by hand; show a Jira board with a
  blocked, unassigned, spec-less issue.
- 0:30–1:30 — Jira project page: run the check live; score 56/100, "Not
  ready"; gap list on screen (seed data in demo-data/seed.json).
- 1:30–2:30 — Rovo Chat: ask "Is 2.4 ready to ship?"; agent calls the tools,
  explains the three biggest deductions, offers the report.
- 2:30–3:30 — Confirm space key; Confluence report page appears with the
  score table; agent files gap subtasks; subtasks visible in Jira.
- 3:30–4:30 — MCP: same `get-release-readiness` tool called from an MCP
  client (Cursor/VS Code), same result — one codebase, three surfaces.
- 4:30–5:00 — Close: who it is for, what it costs to run (Forge only, no
  Forge LLM billing, no external service).

## Judging criteria — where to show each
- Technical Implementation: live install + real Jira/Confluence REST calls
  (not a hardcoded demo); show the manifest modules on screen briefly.
- Design: one flow across Jira → Rovo → Confluence → MCP.
- Potential Impact: every team shipping on a cadence; name the release
  manager as the user.
- Innovation: the audit output is assigned work (subtasks), not a chart.
- Presentation: end-to-end demo, no slides-only segment.
