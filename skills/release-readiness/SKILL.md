---
name: release-readiness
description: Score a Jira release's readiness and turn the gaps into assigned work. Use when a user asks whether a release is ready to ship, what is blocking a release, which issues lack specs, or wants a readiness report published to Confluence or gap subtasks filed in Jira.
allowed-tools: get-release-readiness list-blocked-issues find-issues-missing-specs create-readiness-report create-gap-subtasks
---

# Release readiness

## When to use this skill
When the user asks about a release: readiness, blockers, missing specs,
stale work, or publishing a readiness report. Ask for the Jira project key
and fix version if the user did not provide them.

## Procedure
1. Call `get-release-readiness` with `projectKey` and optional `fixVersion`.
   This returns the 0–100 score, the verdict, the deduction breakdown, and
   the full gap list. This is the only source of numbers — do not estimate.
2. If the user asked specifically about blockers, also call
   `list-blocked-issues`. If they asked about specs, also call
   `find-issues-missing-specs`. Otherwise the readiness result already
   contains those gaps.
3. Explain the result: score, verdict, then the three largest deductions
   with example issue keys. Keep it to a short paragraph plus a list.
4. Offer exactly one next step: publish the report
   (`create-readiness-report`, needs a Confluence `spaceKey`) or file gap
   subtasks (`create-gap-subtasks`, needs a `parentIssueKey`). Do not call
   either tool until the user confirms the space key or parent issue key.
5. After a write action, report what was created: the Confluence page URL
   or the subtask keys, and the count.

## How to interpret the score
- 85–100 Ship: minor gaps only; list them, do not block the release.
- 60–84 Ship with risks: name the risks and who owns each one.
- 0–59 Not ready: lead with the verdict, then the gaps that must close
  first, starting with blocked issues.

## Errors
- If a tool returns no issues, say the project/version may be empty or
  misspelled and ask the user to check the key — do not report a score.
- If a write action fails, report the error message exactly and do not
  retry with different inputs unless the user asks.
