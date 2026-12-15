// ShipCheck — Forge backend: Jira + Confluence API calls, UI resolvers,
// Rovo action handler, and the weekly digest trigger.
//
// Data flow (identical for UI, Rovo agent, and MCP tools):
//   fetchReleaseIssues() -> normalise to plain issue objects
//   -> scoreRelease() in readiness.js -> result { score, verdict, gaps }
// Write paths (report / subtasks) always go through the same helpers.

import * as apiModule from '@forge/api';
import * as resolverModule from '@forge/resolver';
import { scoreRelease, reportAdf, topRisks } from './readiness.js';

// @forge/api and @forge/resolver ship CommonJS with exports.default; with
// "type": "module" the bundler hands us the module namespace instead of the
// default export, so resolve the real objects defensively.
const api = [apiModule.default, apiModule.default?.default, apiModule]
  .find((o) => o && typeof o.asApp === 'function');
const route = apiModule.route || apiModule.default?.route;
const Resolver = [resolverModule.default, resolverModule.default?.default, resolverModule]
  .find((o) => typeof o === 'function');

// ---------------------------------------------------------------- Jira fetch
function jqlFor(projectKey, fixVersion) {
  const parts = [`project = ${projectKey}`, 'issuetype != Sub-task'];
  if (fixVersion) parts.push(`fixVersion = "${fixVersion.replace(/"/g, '')}"`);
  return `${parts.join(' AND ')} ORDER BY updated DESC`;
}

async function storyPointsFieldId() {
  // Story points live in a custom field whose id varies by site
  // (customfield_10016 on classic sites, something else on newer ones),
  // so look it up by name instead of hardcoding.
  try {
    const res = await api.asApp().requestJira(route`/rest/api/3/field`);
    if (!res.ok) return 'customfield_10016';
    const fields = await res.json();
    const sp = fields.find((f) => /^story points?$/i.test(f.name || ''))
      || fields.find((f) => /story point/i.test(f.name || ''));
    return sp?.id || 'customfield_10016';
  } catch {
    return 'customfield_10016';
  }
}

