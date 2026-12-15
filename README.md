# ShipCheck — Release Readiness Agent for Jira + Confluence
### Atlassian Codegeist 2026 — Category: Apps for Software Teams
### Bonus prizes targeted: Best Agents (Rovo) · Best App with Atlassian MCP

## The problem
A release looks "almost done" in Jira until someone actually checks: blocked
issues nobody owns, stories with no linked Confluence spec, stale tickets that
haven't moved in two weeks, work with no estimate. Release managers today do
this audit by hand, sprint after sprint, in spreadsheets.

## What ShipCheck does
ShipCheck is a Forge app that turns that audit into one number and one action
list — and lets a Rovo agent do it in chat, or any MCP client do it from an IDE.

1. **Readiness score (0–100) + verdict** — `Ship` / `Ship with risks` /
   `Not ready` — computed from live Jira data for a project + fix version:
   blocked issues, unassigned work, missing Confluence specs, stale issues,
   missing estimates.
2. **Jira UI** — a project page and an issue panel (UI Kit) showing the score,
   the breakdown, and the gap list, with one-click "Create readiness report".
3. **Confluence report** — one click creates a real Confluence page in the
   linked space with the score, the gap table, and owners — the audit trail
   the release review actually reads.
4. **Gap subtasks** — the agent (or the UI) can create a Jira subtask per gap
   (e.g. "Add spec link to PROJ-123", "Unblock PROJ-124") so the audit
   becomes assigned work instead of a forgotten document.
5. **Rovo agent "ShipCheck"** — a `rovo:agent` with a prompt, conversation
   starters, a reusable `rovo:skill` (release-readiness playbook), and five
   actions. Ask in Rovo Chat: *"Is 2.4 ready to ship?"* and it fetches the
   data, scores it, and offers to publish the report and file the gap tasks.
6. **MCP server** — the same five actions are exposed through `rovo:mcp`, so
   any MCP-compatible client (Cursor, VS Code, Claude Desktop, Rovo Studio)
   can call them as tools, e.g. `get-release-readiness`, `create-readiness-report`.
   No external service, no egress: everything runs on Forge ("Runs on Atlassian").

## How it meets the hackathon criteria
| Criterion (20% each) | How ShipCheck addresses it |
|---|---|
| Technological Implementation | Real Forge app: Jira + Confluence REST via `@forge/api`, UI Kit panels, `rovo:agent` + `rovo:skill` + `action` + `rovo:mcp` modules, scheduled weekly digest trigger. Pure scoring logic in `src/readiness.js` with unit tests. |
| Design | One coherent flow: score → gaps → report → assigned subtasks, in Jira, in Confluence, and in Rovo Chat — same data everywhere. |
| Potential Impact | Every software team shipping on a cadence does this audit manually. The audience and the workflow are specific and real. |
| Innovation | The audit is not a dashboard: it is an *assignable agent* — the same tools serve the UI, the Rovo agent, and external MCP clients, and the output is work (subtasks), not just a chart. |
| Presentation | Demo script in `SUBMISSION.md`: 3-minute end-to-end walkthrough (project page → agent chat → Confluence page → MCP call). |

## Project layout
```
manifest.yml                  Forge manifest (modules, scopes, runtime nodejs24.x)
package.json                  @forge/api, @forge/resolver, @forge/react, @forge/bridge
src/
  readiness.js                Pure scoring logic (no Forge deps) — unit-tested
  index.js                    Forge resolvers + action handlers (Jira/Confluence API)
  mcp.js                      Thin re-exports so MCP actions map 1:1 to handlers
  frontend/index.jsx          UI Kit: Jira project page + issue panel
  agent/prompt.txt            Rovo agent system prompt (also referenced by manifest)
skills/release-readiness/     rovo:skill — SKILL.md playbook for the agent
tests/readiness.test.js       node:test unit tests for the scoring logic
demo-data/seed.json           Sample Jira issues for the demo video / local demo
SUBMISSION.md                 Devpost submission draft + demo video script
```

## How the agent / MCP angle works
- **Agent:** `rovo:agent` key `shipcheck-agent` ("ShipCheck"), prompt in
  `src/agent/prompt.txt`, conversation starters ("Is 2.4 ready to ship?",
  "What's blocking the release?", "Publish the readiness report").
  It may only act through the five declared actions — it never invents
  issue data; every number comes from a tool call.
- **Skill:** `rovo:skill` key `release-readiness`, directory
  `skills/release-readiness/` with `SKILL.md` (Agent Skills spec frontmatter).
  It tells the agent the exact order: fetch readiness → explain the three
  biggest deductions → ask before creating pages/subtasks.
