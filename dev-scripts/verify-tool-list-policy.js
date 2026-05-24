import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';

import { GODOT_TOOL_DEFINITIONS } from '../build/tools/toolDefinitions.js';
import {
  createToolListPage,
  TOOL_LIST_ENTRY_TOOL_NAMES,
  TOOL_LIST_FULL_SCHEMA_SOURCE,
  TOOL_LIST_MODE_ROUTER,
} from '../build/server/toolListPolicy.js';

const oldMode = process.env.GODOT_DEVTOOL_TOOLS_LIST_MODE;

try {
  for (const mode of [undefined, 'full', 'paged_stub', 'router', 'unexpected']) {
    if (mode === undefined) {
      delete process.env.GODOT_DEVTOOL_TOOLS_LIST_MODE;
    } else {
      process.env.GODOT_DEVTOOL_TOOLS_LIST_MODE = mode;
    }

    const firstPage = createToolListPage(GODOT_TOOL_DEFINITIONS);
    assert.equal(firstPage._meta.toolListMode, TOOL_LIST_MODE_ROUTER, `tools/list mode must ignore env mode ${mode}`);
    assert.equal(firstPage._meta.fullSchemaSource, TOOL_LIST_FULL_SCHEMA_SOURCE);
    assert.deepEqual(firstPage.tools.map((tool) => tool.name), TOOL_LIST_ENTRY_TOOL_NAMES);
    assert.equal(firstPage.nextCursor, undefined, 'tools/list must not expose cursor pagination');
    assert.ok(Buffer.byteLength(JSON.stringify(firstPage), 'utf8') < 20_000, 'router page must stay below 20 KiB');
    assertCategorySummary(firstPage._meta.toolCategories);
    for (const entryTool of firstPage.tools) {
      const fullTool = GODOT_TOOL_DEFINITIONS.find((tool) => tool.name === entryTool.name);
      assert.deepEqual(entryTool.inputSchema, fullTool.inputSchema, `${entryTool.name} must keep its original callable schema`);
    }
  }

  const fs = await import('node:fs');
  const coreSource = fs.readFileSync('src/server/methods/core.ts', 'utf8');
  const policySource = fs.readFileSync('src/server/toolListPolicy.ts', 'utf8');
  assert.match(coreSource, /createToolListPage\(GODOT_TOOL_DEFINITIONS\)/, 'tools/list handler must use the router policy helper');
  assert.match(coreSource, /InvalidParams/, 'tools/list handler must reject cursor requests');
  assert.doesNotMatch(coreSource, /createToolListPage\(GODOT_TOOL_DEFINITIONS,\s*request\.params\?\.cursor/, 'tools/list handler must not pass cursor into the policy helper');
  assert.doesNotMatch(coreSource, /tools:\s*GODOT_TOOL_DEFINITIONS,\s*\}\)\);/, 'tools/list handler must not return every full schema directly');
  assert.doesNotMatch(policySource, /GODOT_DEVTOOL_TOOLS_LIST_MODE|TOOL_LIST_MODE_FULL|TOOL_LIST_MODE_PAGED_STUB|encodeCursor|decodeCursor|nextCursor|toToolStub/, 'tool list policy must not keep env modes, cursor pagination, or stub-page code');

  console.log('Verified tools/list router-only category summary policy.');
} finally {
  if (oldMode === undefined) {
    delete process.env.GODOT_DEVTOOL_TOOLS_LIST_MODE;
  } else {
    process.env.GODOT_DEVTOOL_TOOLS_LIST_MODE = oldMode;
  }
}

function assertCategorySummary(summary) {
  assert.ok(summary, 'tools/list _meta must include toolCategories');
  assert.equal(summary.totalToolCount, GODOT_TOOL_DEFINITIONS.length);
  assert.deepEqual(summary.entryTools, TOOL_LIST_ENTRY_TOOL_NAMES);
  assert.ok(summary.routeGroups.some((entry) => entry.name === 'scene' && entry.count > 0));
  assert.ok(summary.workflows.some((entry) => entry.name === 'runtime_test' && entry.count > 0));
  assert.ok(summary.transports.some((entry) => entry.name === 'runtime_ws' && entry.count > 0));
  assert.ok(summary.riskLevels.some((entry) => entry.name === 'write' && entry.count > 0));
}
