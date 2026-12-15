// ShipCheck MCP entrypoint — thin re-export.
// The manifest's rovo:mcp module points at the same five action keys as the
// Rovo agent, and each action names its own function in index.js,
// so MCP tools and agent tools are literally the same code path. This file
// exists so an MCP client / reviewer can see the 1:1 mapping in one place:
//
//   MCP tool                    -> action key               -> handler (index.js)
//   get-release-readiness       -> get-release-readiness    -> getReadinessAction
//   list-blocked-issues         -> list-blocked-issues      -> listBlockedAction
//   find-issues-missing-specs   -> find-issues-missing-specs -> findMissingSpecsAction
//   create-readiness-report     -> create-readiness-report  -> createReportAction
//   create-gap-subtasks         -> create-gap-subtasks      -> createGapSubtasksAction
export { getReadinessAction, listBlockedAction, findMissingSpecsAction, createReportAction, createGapSubtasksAction } from './index.js';
