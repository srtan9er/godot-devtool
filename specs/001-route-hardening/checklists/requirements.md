# Requirements Checklist: Route Hardening

## Completeness

- [x] The spec identifies the route-hardening goal and why it exists.
- [x] The spec lists all currently advertised `editor_ws` routes.
- [x] The spec lists all currently advertised `runtime_ws` routes.
- [x] The spec defines what happens to routes that cannot be verified.
- [x] The plan identifies the real source files and verifier surfaces.
- [x] The research absorbs the deleted 2.4.0 runtime compatibility baseline.
- [x] The research absorbs the deleted 3.0.0 architecture baseline.
- [x] The contract defines catalog, addon, live evidence, ambiguity, docs, and
  release gates.
- [x] The quickstart gives concrete commands and expected results.

## Ambiguity Review

- [x] "Hardening" is defined as verified executable, reclassified, or removed.
- [x] "Live evidence" is defined separately for editor and runtime routes.
- [x] "Source of truth" is tied to `get_capabilities`.
- [x] "Core documents" excludes full `specify init` scaffolding.
- [x] Deleted Superpowers docs have explicit replacement artifacts.

## Implementation Readiness

- [x] Tasks use `T###` identifiers.
- [x] Parallel-safe documentation tasks are marked `[P]`.
- [x] Verification commands are executable from the repository root.
- [x] No local `specify.exe` command is required.
