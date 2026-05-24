<!--
Sync Impact Report
Version: N/A -> 1.0.0
Modified principles: N/A
Added sections: Core Principles, Governance
Removed sections: None
Templates requiring updates: Spec Kit core artifacts created under specs/001-route-hardening/
Follow-up TODOs: None
-->

# godot-devtool Constitution

Version: 1.0.0
Ratified: 2026-05-24
Last Amended: 2026-05-24

## Core Principles

### I. Capability Catalog Is The Source Of Truth

`get_capabilities` is the authoritative public route catalog. Any tool that is
advertised through `get_capabilities` MUST have route metadata, transport,
risk level, editor/runtime requirements, focused schema behavior, and a real
implementation path that matches the catalog entry. Documentation, generated
README tables, Skills, Agents, and release notes MUST not describe a tool as
available when `get_capabilities` would hide it, classify it differently, or
reject the required schema request.

### II. Live Routes Need Live Evidence

Routes using `editor_ws` or `runtime_ws` MUST be proven through the bridge state
they claim to operate on. Static source checks are useful regression guards, but
they are not enough to claim live behavior. Editor routes require editor bridge
receipts, target disambiguation when needed, and structured Dock evidence where
the Dock is part of acceptance. Runtime routes require a running game or a
connected runtime client, runtime receipts, and readback evidence such as node
properties, screenshots, input effects, debug output, or QA assertion results.

### III. Context-Budget-Safe Discovery

The default `get_capabilities` response MUST stay lightweight and omit input
schemas. Schema discovery MUST be filtered by workflow, route group, transport,
risk level, exact tool names, or query before `includeSchemas=true` is allowed.
Skills and docs MUST teach the two-stage discovery flow instead of encouraging
agents to load the full tool catalog.

### IV. Verification Before Release Claims

Release or package changes MUST run the narrow verification that matches the
change and then the sequential release gates required by the release-verify
Skill when the public tool surface, build output, addon, docs, Skills, or
release metadata are affected. Build-heavy verification commands MUST run
sequentially because they write shared build output.

### V. Bilingual And Generated Docs Stay Synchronized

When a public-facing English document has a Chinese counterpart, both MUST be
updated in the same change. Generated README tool tables MUST be regenerated
through the repository flow, not hand-edited. Historical docs may be migrated or
removed only when their durable requirements are absorbed into current Spec Kit
artifacts and all repository references are updated.

## Governance

Constitution changes require a version bump, a dated Sync Impact Report, and a
review of affected Spec Kit templates or feature artifacts. Minor wording edits
that do not change a principle patch the version. New or materially changed
principles bump the minor version. Incompatible governance changes bump the
major version.

Every new feature spec, plan, and task list MUST include a Constitution Check.
Any violation must be recorded with a reason and a simpler alternative that was
rejected. Plans with unresolved constitution violations are not implementation
ready.
