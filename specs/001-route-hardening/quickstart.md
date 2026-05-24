# Route Hardening Quickstart

## 1. Confirm The Catalog

```powershell
npm.cmd run build
node --input-type=module -e "import('./build/tools/toolDefinitions.js').then(m=>{const by=t=>m.GODOT_TOOL_DEFINITIONS.filter(x=>x.transport===t).map(x=>x.name).sort(); console.log(JSON.stringify({editor_ws:by('editor_ws'),runtime_ws:by('runtime_ws')}, null, 2));})"
```

Expected:
- 19 `editor_ws` tools at the start of this feature.
- 22 `runtime_ws` tools at the start of this feature.
- Any route count change is explained by a verified route addition, removal, or
  reclassification.

## 2. Verify Static Route Contracts

```powershell
npm.cmd run verify:tools
npm.cmd run verify:plugin
```

Expected:
- Tool metadata is complete.
- Addon command routers expose advertised live routes.
- Weak placeholder implementation markers are absent.

## 3. Verify Runtime Baseline

```powershell
npm.cmd run verify:runtime
npm.cmd run verify:process
```

Expected:
- Runtime input and recording checks still cover `Input.parse_input_event`,
  `InputMap.has_action`, sequence failure propagation, recording persistence,
  and replay parsing.
- Process and bridge lifecycle checks preserve shared broker and target
  behavior.

## 4. Verify Roadmap And Spec Kit References

```powershell
npm.cmd run verify:roadmap
$legacy = 'docs/' + 'superpowers'
$runtime = '2026-05-07' + '-2.4.0'
$architecture = '2026-05-14' + '-3.0.0'
rg -n "$legacy|$runtime|$architecture" .
```

Expected:
- Roadmap verification reads the Spec Kit artifacts.
- The stale-reference search returns no matches.

## 5. Close The Release Gate

```powershell
npm.cmd run verify:all
git diff --check
git status --short
```

Expected:
- All repository verification passes.
- No trailing whitespace is reported.
- The diff contains route-hardening Spec Kit artifacts and required reference
  updates only.
