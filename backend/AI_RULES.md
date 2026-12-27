<!-- projectdocs:generated doc=AI_RULES schema=1 -->
# AI Rules

> **Purpose:** Mandatory working rules for AI coding agents (and humans) changing this repository.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_RULES.workflow hash=bb6c90c1bd -->
## Required workflow

```text
READ
  ↓
UNDERSTAND
  ↓
SEARCH EXISTING IMPLEMENTATION
  ↓
PLAN
  ↓
IMPACT ANALYSIS
  ↓
IMPLEMENT
  ↓
TEST
  ↓
VERIFY
  ↓
DOCUMENT
  ↓
REPORT
```

Do not skip steps. If a step cannot be completed, say so in the report.
<!-- projectdocs:end id=AI_RULES.workflow -->

<!-- projectdocs:begin id=AI_RULES.rules hash=a2c5d93f49 -->
## Rules

- Inspect the current implementation before changing it.
- Search for existing functionality before building a replacement.
- Follow the established naming, structure and the installed framework versions listed below.
- Avoid unnecessary dependencies and architectural rewrites.
- Preserve backward compatibility unless a breaking change is explicitly required.
- Never weaken authentication, authorization or data-isolation protections to make a feature work.
- Never expose or commit secrets.
- Never disable meaningful tests just to make CI pass.
- Never claim tests passed unless they were actually executed successfully in this session.
- Never mark incomplete functionality as production-ready.
- Never silently rewrite an accepted architecture decision.
- Update relevant documentation after implementation.
- Report modified files, tests run, results, failures, limitations and unresolved risks.
<!-- projectdocs:end id=AI_RULES.rules -->

<!-- projectdocs:begin id=AI_RULES.project-facts hash=897b4084d9 -->
## Project facts (from repository evidence)

- Languages: JavaScript, TypeScript
- Frameworks: Express (^4.22.3)
- Data: MongoDB (^9.13.6), Mongoose (^9.13.6)
- Validation: express-validator (^7.3.2)
- Package manager: `npm` — use it; do not mix package managers or commit a different lockfile.
<!-- projectdocs:end id=AI_RULES.project-facts -->

<!-- projectdocs:begin id=AI_RULES.commands hash=e43b59b482 -->
## Commands

Package manager: `npm`.

| Directory | Command | Runs |
| --- | --- | --- |
| `.` | `npm run build` | `tsc -p tsconfig.build.json` |
| `.` | `npm run dev` | `tsx watch src/server.ts` |
| `.` | `npm run lint` | `eslint . --max-warnings=0` |
| `.` | `npm start` | `node dist/server.js` |
| `.` | `npm test` | `tsx --test "src/**/*.test.ts"` |
| `.` | `npm run typecheck` | `tsc --noEmit` |
<!-- projectdocs:end id=AI_RULES.commands -->

<!-- projectdocs:begin id=AI_RULES.related hash=8b5debcf7b -->
## Related rule files

- [AGENTS.md](AGENTS.md) — the mandatory quality gate to pass before a task is complete
- [AI_CODING_RULES.md](AI_CODING_RULES.md) — modern syntax and error-free code
- [AI_ARCHITECTURE_RULES.md](AI_ARCHITECTURE_RULES.md) — structure and conventions
- [AI_SECURITY_RULES.md](AI_SECURITY_RULES.md) — security boundaries
- [AI_TESTING_RULES.md](AI_TESTING_RULES.md) — testing obligations
- [AI_CHANGE_CONTROL.md](AI_CHANGE_CONTROL.md) — impact analysis and reporting
<!-- projectdocs:end id=AI_RULES.related -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
