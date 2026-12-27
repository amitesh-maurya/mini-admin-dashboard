<!-- projectdocs:generated doc=AI_CODING_RULES schema=1 -->
# AI Coding Rules

> **Purpose:** How AI agents must write current, working code for the versions used in this repository.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_CODING_RULES.modern-code hash=ce345a78ab -->
## Modern code only

- Check the declared version of the language or framework before writing code, and use only syntax and APIs available in it.
- Do not use deprecated or removed APIs, even when existing examples or training data use them.
- If you are not sure an API exists in the installed version, read its installed types, source or official documentation. Never guess names, options or packages.
- Use the current tools and libraries that developers of this language use today. Do not add deprecated or abandoned packages.
- Run the format, lint, type-check and test commands after the change and fix new errors and deprecation warnings. Do not silence them.
<!-- projectdocs:end id=AI_CODING_RULES.modern-code -->

<!-- projectdocs:begin id=AI_CODING_RULES.quality hash=1b275a803b -->
## Error-free code

- Read the whole function and its callers before editing it.
- Handle empty, invalid and failing cases, not only the successful one. Never swallow an error.
- Write complete code: no placeholders, invented data or "rest of the code here" comments.
- Keep the change small. Do not reformat, rename or modernize unrelated code.
- Before adding a package, confirm that it exists in the official registry, is maintained and is really needed.
- When a check cannot be run, say which one and why. Do not describe the code as error-free.
<!-- projectdocs:end id=AI_CODING_RULES.quality -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
