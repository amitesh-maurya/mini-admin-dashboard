<!-- projectdocs:generated doc=AGENTS schema=1 -->
# Agent Instructions

> **Purpose:** Entry point for AI coding agents working in this repository.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AGENTS.overview hash=65ec926397 -->
## Repository

| Application | Kind | Path |
| --- | --- | --- |
| frontend | web-frontend | `.` |

- Languages: JavaScript, TypeScript
- Frameworks: Next.js (^16.5.3), React (^19.3.1)
- Validation: Zod (^4.6.7)
<!-- projectdocs:end id=AGENTS.overview -->

<!-- projectdocs:begin id=AGENTS.workflow hash=8bb99ba6cb -->
## Workflow (mandatory)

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
<!-- projectdocs:end id=AGENTS.workflow -->

<!-- projectdocs:begin id=AGENTS.quality-gate hash=275c9d7451 -->
## Mandatory code quality and anti-cheat gate

These rules apply to every task and every AI agent. A task is not complete until they are met.

1. **Run every check, fast to slow:** before reporting a task complete, run these commands in this order and report the real exit code of each one. Fix the cause of a failure, then run all of them again.

| Check | Directory | Command |
| --- | --- | --- |
| types | `.` | `npm run typecheck` |
| lint | `.` | `npm run lint` |
| unused code | `.` | `npm run knip` |
| imports | `.` | `npm run arch` |
| secrets | `.` | `gitleaks git --redact` |

Not set up in this project: tests (`test` script). Report these as "not set up", never as passed, and suggest adding them in a separate change.

If a command cannot run (for example `gitleaks` is not installed), report it as "not run" with the reason.

2. **Never weaken a check:** do not silence a failure with `as any`, `@ts-ignore`, `@ts-nocheck`, `eslint-disable`, `.skip`, by skipping, deleting or loosening tests, by changing the configuration of a check, or by relaxing security, manifest or parity guards. Only the project owner can approve an exception, before it is made.
3. **Keep logic pure:** put business calculations, sign-in and role decisions, parsers and state transitions in plain modules without framework code, and cover them with unit tests.
4. **Test what must be refused:** every new API route, socket event or privileged screen needs negative tests: wrong role, wrong owner, expired or revoked token, and missing permission.
5. **No secrets:** never commit or log secrets, tokens, one-time codes, keystores or private keys. Before a commit, also run `gitleaks git --staged --redact`; it must find nothing.
<!-- projectdocs:end id=AGENTS.quality-gate -->

<!-- projectdocs:begin id=AGENTS.commands hash=7f90367a24 -->
## Commands

Package manager: `npm`.

| Directory | Command | Runs |
| --- | --- | --- |
| `.` | `npm run build` | `next build` |
| `.` | `npm run dev` | `next dev` |
| `.` | `npm run lint` | `eslint . --max-warnings=0` |
| `.` | `npm start` | `next start` |
| `.` | `npm run typecheck` | `tsc --noEmit` |
<!-- projectdocs:end id=AGENTS.commands -->

<!-- projectdocs:begin id=AGENTS.modern-code hash=a20ede29f3 -->
## Modern, error-free code (mandatory)

- Check the declared version of the language or framework before writing code, and use only syntax and APIs available in it.
- Do not use deprecated or removed APIs, even when existing examples or training data use them.
- If you are not sure an API exists in the installed version, read its installed types, source or official documentation. Never guess names, options or packages.
- Use the current tools and libraries that developers of this language use today. Do not add deprecated or abandoned packages.
- Run the format, lint, type-check and test commands after the change and fix new errors and deprecation warnings. Do not silence them.
<!-- projectdocs:end id=AGENTS.modern-code -->

<!-- projectdocs:begin id=AGENTS.rules hash=6c5f4b80b9 -->
## Read before changing code

- [AI_RULES.md](AI_RULES.md) — core rules (never weaken security, never fake test results, report honestly)
- [AI_CODING_RULES.md](AI_CODING_RULES.md) — how to write current, working code
- [AI_ARCHITECTURE_RULES.md](AI_ARCHITECTURE_RULES.md), [AI_SECURITY_RULES.md](AI_SECURITY_RULES.md), [AI_TESTING_RULES.md](AI_TESTING_RULES.md), [AI_CHANGE_CONTROL.md](AI_CHANGE_CONTROL.md)
<!-- projectdocs:end id=AGENTS.rules -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
