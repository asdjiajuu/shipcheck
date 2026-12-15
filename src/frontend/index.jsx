import React, { useState } from 'react';
import ForgeReconciler, { Text, Heading, Button, Lozenge, SectionMessage, Stack, Textfield } from '@forge/react';
import { invoke } from '@forge/bridge';

// ShipCheck UI Kit frontend — used by both the Jira project page and the
// issue panel (same component; the panel passes the issue's project key).
// All data comes from the Forge resolvers in src/index.js; the component
// never hardcodes issue data.

const VERDICT_TONE = { Ship: 'success', 'Ship with risks': 'moved', 'Not ready': 'removed' };

function App() {
  const [projectKey, setProjectKey] = useState('');
  const [fixVersion, setFixVersion] = useState('');
  const [spaceKey, setSpaceKey] = useState('');
  const [result, setResult] = useState(null);
  const [reportUrl, setReportUrl] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function check() {
    setBusy(true); setError(null);
    try {
      const r = await invoke('getReadiness', { projectKey, fixVersion: fixVersion || undefined });
      setResult(r);
    } catch (e) { setError(String(e?.message || e)); }
    setBusy(false);
  }

  async function publishReport() {
    setBusy(true); setError(null);
    try {
      const r = await invoke('createReport', { projectKey, fixVersion: fixVersion || undefined, spaceKey });
      setReportUrl(r.reportUrl);
    } catch (e) { setError(String(e?.message || e)); }
    setBusy(false);
  }

  return (
    <Stack space="space.200">
      <Heading as="h1">ShipCheck — Release Readiness</Heading>
      <Text>Score a release from live Jira data: blocked, unassigned, missing-spec, stale and unestimated work.</Text>
      {error && <SectionMessage title="Something went wrong" appearance="error"><Text>{error}</Text></SectionMessage>}
      <Textfield label="Project key" value={projectKey} onChange={(e) => setProjectKey(e.target.value)} placeholder="e.g. PROJ" />
      <Textfield label="Fix version (optional)" value={fixVersion} onChange={(e) => setFixVersion(e.target.value)} placeholder="e.g. 2.4" />
      <Textfield label="Confluence space key (for the report)" value={spaceKey} onChange={(e) => setSpaceKey(e.target.value)} placeholder="e.g. TEAM" />
      <Button onClick={check} isDisabled={busy || !projectKey}>{busy ? 'Checking…' : 'Check readiness'}</Button>
      {result && (
        <Stack space="space.100">
          <Heading as="h2">Score: {result.score}/100</Heading>
          <Lozenge appearance={VERDICT_TONE[result.verdict] || 'default'}>{result.verdict}</Lozenge>
          <Text>{result.totalIssues} issues in scope.</Text>
          {Object.entries(result.breakdown).map(([type, v]) => (
            <Text key={type}>{type}: {v.count} issue(s), −{v.deduction}</Text>
          ))}
          {result.gaps.slice(0, 10).map((g) => (
            <Text key={`${g.type}-${g.key}`}>• {g.key} [{g.type}] — {g.detail}</Text>
          ))}
          {result.gaps.length > 10 && <Text>…and {result.gaps.length - 10} more gaps.</Text>}
          <Button onClick={publishReport} isDisabled={busy || !spaceKey}>
            Publish report to Confluence
          </Button>
          {reportUrl && <Text>Report published: {reportUrl}</Text>}
        </Stack>
      )}
    </Stack>
  );
}

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
