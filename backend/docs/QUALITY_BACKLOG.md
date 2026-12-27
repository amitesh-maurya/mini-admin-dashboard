# Quality backlog

Violations that existed before the quality gate was added. New code must not add any. Remove an entry when it is fixed.

## When there are too many to fix at once

Never switch a rule off. Record the old violations, so that only new ones fail. The project owner approves this step.

| Check | How to record old violations |
| --- | --- |
| ESLint | `npx eslint . --suppress-all` records them in a file next to package.json; commit it. |
| Imports | `npx depcruise-baseline src --config .dependency-cruiser.cjs` records them in a file next to the configuration; commit it. Then add `--ignore-known` to the `arch` script. |
| Unused code | Knip has no baseline. List what is left in the table below, and remove it step by step. |

## Open items

| Check | What | How to finish it |
| --- | --- | --- |
