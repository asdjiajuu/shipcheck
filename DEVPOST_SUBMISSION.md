# ShipCheck — Devpost Submission (Codegeist 2026)

**Status: READY TO SUBMIT (checked 2026-12-16 against the Devpost checklist
email of 2026-12-15). Install link, demo video, repository and App ID are
filled in below. One item remains before submitting: the demo video must be
switched from unlisted to public on YouTube (checklist requires a public
video under five minutes; ours is 2:43).**

- **Hackathon:** Codegeist 2026 — "Build with context. Ship with confidence."
- **Devpost page:** https://codegeist2026.devpost.com
- **Deadline:** Tuesday, December 22, 2026, 12:00 PM PT (3:00 PM ET / 20:00 UTC)
- **Prize pool:** $120,000 total

---

## Title
ShipCheck — Release Readiness Agent for Jira + Confluence

## Tagline
One score, one verdict, one action list: is this release ready to ship?

## Category
**Apps for Software Teams** (1st place $15,000)

## Bonus prizes entered
- **Best Rovo Agent ($1,500)** — the Forge app includes a `rovo:agent`
  ("ShipCheck"), a `rovo:skill` (release-readiness playbook), and five
  `action` modules the agent invokes.
- **Best MCP App ($1,500)** — the Forge app exposes an MCP server via the
  `rovo:mcp` module ("ShipCheck MCP"), exposing the same five actions as
  tools to Rovo Studio and third-party MCP clients (Cursor, VS Code, Claude
  Desktop).
- **Not entered:** Best Teamwork Graph Integration (no Teamwork Graph calls),
  Best Marketplace Published App (not Marketplace-published). Stated plainly
  rather than claimed.

## Demo video
https://youtu.be/EF531S3-7mc (2:43, uploaded 2026-12-15; switch to public before submitting)

## Installation link (for judges)
https://developer.atlassian.com/console/install/b61cc232-88c6-417b-8713-15eee8221987?signature=AYABeMo5Iqb9wJct%2F5j8s7gW0CMAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB8kXsAYx5VLAEzKS1Zp4zIQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDLNU5IQ0z1ViNtkpRgIBEIA7sMmJyrL1nUSarmqXJdyuP8tka%2Fdyq5W1lE7dF1aBlsGKQg%2FtF2KF%2B%2BV8OBkC%2F3qyAtL9M9pGj0W5%2Bj4AB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE4J2EYGksMdVzlOURItXNDAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMlkMKrIj9nl3%2FWPNZAgEQgDtD2po5mIcIOGBr6db4nlUsAywmgUKG1r84OmU573A0YS8mYO0LoYEXeIO6SYR9jUf4bCnjcZ41KiaRdgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEATg2hLW2CK4%2BDH%2FUUxv2oAkAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwLQB4i2E8nUjlDbNgCARCAO6ntoAL19CGVvAMY56n05HIu%2B8%2B%2Fa3B%2BIqvP228Df3rpmODASQ%2Fzkau8vscJuMpOnc6dd2u1T25Cl3W5AgAAAAAMAAAQAAAAAAAAAAAAAAAAADh7g%2BkQEtBH%2FG0eUvOHR2H%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADLgOT1E6uhQQMk72nJsmYzDc1IrvaC%2FZ%2BMKv0s8HqC0TmmPEMBODeonAg5RJlw4weBDMs0wzjIyhcL2bXindXiwMow%3D&product=confluence&product=jira

## App ID (Developer Console)
`b61cc232-88c6-417b-8713-15eee8221987`
(full manifest ID: `ari:cloud:ecosystem::app/b61cc232-88c6-417b-8713-15eee8221987`)

## Public code repository
https://github.com/asdjiajuu/shipcheck

## What it does
Release managers audit every release by hand: which issues are blocked, who
owns nothing, which stories have no spec, which tickets have gone stale, what
has no estimate. ShipCheck turns that audit into a 0–100 readiness score with
a verdict — Ship / Ship with risks / Not ready — plus the full gap list, in
three places at once:

