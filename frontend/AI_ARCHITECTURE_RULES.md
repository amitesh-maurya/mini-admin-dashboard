<!-- projectdocs:generated doc=AI_ARCHITECTURE_RULES schema=1 -->
# AI Architecture Rules

> **Purpose:** Structural conventions derived from this codebase. Follow them unless a decision record says otherwise.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.conventions hash=48c2bc3294 -->
## Conventions to follow

- Use ES module `import`/`export` syntax, consistent with existing files.
- Write new code in TypeScript; do not add `any` or disable type checking to get code to compile.
- Use the configured path alias `@/…` for internal imports, as existing files do.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.conventions -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.hotspots hash=7f236f6087 -->
## High fan-in modules (change carefully)

| Module | Imported by |
| --- | --- |
| [src/lib/utils.ts](src/lib/utils.ts) | 20 |
| [src/components/ui/button.tsx](src/components/ui/button.tsx) | 19 |
| [src/types/index.ts](src/types/index.ts) | 17 |
| [src/context/AuthContext.tsx](src/context/AuthContext.tsx) | 15 |
| [src/components/ui/card.tsx](src/components/ui/card.tsx) | 12 |
| [src/components/ui/input.tsx](src/components/ui/input.tsx) | 7 |
| [src/components/ui/skeleton.tsx](src/components/ui/skeleton.tsx) | 7 |
| [src/services/user.service.ts](src/services/user.service.ts) | 6 |
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.hotspots -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.decisions hash=9fbb846dea -->
## Accepted decisions

_None recorded._

Do not change an accepted decision silently. Propose a superseding record with `projectdocs decision add --supersedes <ID>` and get human approval.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.decisions -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
