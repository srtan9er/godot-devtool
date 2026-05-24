import type { GodotToolDefinition } from '../tools/definitions/types.js';

export const TOOL_LIST_MODE_ROUTER = 'router';
export const TOOL_LIST_FULL_SCHEMA_SOURCE = 'get_capabilities';
export const TOOL_LIST_ENTRY_TOOL_NAMES = ['get_capabilities', 'get_godot_version', 'list_projects'];

interface ToolCategoryEntry {
  name: string;
  count: number;
}

interface ToolCategorySummary {
  totalToolCount: number;
  entryTools: string[];
  routeGroups: ToolCategoryEntry[];
  workflows: ToolCategoryEntry[];
  transports: ToolCategoryEntry[];
  riskLevels: ToolCategoryEntry[];
}

export function createToolListPage(tools: GodotToolDefinition[]): any {
  const entryTools = entryToolDefinitions(tools);

  return withToolListMeta({
    tools: entryTools,
  }, tools);
}

function entryToolDefinitions(tools: GodotToolDefinition[]): GodotToolDefinition[] {
  const toolsByName = new Map(tools.map((tool) => [tool.name, tool]));
  return TOOL_LIST_ENTRY_TOOL_NAMES
    .map((name) => toolsByName.get(name))
    .filter((tool): tool is GodotToolDefinition => Boolean(tool));
}

function summarizeSingleCategory(tools: GodotToolDefinition[], key: string): ToolCategoryEntry[] {
  const counts = new Map<string, number>();
  for (const tool of tools) {
    const raw = tool[key];
    if (typeof raw !== 'string' || raw.length === 0) continue;
    counts.set(raw, (counts.get(raw) ?? 0) + 1);
  }
  return sortedCategoryEntries(counts);
}

function summarizeWorkflowCategories(tools: GodotToolDefinition[]): ToolCategoryEntry[] {
  const counts = new Map<string, number>();
  for (const tool of tools) {
    const workflows = tool.workflows;
    if (!Array.isArray(workflows)) continue;
    for (const workflow of workflows) {
      if (typeof workflow !== 'string' || workflow.length === 0) continue;
      counts.set(workflow, (counts.get(workflow) ?? 0) + 1);
    }
  }
  return sortedCategoryEntries(counts);
}

function sortedCategoryEntries(counts: Map<string, number>): ToolCategoryEntry[] {
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

function buildToolCategorySummary(tools: GodotToolDefinition[]): ToolCategorySummary {
  return {
    totalToolCount: tools.length,
    entryTools: [...TOOL_LIST_ENTRY_TOOL_NAMES],
    routeGroups: summarizeSingleCategory(tools, 'routeGroup'),
    workflows: summarizeWorkflowCategories(tools),
    transports: summarizeSingleCategory(tools, 'transport'),
    riskLevels: summarizeSingleCategory(tools, 'riskLevel'),
  };
}

function withToolListMeta(result: any, tools: GodotToolDefinition[]): any {
  const meta = {
    ...(result._meta ?? {}),
    toolListMode: TOOL_LIST_MODE_ROUTER,
    fullSchemaSource: TOOL_LIST_FULL_SCHEMA_SOURCE,
    fullSchemaCall: 'get_capabilities with workflow, routeGroup, toolNames, transport, riskLevel, or query plus includeSchemas=true',
    toolCategories: buildToolCategorySummary(tools),
  };

  return {
    ...result,
    _meta: meta,
  };
}