1. **Jira UI** — a project page and an issue panel (UI Kit) showing the score,
   the deduction breakdown, and the gap list, with one-click "Create readiness
   report".
2. **Confluence** — one click publishes a real report page in the linked space:
   score, deduction table, and every gap with its owner — the audit trail the
   release review actually reads.
3. **Rovo Chat** — ask the ShipCheck agent "Is 2.4 ready to ship?" and it
   fetches live data, scores it, explains the three biggest deductions, and
   offers to publish the report or file the gaps as Jira subtasks.
4. **Any MCP client** — the same five tools (`get-release-readiness`,
   `list-blocked-issues`, `find-issues-missing-specs`,
   `create-readiness-report`, `create-gap-subtasks`) are exposed through the
   Atlassian MCP server, so an IDE or agent can run the same audit.

The scoring is transparent and capped, so one bad issue can't sink a release
on its own: blocked −15 each (cap −45), missing Confluence spec −8 (cap −32),
unassigned −5 (cap −25), stale >14 days −5 (cap −20), unestimated −3
(cap −15). The output is assigned work, not just a chart: every gap can
become a Jira subtask under a release tracker.

## How it uses Jira, Confluence, Rovo, and MCP
- **Jira:** live issue search via Jira REST (`/rest/api/3/search/jql`) for the
  project + fix version; reads status, assignee, updated date, issue links
  (blocked-by), and story points; creates gap subtasks via
  `/rest/api/3/issue`. Scopes: `read:jira-work`, `write:jira-work`.
- **Confluence:** detects missing specs by checking issue links and
  descriptions for Confluence references; publishes the readiness report as
  a page in ADF (Atlassian Document Format) via the Confluence v2 API
  (`/wiki/api/v2/spaces` to resolve the space, `/wiki/api/v2/pages` to
  create). Scopes: `read:page:confluence`, `write:page:confluence`,
  `read:space:confluence`.
- **Rovo (agent):** a `rovo:agent` module with a system prompt, four
  conversation starters, five actions, and a follow-up prompt. The agent may
  only act through its declared tools — it never invents issue data; every
  number comes from a tool call. A `rovo:skill` module (Agent Skills spec,
  `skills/release-readiness/SKILL.md`) gives it the exact procedure: fetch
  readiness → explain the three biggest deductions → ask before creating
  pages or subtasks. Write actions always require the user to confirm the
  Confluence space key or the parent issue key first.
- **MCP:** a `rovo:mcp` module exposes the same five action keys as tools, so
  agent tools and MCP tools are literally the same code path
  (`src/index.js` handlers, re-exported in `src/mcp.js`). After install,
  enable Tools for the app in Atlassian Administration → Apps → Connected
  apps, then connect any MCP client to
  `https://mcp.atlassian.com/forge/b61cc232-88c6-417b-8713-15eee8221987`.
- **Runs on Atlassian:** the whole app runs on Forge (runtime nodejs24.x).
  No external service, no egress, no Forge LLM calls (it uses Rovo's own LLM
  via the agent, so there is no LLM billing to enable).

## Inspiration
Every software team shipping on a cadence does the same release audit by hand,
sprint after sprint, usually in a spreadsheet the week of the release — and the
audit is forgotten the moment it's done. We wanted the audit to be one number
anyone can ask for in chat, and for the result to turn into assigned work
instead of a document nobody re-opens.

## How we built it
- **Forge app** (`manifest.yml`, runtime nodejs24.x): `jira:projectPage` and
  `jira:issuePanel` (UI Kit, `src/frontend/index.jsx`), `rovo:agent`,
  `rovo:skill`, `rovo:mcp`, five `action` modules, seven `function` modules,
  and a weekly scheduled digest trigger.
- **Pure scoring core** (`src/readiness.js`, no Forge dependencies): scoring,
  gap detection, verdict thresholds, and the Confluence ADF report builder —
  unit-tested with plain `node:test` (8/8 tests pass), reused identically by
  the UI resolver, the Rovo actions, and the MCP tools.
