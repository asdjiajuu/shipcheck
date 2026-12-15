# ShipCheck — Demo Video Script (≤ 3:00)

**Purpose:** 3-minute end-to-end demo for the Codegeist 2026 Devpost submission.
Devpost requires a video under 5 minutes; this script runs **2:55** so judges see
the whole flow inside the first 3 minutes.

**⚠️ LIVE FOOTAGE REQUIRES HER DEPLOYMENT.** Every shot below shows the real
Forge app running on a real Atlassian developer site (Jira + Confluence +
Rovo). That footage cannot be recorded until she completes: `forge login` →
`forge deploy` → `forge install` on her free developer site. Do **not** fake
these shots with slides or a mockup — judges check the install link, and a
mockup-only video scores badly on Technical Implementation.

**Pre-recording checklist (recording day)**
1. Production deploy done (`forge deploy -e production`) and app installed on
   the demo site (Jira + Confluence on the same site).
2. Demo project as seeded 2026-12-13 on one-atlas-rmde.atlassian.net:
   project key `PROJ`, fix version `2.4` — PROJ-1 release tracker,
   PROJ-2 sandbox, PROJ-3 SSO login flow (Done, 3 pts, spec link),
   PROJ-4 Payments webhook retry (In Progress, 5 pts, **blocked by PROJ-2,
   unassigned**), PROJ-5 Export audit log (unassigned, no estimate),
   PROJ-6 Mobile offline banner. Verified live 2026-12-14: **56/100,
   Not ready**, page and Rovo agent tool call agree.
3. **Recompute the score on recording day first** — the stale-issue rule
   (>14 days without update) means the score drifts as calendar days pass.
   Run `node -e "const {scoreRelease}=require('./src/readiness.js'); console.log(scoreRelease(require('./demo-data/seed.json').issues))"`
   (or check live in Jira) and read the **fresh number** on camera. The
   56/100 figure was verified live on 2026-12-14; demo issues were seeded
   2026-12-13 and stale means >14 days untouched, so no new stale deduction
   lands before the 2026-12-22 deadline — but still read the on-screen
   number, never the script's.
4. Screen: 1920×1080, browser zoom 100%, hide bookmarks bar, no personal
   tabs, no API tokens or passwords visible at any point. Mic check; quiet room.
5. Confluence space `TEAM` exists; the parent issue PROJ-1 (release tracker) exists for the gap subtasks.

---

## Shot list

### Shot 1 — The problem (0:00–0:20)
**On screen:** Jira board for project PROJ, version 2.4. Cursor hovers
PROJ-4 (blocked, no assignee) and PROJ-5 (no linked Confluence page,
no estimate).
**Narration:** "Every release looks almost done — until someone actually
checks. Which issues are blocked? Who owns nothing? Which stories have no
spec? Release managers do this audit by hand, sprint after sprint."
**Action:** None — slow pan across the board. No clicking yet.

### Shot 2 — Jira project page: the score (0:20–1:15)
**On screen:** Jira → project PROJ → ShipCheck page. Type project key `PROJ`,
fix version `2.4`, click **Check readiness**.
**Narration:** "ShipCheck turns the audit into one number. I open the
ShipCheck page, enter the project and version, and check. Fifty-six out of
one hundred — Not ready. One blocked issue, one unassigned, two stories with
no spec, one stale, one unestimated — every deduction listed, with the issue
key next to it. Nothing is a guess; every number comes from live Jira data."
**Action:** Click Check readiness; let the score, verdict lozenge, deduction
breakdown and gap list render fully on screen; pause 3 seconds on the gap
list so it is readable. *(Use the fresh score from the pre-recording check
if it is no longer 56 — say the real number.)*

### Shot 3 — Rovo Chat: the agent (1:15–2:05)
**On screen:** Rovo Chat, ShipCheck agent open. Type: "Is 2.4 ready to ship?"
**Narration:** "The same check, in chat. I ask the ShipCheck agent — is 2.4
ready to ship? It calls the tools, not its memory: same score, same verdict.
Then it explains the three biggest deductions in plain language, and offers
one next step — publish the report, or file the gaps as work."
**Action:** Send the message; let the agent's tool calls and answer appear.
Pause on the agent's "three biggest deductions" paragraph and its next-step
offer. Do not cut mid-answer.

### Shot 4 — Confluence report + gap subtasks (2:05–2:40)
**On screen:** Still in Rovo Chat. Reply: "Yes — publish it to space TEAM,
and file subtasks under PROJ-1." Cut to the new Confluence page, then to
Jira showing the new subtasks.
**Narration:** "I confirm the space, and the agent publishes the report — a
real Confluence page with the score, the deduction table, and every gap.
Then it files one subtask per gap, so the audit becomes assigned work
instead of a forgotten document. Here they are, in Jira, under the release
tracker."
**Action:** Show the Confluence page title with score + verdict, scroll the
gap table briefly, then switch to Jira and show the created subtasks
(`[ShipCheck] blocked: PROJ-4 …` etc.). Keep each view on screen ≥5 s.

### Shot 5 — MCP: the same tools, third surface (2:40–2:55)
**On screen:** MCP client (Cursor / VS Code) connected to the ShipCheck MCP
server; call `get-release-readiness` with `{"projectKey": "PROJ",
"fixVersion": "2.4"}`.
**Narration:** "And the same five tools are an MCP server. From my IDE I call
`get-release-readiness` — same score, same gaps. One codebase: Jira, Rovo
Chat, and any MCP client. Everything runs on Forge — no external service."
**Action:** Run the tool call; show the JSON result with the matching score.
Hold the result on screen.

### Shot 6 — Close (2:55–3:00)
**On screen:** ShipCheck project page, score visible. Title card:
"ShipCheck — Release Readiness Agent · Forge · Jira + Confluence + Rovo + MCP".
**Narration:** "ShipCheck — know before you ship."
**Action:** Fade out. Total runtime **≤ 3:00**.

---

## What NOT to show
- No API tokens, no `forge login` terminal, no Atlassian admin screens with
  personal details.
- No hardcoded numbers: every score on screen must come from the live app.
- No slides-only segment — the whole video is the app working.

## After recording
- Upload to YouTube as **Unlisted**, title: "ShipCheck — Release Readiness
  Agent for Jira + Confluence (Codegeist 2026)".
- Paste the YouTube URL into `DEVPOST_SUBMISSION.md` (Demo video field) and
  into the Devpost submission form.
- Re-check the install link still works before submitting (see
  `DEVPOST_SUBMISSION.md`).
