# Feature Specification: Route Hardening

Branch: `codex/route-hardening-speckit`
Created: 2026-05-24
Status: Drafted

## Summary

Harden every currently advertised `editor_ws` and `runtime_ws` route so the
public catalog only exposes live routes that can be operated, tested, and
explained with real bridge evidence. Routes that cannot satisfy this standard
must be removed from the advertised catalog or reclassified to the transport
that actually implements them.

## User Stories

### US1 - Trust the live route catalog

As an MCP client author, I can call `get_capabilities` and know that every
advertised `editor_ws` and `runtime_ws` tool has a matching Godot addon route,
targeting contract, input schema, receipt behavior, and verification fixture.

Acceptance:
- The catalog reports no live route that is missing from the editor or runtime
  command router.
- Focused schema requests for live workflows remain available without loading
  the full catalog.
- Unsupported or unimplemented live behavior is removed from the catalog rather
  than described as available.

### US2 - Verify editor routes end to end

As a maintainer, I can run route-hardening verification and prove each
`editor_ws` route works against the live editor bridge or is intentionally not
advertised.

Acceptance:
- The editor route fixture covers these 19 tools:
  `editor_add_node`, `editor_delete_node`, `editor_duplicate_node`,
  `editor_get_selection`, `editor_inspector_get_properties`,
  `editor_inspector_set_properties`, `editor_move_node`, `editor_rename_node`,
  `editor_save_scene`, `editor_select_node`, `editor_undo_redo`,
  `execute_editor_script`, `get_editor_performance`,
  `get_editor_screenshot`, `get_open_scripts`, `plugin_dock_status`,
  `plugin_reload`, `reload_plugin`, and `reload_project`.
- Write routes prove the scene or editor state changed and can be read back.
- Read routes prove they return structured data from the live editor session.
- Ambiguous editor targets return candidates instead of selecting silently.

### US3 - Verify runtime routes end to end

As a maintainer, I can run route-hardening verification and prove each
`runtime_ws` route works against a running game or is intentionally not
advertised.

Acceptance:
- The runtime route fixture covers these 22 tools:
  `capture_frames`, `click_button_by_text`, `execute_game_script`,
  `find_nearby_nodes`, `find_ui_elements`, `get_game_node_properties`,
  `get_game_scene_tree`, `get_game_screenshot`, `get_performance_monitors`,
  `monitor_properties`, `move_to`, `navigate_to`, `replay_recording`,
  `set_game_node_property`, `simulate_action`, `simulate_key`,
  `simulate_mouse_click`, `simulate_mouse_move`, `simulate_sequence`,
  `start_recording`, `stop_recording`, and `wait_for_node`.
- Runtime write/input routes prove an observable game state, input, recording,
  navigation, UI, or property effect.
- Runtime read routes prove they return data from the selected run.
- Ambiguous runtime targets return candidates keyed by `runId` or `sessionId`.

### US4 - Preserve prior release baselines

As a maintainer, I can delete the old Superpowers planning files without losing
their durable decisions.

Acceptance:
- Runtime input and recording requirements from the 2.4.0 design are preserved
  in Spec Kit research and task acceptance.
- Shared broker, multi-agent, multi-instance, target ambiguity, and workflow
  filter requirements from the 3.0.0 plan are preserved in Spec Kit research
  and plan checks.
- Roadmap, changelog, and verification scripts reference the new Spec Kit
  artifacts instead of deleted legacy Superpowers planning files.

## Functional Requirements

- FR-001: `get_capabilities` MUST remain the source of truth for route support,
  metadata, schema filtering, and workflow discovery.
- FR-002: The repository MUST maintain a generated or asserted inventory of all
  advertised `editor_ws` and `runtime_ws` tools.
- FR-003: Every live route MUST have one of these outcomes: verified executable,
  reclassified to its real transport, or removed from the catalog.
- FR-004: Verification MUST compare advertised route metadata with addon router
  support and MCP handler behavior.
- FR-005: Verification MUST include live editor and runtime fixtures for route
  families where a static assertion cannot prove behavior.
- FR-006: Failed bridge receipts MUST propagate as MCP errors rather than
  success-shaped placeholders.
- FR-007: Target ambiguity MUST be explicit for editor sessions and runtime
  runs; the server MUST not guess between multiple candidates.
- FR-008: Documentation MUST teach filtered schema discovery and avoid copying
  full schemas or the full README tool table into agent context.
- FR-009: The old Superpowers docs MUST be removed only after their durable
  requirements are absorbed into these Spec Kit artifacts.
- FR-010: `npm.cmd run verify:roadmap` MUST validate the new Spec Kit artifact
  paths and key absorbed baseline requirements.

## Non-Goals

- No full `specify init` integration is required for this migration.
- No route implementation changes are required by this documentation-only
  migration.
- No release version bump is required for creating the Spec Kit artifacts.