- **Backend** (`src/index.js`): Forge resolvers + action handlers over
  `@forge/api` (Jira/Confluence REST); `src/mcp.js` re-exports the same
  handlers 1:1 for MCP.
- **Agent assets:** system prompt (`src/agent/prompt.txt`), skill playbook
  (`skills/release-readiness/SKILL.md`).
- **Demo data:** `demo-data/seed.json` (4-issue release scoring 56/100,
  "Not ready") for the video and for judge testing.

## Challenges we ran into
- **One codebase, three surfaces.** The UI, the Rovo agent, and the MCP
  server all had to agree on the same numbers. The fix was to keep all
  scoring in one dependency-free module and make every surface call it —
  no scoring logic duplicated in the frontend or the agent prompt.
- **The agent must never invent data.** Rovo agents can hallucinate issue
  details, so the prompt and the skill both hard-rule it: every number comes
  from a tool call, and write actions (Confluence page, subtasks) require
  explicit user confirmation of the space key / parent issue first.
- **Score drift in demo data.** The stale-issue rule (>14 days) means a
  fixed demo dataset scores differently as calendar days pass. The demo
  script now requires recomputing the score on recording day and reading the
  fresh number on camera instead of a baked-in figure.
- **Rovo tools that silently don't exist.** The agent answered fluently but
  never called its tools — and once invented a score. Root cause, found by
  isolating a minimal app: the manifest field is `actionVerb`, not
  `actionType`, and every action input needs a `description` or lint rejects
  the module. After the fix, the agent calls `get-release-readiness` for
  real and reports the same 56/100 as the Jira page.
- **Deprecated Confluence endpoints.** Report publishing first failed with
  401 "scope does not match" (v1 content API vs granular scopes), then 410
  Gone — Atlassian has removed the v1 space endpoint. The fix was a full
  move to the Confluence v2 API plus the `read:space:confluence` scope,
  verified end-to-end on a live site: report page created, six gap subtasks
  filed under the release tracker.

## Accomplishments that we're proud of
- A real, installable Forge app — not a mockup: Jira + Confluence REST,
  UI Kit panels, Rovo agent + skill, MCP server, scheduled digest.
- The same five tools serve the UI, the agent, and MCP clients with zero
  duplicated logic — one code path, three surfaces.
- Transparent, capped scoring with 8/8 unit tests, including edge cases
  (empty project scores 100 with no fake gaps; blocked-issue cap enforced).
- The audit output is assigned work (subtasks), not another dashboard.

## What we learned
- Agent reliability comes from constraints, not from a longer prompt: a
  small skill file with an exact procedure and a "confirm before writing"
  rule does more than pages of persona text.
- Keeping the scoring core dependency-free made it testable in seconds with
  plain Node — and made the agent/MCP/UI agreement provable instead of
  assumed.

## What's next
- Per-team scoring weights (let a team tune the deduction values and caps).
- Trend view: readiness over the last N sprints on the project page.
- Teamwork Graph integration (org context: who owns the blocked work, which
  teams are involved) — a future bonus-prize track, not claimed here.
- Marketplace listing after judge feedback.

## Built with
Forge · Jira REST API · Confluence REST API (ADF) · Rovo Agent · Rovo Skill ·
Atlassian MCP (`rovo:mcp`) · UI Kit / `@forge/react` · Node.js 24 · `node:test`

## Try it (judge setup — also in README)
1. Open the installation link above and install ShipCheck on a Jira site that
   also has Confluence (same Atlassian site).
2. In Jira, open any project → ShipCheck page → enter a project key and fix
   version → "Check readiness".
3. In Rovo Chat, open the ShipCheck agent and ask "Is 2.4 ready to ship?"
   (use a project/version that exists on your site).
4. Ask it to publish the report; give a Confluence space key when asked.
5. MCP: Atlassian Administration → Apps → Connected apps → ShipCheck →
   enable Tools; connect any MCP client to
   `https://mcp.atlassian.com/forge/b61cc232-88c6-417b-8713-15eee8221987` and call
   `get-release-readiness`.
