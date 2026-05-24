# Route Hardening Gates Contract

## Catalog Gate

Before implementation is accepted:
- `get_capabilities` default response remains lightweight and omits schemas.
- Unfiltered `includeSchemas=true` is rejected.
- Focused workflow/schema requests for `live_editor` and `runtime_test` return
  only scoped tools with schemas.
- The advertised `editor_ws` and `runtime_ws` route counts match the route
  inventory used by verification.

## Addon Route Gate

Every advertised `editor_ws` route must be present in the installed editor
command router or have an explicit accepted alias.

Every advertised `runtime_ws` route must be present in the runtime command
router or have an explicit accepted alias.

Routes that fail this gate must be removed or reclassified before release.

## Live Evidence Gate

Editor routes must prove at least one of:
- A live editor receipt from the selected session.
- A saved or readback scene change for write routes.
- Machine-readable `GDT` Dock status for Dock routes.
- Structured editor data for read routes.

Runtime routes must prove at least one of:
- A live runtime receipt from the selected run.
- Scene tree or node property readback.
- Observable input, UI, recording, navigation, screenshot, or debug-output
  evidence.
- Structured runtime data for read routes.

## Target Ambiguity Gate

When more than one editor session or runtime run can satisfy a live route, the
server must return candidates and require `sessionId` or `runId` instead of
guessing.

## Documentation Gate

README, Skills, Agents, roadmap, and generated tool tables must describe only
the supported behavior. Where English and Chinese public docs both exist, both
must be updated in the same change.

## Release Gate

The following commands close route-hardening work unless the change is narrower
and explicitly justified:

```powershell
npm.cmd run build
npm.cmd run verify:tools
npm.cmd run verify:skill
npm.cmd run verify:gdscripts
npm.cmd run verify:visualizer
npm.cmd run verify:plugin
npm.cmd run verify:runtime
npm.cmd run verify:process
npm.cmd run verify:security
npm.cmd run verify:all
```

After a development branch passes the required verification gates, merge it into
`main` before treating that branch as complete.
