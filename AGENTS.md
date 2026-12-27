Playbook: `~/personal-projects/home/docs/playbooks/nextjs-site.md`. Add lessons that apply to every project of this type there, not here.

## Agent skills

### Issue tracker

Backlog.md tasks in `backlog/`, through `bun run backlog`. Read `docs/agents/issue-tracker.md` before you create, claim or close a task.

### Triage labels

Default vocabulary: needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — GLOSSARY.md + docs/adr/ at repo root. See `docs/agents/domain.md`.

### Commits

Commit messages must follow Conventional Commits.

## Checks

- **Before pushing**: run `bun run check`. It runs CI's steps in order: `lint` (oxfmt, Oxlint, Stylelint, shellcheck and shfmt), `typecheck`, `test`, `fallow` and `build`.
- **Tool versions**: Node, Bun, shellcheck and shfmt live only in `mise.toml`. After changing one, run `mise lock --platform linux-x64,macos-arm64`; CI installs with `--locked`.
- **Oxlint** is the only linter, type-aware through `oxlint-tsgolint`. Its rules come from journal's `.oxlintrc.json`; port a rule change between the two repos. JS plugins get no type information, so leave out any plugin rule that needs it.
- **TypeScript**: `tsc` is TS 7 from `@typescript/native`; the `typescript` package stays the TS 6 alias the lint plugins need (`scripts/repo-config.test.ts` guards it).
- **Anti-slop**: `tools/oxlint/anti-slop/` is vendored; update it with `/install-anti-slop`, never by hand.
- **Fallow** has no baseline: fix each finding. It runs only `dead-code` and `dupes`; health scores without coverage are estimates.
- **Worktrees**: create them with `git worktree add -b <branch> ../portfolio.<branch> origin/main`, then run `scripts/setup-worktree.sh` there. It copies `CLAUDE.local.md` and `.env*`, then installs packages.
- **Shared setup files**: `scripts/install-if-lock-changed.sh` and `.claude/hooks/format-edited-file.sh` come from `~/personal-projects/journal`. Edit them there, then run its `scripts/sync-shared-setup.sh` with this repo's path.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Lessons log

- Commitlint runs from lefthook's `commit-msg` hook; lefthook ignores unknown hook names, so a misnamed hook never runs.
- Title a merge commit with an allowed type such as `refactor:`; commitlint rejects `merge:`, though older history uses it.
- `CLAUDE.md` is a symlink to `AGENTS.md`: edit `AGENTS.md`, and never write to `CLAUDE.md`, or it replaces `AGENTS.md`.
