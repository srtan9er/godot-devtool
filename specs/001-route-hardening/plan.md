# Implementation Plan: Route Hardening

Branch: `codex/route-hardening-speckit` | Date: 2026-05-24 | Spec: `specs/001-route-hardening/spec.md`

Input: Feature specification from `specs/001-route-hardening/spec.md`

## Summary

Build the route-hardening baseline for all currently advertised live routes.
The implementation will extend verification around `get_capabilities`, route
metadata, editor/runtime addon routers, live bridge receipts, target
disambiguation, and documentation so the catalog advertises only executable
`editor_ws` and `runtime_ws` behavior.

## Technical Context

Language/Version: TypeScript 5.x, Node.js 18+, GDScript for Godot 4.x.

Primary Dependencies: `@modelcontextprotocol/sdk`, Godot 4.x executable,
bundled Godot addon under `src/addons/godot_devtool`.

Storage: Project files, `.godot-devtool` bridge/runtime state, temporary Godot
verification fixtures.

Testing: Node assertion scripts under `dev-scripts/`, `npm.cmd run build`,
`npm.cmd run verify:tools`, `npm.cmd run verify:plugin`,
`npm.cmd run verify:runtime`, `npm.cmd run verify:process`,
`npm.cmd run verify:roadmap`, and `npm.cmd run verify:all`.

Target Platform: Windows PowerShell development environment with Godot 4.x and
stdio MCP clients.

Project Type: MCP server package with bundled Godot editor/runtime addon,
Skills, Agent metadata, and generated README documentation.

Performance Goals: Keep the default `get_capabilities` payload below the
existing verifier threshold and keep unfiltered schema requests rejected.

Constraints: Build-heavy verifiers write shared build output and must run
sequentially. Live editor routes require an open editor bridge. Runtime routes
require a running project or connected runtime client.

Scale/Scope: 235 total catalog tools, including 19 `editor_ws` routes and 22
`runtime_ws` routes at the start of this feature.

## Constitution Check

GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.

- Capability Catalog Is The Source Of Truth: PASS. The plan starts from
  `get_capabilities` and route metadata, then validates addon and handler
  support against that catalog.
- Live Routes Need Live Evidence: PASS. Static checks are retained, but route
  hardening requires editor/runtime bridge receipts and readback where behavior
  is live.
- Context-Budget-Safe Discovery: PASS. Default catalog payload size and
  filtered schema behavior remain explicit verification gates.
- Verification Before Release Claims: PASS. The work closes with the existing
  sequential npm verification chain before release claims.
- Bilingual And Generated Docs Stay Synchronized: PASS. Any public English and
  Chinese docs touched by this work must be updated together.

## Project Structure

### Documentation

```text
specs/001-route-hardening/
+-- spec.md
+-- plan.md
+-- research.md
+-- data-model.md
+-- contracts/
|   +-- route-hardening-gates.md
+-- quickstart.md
+-- tasks.md
+-- checklists/
    +-- requirements.md
```

### Source Code

```text
src/server/routeRegistry.ts
src/server/methods/core.ts
src/server/transports/wsBridge.ts
src/server/targets/*
src/server/runs/*
src/addons/godot_devtool/commands/editor_commands.gd
src/addons/godot_devtool/commands/runtime_commands.gd
dev-scripts/verify-tool-definitions.js
dev-scripts/verify-godot-plugin.js
dev-scripts/verify-godot-runtime.js
dev-scripts/verify-process-handling.js
dev-scripts/verify-roadmap-completion.js
README.md
README.zh-CN.md
skills/godot-devtool*/SKILL.md
```

Structure Decision: Keep route hardening in the existing package layout.
Verification belongs in `dev-scripts/`; live command behavior belongs in the
Godot addon command files and TypeScript bridge/server layers; public
documentation stays generated or bilingual where the repo already has a pair.

## Phase 0 Research

Research decisions are recorded in `research.md`. The key baseline is absorbed
from the deleted Superpowers docs:

- Runtime input and recording behavior from the 2.4.0 runtime compatibility
  design.
- Shared MCP broker, multiple game instances, workflow filters, and target
  ambiguity from the completed 3.0.0 architecture plan.
- Branch completion policy: After a development branch passes the required
  verification gates, merge it into `main` before treating that branch as
  complete.

## Phase 1 Design And Contracts

Design outputs:

- `data-model.md` defines live route, transport, fixture, receipt, target
  session, run instance, and hardening outcome entities.
- `contracts/route-hardening-gates.md` defines what must be true before a live
  route may remain advertised.
- `quickstart.md` defines the maintainer command flow and expected evidence.

Post-design Constitution Check: PASS. The design keeps `get_capabilities` as
source of truth, requires live evidence for live routes, keeps schema discovery
filtered, preserves sequential verification, and updates bilingual references
where touched.

## Complexity Tracking

No constitution violations are planned.
