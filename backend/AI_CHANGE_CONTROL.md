<!-- projectdocs:generated doc=AI_CHANGE_CONTROL schema=1 -->
# AI Change Control

> **Purpose:** How to scope, assess, document and report every change.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_CHANGE_CONTROL.impact hash=452c37b98f -->
## Before implementing

- Run `projectdocs impact "<describe the change>"` and review every affected endpoint, model, test, configuration name and document.
- Search for existing implementations; extend them instead of duplicating behavior.
- If the change contradicts an accepted decision record, stop and ask for a superseding decision.
<!-- projectdocs:end id=AI_CHANGE_CONTROL.impact -->

<!-- projectdocs:begin id=AI_CHANGE_CONTROL.sensitive hash=bd76372ef6 -->
## Changes that require explicit human review

- Authentication, sessions, tokens and authorization checks
- Database schema, models and migrations
<!-- projectdocs:end id=AI_CHANGE_CONTROL.sensitive -->

<!-- projectdocs:begin id=AI_CHANGE_CONTROL.compatibility hash=132af787ab -->
## Compatibility

- Preserve public API shapes, routes, environment variable names and database columns unless a breaking change was explicitly requested.
- When renaming or removing anything, search all callers (including other repositories and mobile clients) first.
<!-- projectdocs:end id=AI_CHANGE_CONTROL.compatibility -->

<!-- projectdocs:begin id=AI_CHANGE_CONTROL.after hash=5b3ed4de2f -->
## After implementing

- Run `projectdocs verify` and `projectdocs update` (review the diff), then `projectdocs update --apply` if the proposed documentation changes are correct.
- Record significant changes in the development log and decision records.
<!-- projectdocs:end id=AI_CHANGE_CONTROL.after -->

<!-- projectdocs:begin id=AI_CHANGE_CONTROL.report hash=723d5a6edc -->
## Report template

```markdown
## Change report
- Modified files:
- Behavior change:
- Tests run (exact commands + real results):
- Failures / skipped checks:
- Documentation updated:
- Limitations and unresolved risks:
```
<!-- projectdocs:end id=AI_CHANGE_CONTROL.report -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
