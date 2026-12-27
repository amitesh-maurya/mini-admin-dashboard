<!-- projectdocs:generated doc=AI_TESTING_RULES schema=1 -->
# AI Testing Rules

> **Purpose:** Testing obligations for every change and how tests are organized here.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_TESTING_RULES.rules hash=49af8dc3fa -->
## Rules

- Run the relevant test commands after every change and report the exact commands and their real output.
- Never claim tests passed unless they were executed successfully in this session. If tests could not be run, say so.
- Never delete, skip (`.skip`, `xit`) or weaken assertions of meaningful tests to make CI pass.
- Add or update tests for changed behavior, especially endpoints, authorization rules and data writes.
- Do not use real credentials, production data or live third-party services in tests.
<!-- projectdocs:end id=AI_TESTING_RULES.rules -->

<!-- projectdocs:begin id=AI_TESTING_RULES.frameworks hash=c939c2789f -->
## Frameworks and commands

- `npm test` in `.`
<!-- projectdocs:end id=AI_TESTING_RULES.frameworks -->

<!-- projectdocs:begin id=AI_TESTING_RULES.layout hash=3a952541d2 -->
## Where tests live

| Location · naming | Files |
| --- | --- |
| `(co-located) · *.test.*` | 2 |

Follow the dominant pattern when adding tests.
<!-- projectdocs:end id=AI_TESTING_RULES.layout -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
