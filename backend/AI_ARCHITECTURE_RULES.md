<!-- projectdocs:generated doc=AI_ARCHITECTURE_RULES schema=1 -->
# AI Architecture Rules

> **Purpose:** Structural conventions derived from this codebase. Follow them unless a decision record says otherwise.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.conventions hash=723a4fcc5d -->
## Conventions to follow

- Keep the layering: route definitions (e.g. [src/routes/auth.routes.ts](src/routes/auth.routes.ts)) → controllers (e.g. [src/controllers/auth.controller.ts](src/controllers/auth.controller.ts)) → services (e.g. [src/services/auth.service.ts](src/services/auth.service.ts)) → models (e.g. [src/models/Project.ts](src/models/Project.ts)). Do not put data access in route files.
- Use ES module `import`/`export` syntax, consistent with existing files.
- Write new code in TypeScript; do not add `any` or disable type checking to get code to compile.
- Use the existing data layer (Mongoose). Do not introduce another ORM or query builder.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.conventions -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.hotspots hash=f209d94642 -->
## High fan-in modules (change carefully)

| Module | Imported by |
| --- | --- |
| [src/types/index.ts](src/types/index.ts) | 10 |
| [src/utils/AppError.ts](src/utils/AppError.ts) | 6 |
| [src/models/User.ts](src/models/User.ts) | 5 |
| [src/middleware/auth.middleware.ts](src/middleware/auth.middleware.ts) | 5 |
| [src/utils/asyncHandler.ts](src/utils/asyncHandler.ts) | 4 |
| [src/models/Project.ts](src/models/Project.ts) | 3 |
| [src/middleware/validate.middleware.ts](src/middleware/validate.middleware.ts) | 3 |
| [src/utils/escapeRegex.ts](src/utils/escapeRegex.ts) | 3 |
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.hotspots -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.decisions hash=9fbb846dea -->
## Accepted decisions

_None recorded._

Do not change an accepted decision silently. Propose a superseding record with `projectdocs decision add --supersedes <ID>` and get human approval.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.decisions -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
