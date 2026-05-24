# Route Hardening Data Model

## LiveRoute

Fields:
- `name`: Public MCP tool name.
- `routeGroup`: Catalog group from `get_capabilities`.
- `transport`: One of `editor_ws` or `runtime_ws` for this feature.
- `riskLevel`: Read, write, destructive, or process risk advertised to clients.
- `requiresEditor`: True for editor bridge routes.
- `requiresRuntime`: True for runtime bridge routes.
- `schemaScope`: Focused schema filter that exposes this route.
- `hardeningOutcome`: `verified`, `reclassified`, or `removed`.

Validation:
- `transport=editor_ws` requires `requiresEditor=true` and
  `requiresRuntime=false`.
- `transport=runtime_ws` requires `requiresRuntime=true`.
- A live route cannot remain advertised with `hardeningOutcome` unset.

## AddonRoute

Fields:
- `name`: Route name accepted by the Godot command router.
- `commandFile`: Addon command file that owns the route.
- `context`: `editor` or `runtime`.
- `handler`: GDScript function that executes the route.

Validation:
- Every advertised live route must map to an addon route or documented alias.
- Unknown-command fallbacks do not count as implementation.

## TargetSession

Fields:
- `projectPath`: Godot project path.
- `context`: `editor` or `runtime`.
- `sessionId`: Bridge session identifier.
- `runId`: Runtime run identifier when applicable.
- `brokerId`: Shared broker identifier when available.

Validation:
- Ambiguous matches return candidates.
- Runtime write/read tools require a selected runtime target.

## RouteFixture

Fields:
- `name`: Fixture identifier.
- `routeNames`: Covered live routes.
- `setup`: Required project, editor, or runtime state.
- `command`: Tool invocation or verifier helper.
- `evidence`: Expected receipt, readback, screenshot, debug output, or state
  change.
- `cleanup`: Stop, save, or reset action owned by the fixture.

Validation:
- A fixture must prove behavior beyond route presence for write/input routes.
- Cleanup must stop owned run instances.

## BridgeReceipt

Fields:
- `ok`: Boolean route result.
- `command`: Route name.
- `context`: Editor or runtime.
- `sessionId`: Source session.
- `runId`: Runtime run when applicable.
- `payload`: Route-specific result.
- `error`: Structured failure when `ok=false`.

Validation:
- Failed receipts must propagate as MCP errors unless the route contract
  explicitly returns per-item failures.
- Success receipts must include enough payload for acceptance readback.
