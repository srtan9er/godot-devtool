# Route Hardening Research

## Decision: Preserve `get_capabilities` As The Route Contract

Rationale: The current server already treats `get_capabilities` as the compact
catalog for tool name, route group, transport, risk, workflow, and schema
discovery. Route hardening should strengthen this contract instead of adding a
second registry.

Alternatives considered: Maintaining a separate manually edited route matrix was
rejected because it can drift from `src/server/routeRegistry.ts` and generated
tool definitions.

## Decision: Static Checks Are Necessary But Not Sufficient

Rationale: Existing verifiers catch many source-level regressions, such as
missing addon route names, weak placeholder markers, and stale schema behavior.
However, `editor_ws` and `runtime_ws` routes claim live behavior. They need
bridge receipts and readback evidence before maintainers can claim support.

Alternatives considered: Treating source-route presence as enough was rejected
because a route can be present in the addon while still failing target
resolution, receipt handling, runtime selection, or observable state change.

## Decision: Absorb The 2.4.0 Runtime Compatibility Baseline

Rationale: The old 2.4.0 design and plan completed the runtime input and
recording compatibility work. The durable requirements remain relevant to route
hardening:

- `simulate_key` creates `InputEventKey`, accepts numeric keycodes or Godot key
  names, validates resolution, applies `pressed`, and injects with
  `Input.parse_input_event`.
- `simulate_mouse_click` creates `InputEventMouseButton`, accepts button aliases
  and position payloads, and injects with `Input.parse_input_event`.
- `simulate_mouse_move` creates `InputEventMouseMotion`, accepts position and
  relative vectors, and injects with `Input.parse_input_event`.
- `simulate_action` validates actions against `InputMap`, supports press and
  release, clamps strength, and reports the applied strength.
- `simulate_sequence` accepts `events` or `sequence`, rejects non-array input,
  preserves per-event results, honors `delayFrames` and `delay_frames`, and
  returns `ok: false` when any event fails.
- `start_recording`, `stop_recording`, and `replay_recording` are runtime
  routes in source and installed bridge paths.
- `_input(event)` captures key, mouse button, and mouse motion events while
  recording is active.
- Recording persistence uses JSON, creates parent directories, and returns
  clear read, parse, and write errors.

Alternatives considered: Keeping the old docs as parallel historical sources was
rejected because the user requested the old docs be removed after absorption.

## Decision: Absorb The 3.0.0 Architecture Baseline

Rationale: The old 3.0.0 architecture plan completed the live bridge foundation
that route hardening depends on:

- Shared MCP broker lets multiple MCP clients or AI agents use one WebSocket
  bridge port.
- Multiple game instances are tracked by `runId`.
- `list_bridge_sessions`, `resolve_bridge_target`, and structured ambiguity
  errors prevent silent target selection.
- `broker_status`, `broker_cleanup_idle`, and broker leases expose current
  clients, pending commands, and idle cleanup state.
- `get_capabilities` workflow filters keep context small while preserving the
  full catalog.
- Runtime listener lifecycle keeps the bridge alive while a run or runtime
  client needs it, then releases the port once live state is no longer needed.
- Godot addon files are split into editor and runtime modules instead of a
  monolithic script.

The original work distribution remains useful for future route hardening:

- Worker A: `src/server/broker/*`, `src/server/targets/*`, and
  `src/server/transports/wsBridge.ts` for shared broker, leases, ambiguity, and
  remote forwarding.
- Worker B: `src/server/runs/*` for multi-instance run registry, selection,
  status, output, and process lifecycle.
- Worker C: `src/addons/godot_devtool/**` for editor bridge client, status
  dock, runtime client, and runtime state store.
- Worker D: `src/tools/**`, `src/server/handlers/core.ts`, and
  `src/server/routeRegistry.ts` for definitions, workflow filters, handler
  routing, and route metadata.

Alternatives considered: Recreating this architecture as a new design was
rejected because it is already completed, merged to main, and published in
3.0.1.

## Decision: Keep Route Hardening Verification In Existing Scripts

Rationale: The repository already uses Node assertion scripts for release gates.
Extending `dev-scripts/verify-tool-definitions.js`,
`dev-scripts/verify-godot-plugin.js`, `dev-scripts/verify-godot-runtime.js`,
and `dev-scripts/verify-process-handling.js` keeps verification local,
repeatable, and compatible with `npm.cmd run verify:all`.

Alternatives considered: Adding a new test framework was rejected because it
would increase release complexity without solving a current gap.

## Decision: Treat Local `specify.exe` As Unavailable

Rationale: In this environment, `specify.exe` fails with
`uv trampoline failed to canonicalize script path`. The migration should write
repo-native Spec Kit core artifacts directly and not depend on that shim.

Alternatives considered: Running a full `specify init` was rejected for this
change because the plan requests core documents only and the local shim is
known broken.