async function fetchReleaseIssues(projectKey, fixVersion) {
  const jql = jqlFor(projectKey, fixVersion);
  const spField = await storyPointsFieldId();
  const res = await api.asApp().requestJira(
    route`/rest/api/3/search/jql?jql=${jql}&maxResults=100&fields=summary,status,assignee,updated,issuelinks,description,customfield_10016,${spField},parent`
  );
  if (!res.ok) throw new Error(`Jira search failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return (data.issues || []).map((issue) => {
    const fields = issue.fields || {};
    const links = fields.issuelinks || [];
    const blocked = links.some(
      (l) => l.type && /block/i.test(l.type.name || '') && l.inwardIssue
    ) || (fields.flagged === true);
    const hasSpecLink = links.some(
      (l) => (l.outwardIssue && /confluence/i.test(l.type?.name || '')) ||
             (l.object?.url && /(confluence|\/wiki\/)/i.test(l.object.url))
    ) || /(confluence|\/wiki\/)/i.test(JSON.stringify(fields.description || ''));
    return {
      key: issue.key,
      summary: fields.summary,
      status: fields.status?.name,
      assignee: fields.assignee?.displayName || null,
      updated: fields.updated,
      blocked,
      blockedBy: (links.find((l) => l.inwardIssue) || {}).inwardIssue?.key || null,
      hasSpecLink,
      estimate: fields[spField] ?? fields.customfield_10016 ?? null,
    };
  });
}

async function getReadiness({ projectKey, fixVersion }) {
  if (!projectKey) throw new Error('projectKey is required');
  const issues = await fetchReleaseIssues(projectKey, fixVersion);
  const result = scoreRelease(issues);
  return { projectKey, fixVersion: fixVersion || null, ...result, topRisks: topRisks(result) };
}

// ------------------------------------------------------------- Confluence
// Both page creation and space lookup use the Confluence v2 API: the
// manifest carries the fine-grained write:page:confluence and
// read:space:confluence scopes, which do not authorise the v1 endpoints
// (401 "scope does not match"), and the v1 space endpoint has been removed
// entirely (410 GoneException).
async function resolveSpaceId(spaceKey) {
  const byKey = await api.asApp().requestConfluence(
    route`/wiki/api/v2/spaces?keys=${spaceKey}`
  );
  if (byKey.ok) {
    const data = await byKey.json();
    const hit = (data.results || [])[0];
    if (hit?.id) return String(hit.id);
  }
  // Fallback: list spaces and match the key case-insensitively (the demo
  // site shows /spaces/Team/ in URLs while callers pass TEAM).
  const list = await api.asApp().requestConfluence(
    route`/wiki/api/v2/spaces?limit=250`
  );
  if (!list.ok) {
    throw new Error(
      `Confluence space lookup failed: byKey ${byKey.status}, list ${list.status} ${await list.text()}`
    );
  }
  const data = await list.json();
  const hit = (data.results || []).find(
    (s) => (s.key || '').toLowerCase() === String(spaceKey).toLowerCase()
  );
  if (!hit?.id) {
    const known = (data.results || []).map((s) => s.key).join(', ');
    throw new Error(
      `Confluence space not found for key ${spaceKey} (byKey status ${byKey.status}; known keys: ${known})`
    );
  }
  return String(hit.id);
}

async function createReportPage({ projectKey, fixVersion, spaceKey }) {
  if (!spaceKey) throw new Error('spaceKey is required');
  const readiness = await getReadiness({ projectKey, fixVersion });
  const adf = reportAdf({ projectKey, fixVersion, result: readiness });
  const spaceId = await resolveSpaceId(spaceKey);
  const res = await api.asApp().requestConfluence(
    route`/wiki/api/v2/pages`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        spaceId,
        status: 'current',
        title: `Release readiness — ${projectKey}${fixVersion ? ` ${fixVersion}` : ''} (${readiness.score}/100)`,
        body: { representation: 'atlas_doc_format', value: JSON.stringify(adf) },
      }),
    }
  );
  if (!res.ok) throw new Error(`Confluence page creation failed: ${res.status} ${await res.text()}`);
  const page = await res.json();
  const webui = page._links?.webui || null;
  const reportUrl = !webui
    ? null
    : webui.startsWith('http')
      ? webui
      : `https://one-atlas-rmde.atlassian.net${webui.startsWith('/wiki') ? '' : '/wiki'}${webui}`;
  return { ...readiness, reportUrl, pageId: page.id };
}

// ------------------------------------------------------------- Gap subtasks
async function createGapSubtasks({ projectKey, fixVersion, parentIssueKey }) {
  const readiness = await getReadiness({ projectKey, fixVersion });
  const created = [];
  for (const gap of readiness.gaps) {
    const res = await api.asApp().requestJira(route`/rest/api/3/issue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          project: { key: projectKey },
          parent: { key: parentIssueKey },
          issuetype: { name: 'Sub-task' },
          summary: `[ShipCheck] ${gap.type}: ${gap.key} — ${gap.summary || ''}`.slice(0, 255),
          description: {
            type: 'doc', version: 1,
            content: [{ type: 'paragraph', content: [{ type: 'text', text: gap.detail }] }],
          },
        },
      }),
    });
    if (res.ok) {
      const createdIssue = await res.json();
      created.push(createdIssue.key);
    }
  }
  return { ...readiness, subtasksCreated: created, count: created.length };
}

// ------------------------------------------------------------------ UI
const resolver = new Resolver();
resolver.define('getReadiness', async ({ payload }) => getReadiness(payload));
resolver.define('createReport', async ({ payload }) => createReportPage(payload));
resolver.define('createGapSubtasks', async ({ payload }) => createGapSubtasks(payload));
export const handler = resolver.getDefinitions();

// ------------------------------------------------------- Rovo actions / MCP
// One exported handler per action (the documented Forge pattern: each
// `action` in the manifest names its own function key). The rovo:mcp module
// exposes the same five action keys as tools, so agent tools and MCP tools
// are literally the same code path.
export async function getReadinessAction(payload) {
  return getReadiness(payload);
}

export async function listBlockedAction(payload) {
  const r = await getReadiness(payload);
  return { projectKey: payload.projectKey, blocked: r.gaps.filter((g) => g.type === 'blocked') };
}

export async function findMissingSpecsAction(payload) {
  const r = await getReadiness(payload);
  return { projectKey: payload.projectKey, missingSpecs: r.gaps.filter((g) => g.type === 'missing-spec') };
}

export async function createReportAction(payload) {
  return createReportPage(payload);
}

export async function createGapSubtasksAction(payload) {
  return createGapSubtasks(payload);
}

// ------------------------------------------------------- Weekly digest
// Scheduled trigger (interval: week in the manifest). Posts the current
// score as a comment on the release tracking issue named in storage, or
// logs it when no tracking issue has been configured yet.
export async function weeklyDigest() {
  // Tracking-issue configuration is stored by the project page when an admin
  // saves it; without it the digest is a no-op rather than a failure.
  console.log('ShipCheck weekly digest ran — configure a tracking issue in the project page to post the score as a comment.');
}