- **MCP:** `rovo:mcp` key `shipcheck-mcp`, name "ShipCheck MCP", exposes the
  same five action keys as tools. After install, enable Tools for the app in
  Atlassian Administration → Apps → Connected apps, then connect any MCP
  client to `https://mcp.atlassian.com/forge/<app-id>` (the real URL is
  issued at deploy time; see Deploy steps).
- **No Forge LLM calls:** the app deliberately uses Rovo's own LLM via the
  agent instead of calling Forge LLM APIs, so there is no LLM billing and
  nothing to enable. (Codegeist notes this is optional.)

## Deploy / run (needs the owner's Atlassian account — see "Blocked" below)
Prerequisites: Node.js 22.x or 24.x, an Atlassian account, a free Atlassian
Cloud developer site (Jira + Confluence + Rovo activated).
```bash
npm install -g @forge/cli@latest   # >= 13.3.0 for rovo:mcp
forge login                        # Atlassian API token from id.atlassian.com
cd codegeist
npm install
forge deploy                       # deploys to development environment
forge install --demo-site          # or: forge install -s <your-site>.atlassian.net -p jira
                                   # install a second time for Confluence on the same site
forge tunnel                       # local dev with live reload
forge deploy -e production         # production deploy for the judges' install link
# Then in the developer console: Distribution → share the installation link
# for the Devpost submission.
```
Local logic check without any Atlassian account (works right now):
```bash
node --test tests/readiness.test.js
node -e "const {scoreRelease}=require('./src/readiness.js'); console.log(scoreRelease(require('./demo-data/seed.json').issues))"
```

## Scopes requested (manifest.yml)
`read:jira-work`, `write:jira-work` (read issues, create subtasks/comments),
`read:page:confluence`, `write:page:confluence` (find linked specs, publish the
report), `read:confluence-space.summary`, `storage:app` (cache last score).
Run `forge lint` after first deploy — it flags any scope the code uses but
the manifest omits, and the manifest can be corrected then.

## Status / what is NOT done yet
- ✅ Complete Forge app source, manifest, agent prompt, skill, MCP wiring,
  scoring logic + tests (all tests pass — see below).
- ⏳ NOT deployed or installed: that needs the owner's Atlassian account +
  API token + a developer site. No account was created, no money spent.
- ⏳ NOT submitted to Devpost; no YouTube demo video recorded yet (shot-by-shot
  script in `DEMO_VIDEO_SCRIPT.md`, ≤ 3:00; submission text ready in
  `DEVPOST_SUBMISSION.md`).
- ⏳ App ID in `manifest.yml` is a placeholder (`ari:cloud:ecosystem::app/00000000-0000-0000-0000-000000000000`).
  `forge create` / first `forge deploy` assigns the real ID — do not hand-edit
  it to a guessed value.
- ⚠️ Demo caveat: `demo-data/seed.json` scores 56/100 only when run near
  22 Nov 2026 — the stale-issue rule (>14 days) means more issues count as
  stale if the demo is recorded later in December. Recompute the score on
  recording day (one command in README) and use the fresh number on camera.

## Verification done in this workspace
- `node --test tests/readiness.test.js` — 8 tests, all passing (score math,
  verdict thresholds, gap detection, empty-project edge case). Also wired as
  `npm test`. Re-verified 2026-11-22.
- `node --check` on `src/index.js`, `src/readiness.js`, `src/mcp.js` — all OK.
- `npm install` completed 2026-11-22 (561 packages; Forge deps resolve).
  `@forge/cli` 15.1.0 installed as a devDependency (local binary, so the
  deploy machine can run `npx forge` without a global install).
- Manifest cross-check (2026-11-22, scripted): all 7 `function` handlers
  exist as exports in `src/index.js`; all 5 `action` modules map to a
  function key; `rovo:agent` actions == `rovo:mcp` tools == action keys;
  skill key referenced by the agent exists; both `resources` paths exist.
- Frontend JSX bundle-checks cleanly with esbuild (2026-11-22).
- Demo seed re-scored 2026-11-22: 56/100, "Not ready", as documented.
- Secret scan 2026-11-22 (`grep` for api keys/tokens/secrets/passwords/
  private keys): **clean** — the only hit is the README line telling the
  owner where to get her own API token from id.atlassian.com; no secret
  values anywhere in the repo. `.gitignore` covers `node_modules/`, `.forge/`,
  `*.log`.
- `forge lint` / `forge deploy` NOT run: both require `forge login` (owner's
  Atlassian account + API token). That is the first her-only step below.
- Demo video NOT recorded (needs the live deployment for real footage);
  shot-by-shot script in `DEMO_VIDEO_SCRIPT.md` (≤ 3:00).
- Devpost submission text ready in `DEVPOST_SUBMISSION.md` (placeholders for
  install link, video URL, repo URL — fill after her steps).
