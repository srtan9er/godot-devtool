# Tasks: Route Hardening

Input: `specs/001-route-hardening/spec.md` and
`specs/001-route-hardening/plan.md`

## Phase 1: Spec Kit Migration

- [ ] T001 Create `.specify/memory/constitution.md` with route catalog, live
  evidence, context-budget, verification, and bilingual-doc principles.
- [ ] T002 Create `specs/001-route-hardening/spec.md` with user stories,
  functional requirements, non-goals, and the starting 19 editor / 22 runtime
  route inventory.
- [ ] T003 Create `specs/001-route-hardening/plan.md` with technical context,
  constitution checks, project structure, research outputs, and design outputs.
- [ ] T004 [P] Create `specs/001-route-hardening/research.md` and absorb the
  old 2.4.0 runtime compatibility requirements.
- [ ] T005 [P] Extend `specs/001-route-hardening/research.md` with the old
  3.0.0 shared broker, multi-instance, target ambiguity, and worker-boundary
  baseline.
- [ ] T006 [P] Create `specs/001-route-hardening/data-model.md` with live route,
  addon route, target session, fixture, and receipt entities.
- [ ] T007 [P] Create
  `specs/001-route-hardening/contracts/route-hardening-gates.md` with catalog,
  addon, live evidence, ambiguity, docs, and release gates.
- [ ] T008 [P] Create `specs/001-route-hardening/quickstart.md` with maintainer
  verification commands and expected outcomes.
- [ ] T009 [P] Create `specs/001-route-hardening/checklists/requirements.md`
  with a requirements completeness checklist.

## Phase 2: Reference Migration

- [ ] T010 Update `ROADMAP.md` to point route-hardening work to
  `specs/001-route-hardening/plan.md`.
- [ ] T011 Update `ROADMAP.zh-CN.md` with the matching Chinese reference.
- [ ] T012 Update `CHANGELOG.md` so historical 3.0 plan wording points to the
  absorbed Spec Kit research instead of deleted Superpowers files.
- [ ] T013 Update `CHANGELOG.zh-CN.md` with the matching Chinese wording.
- [ ] T014 Update `dev-scripts/verify-roadmap-completion.js` to read and assert
  the new Spec Kit artifacts.
- [ ] T015 Delete the absorbed legacy Superpowers planning files and
  remove empty directories.

## Phase 3: Verification

- [ ] T016 Run the stale-reference search from the migration plan and confirm
  it returns no matches.
  and remove any stale references.
- [ ] T017 Run `npm.cmd run verify:roadmap`.
- [ ] T018 Run `git diff --check`.
- [ ] T019 Inspect `git status --short` and `git diff --stat` to confirm the
  diff is limited to the Spec Kit migration and required verifier/reference
  updates.
