# Issue tracker: Backlog.md

Tasks and PRDs for this repo are Markdown files in `backlog/tasks/`, managed with the [Backlog.md](https://github.com/MrLesk/Backlog.md) CLI. Run it as `bun run backlog <command>`. Never use `npx backlog`: that is another package.

The repo is public, so tasks are too: keep private details, internal ticket keys and teammate names out of them.

## Conventions

- **Change tasks with the CLI**, never by hand: it keeps the history and the links between tasks correct.
- **Guides**: for task-writing guidance, run `bun run backlog agent-instructions <guide>` (`task-creation`, `task-execution`, `task-finalization` or `records`). The rules in this file win.
- **Create**: `bun run backlog task create "<title>" -d "<body>" --ac "<criterion>" -l <label>`
- **Read**: `bun run backlog task view <id> --plain` shows the body and the comments.
- **List**: `bun run backlog task list --plain`. Add `--ready`, `--labels <label>`, `--parent <id>`, `--search "<words>"` or `--json`.
- **Comment**: `bun run backlog task edit <id> --comment "<text>" --comment-author @<name>`
- **Labels**: `--add-label <label>` and `--remove-label <label>` on `task edit`.
- **Close**: check each verified criterion with `--check-ac <n>`, then run `bun run backlog task edit <id> -s Done --final-summary "<result>"`
- **Reject**: comment with the reason, add the `wontfix` label, then run `bun run backlog task archive <id>`.
- **Ask the owner**: `bun run backlog task ask <id> "<question>"`. It shows under "Waiting for you" on the board, and `task answer <id> <n> "<answer>"` records the reply.
- **Board**: the owner runs `bun run backlog browser`.

Commit a task's change with the work it describes, and name the task (`TASK-26`) in the commit body. A task change reaches other sessions when it is on `main`; the CLI also reads the other worktrees on this machine.

Tasks 17 to 32 keep the number of the GitHub issue they came from. A `#N` in older commits and docs is that issue. Issues closed before the move on 2026-12-26 stay on GitHub, with no task.

## What stays on GitHub

Renovate writes its `Dependency Dashboard` to issue #23. Do not copy it into a task. For any `gh` call, prefix `GH_TOKEN=$(gh auth token --user Fullchee)`; never run `gh auth switch`.

## Pull requests as a triage surface

**PRs as a request surface: no.** _(Set to `yes` if this repo treats external PRs as feature requests; `/triage` reads this flag.)_

## When a skill says "publish to the issue tracker"

Create a task.

## When a skill says "fetch the relevant ticket"

Run `bun run backlog task view <id> --plain`.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single task with **child** tasks as tickets.

- **Map**: a task labelled `wayfinder:map` that holds the Notes, Decisions so far and Fog body.
- **Child ticket**: `task create "<title>" -p <map id> -l wayfinder:<type>` (`research`, `prototype`, `grilling` or `task`).
- **Blocking**: `task edit <id> --add-dep <blocker id>`. A ticket is unblocked when every dependency is Done.
- **Frontier query**: `task list --parent <map id> --ready --json`, then drop any with an assignee.
- **Claim**: `task edit <id> -a @Fullchee -s "In Progress"`, the session's first write. If the CLI asks for `--take-over`, another session holds the ticket: choose another one.
- **Resolve**: `task edit <id> --comment "<answer>" -s Done`, then add the decision to the map with `task edit <map id> --append-notes "- <title> (<id>): <gist>"`.
