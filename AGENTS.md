TanStack Start on a Cloudflare Worker. Before you change routing, hosting, images or fonts, read `docs/adr/0001-tanstack-start-on-cloudflare.md`.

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

- **Before pushing**: run `bun run check`. It runs CI's steps in order: `lint` (`vp check` for format, Oxlint and types, then Stylelint, shellcheck and shfmt), `test`, `fallow` and `build`.
- **Tests**: `vp test run` runs each `components/**/*.test.tsx` in Chromium and each `.test.ts` in Node. Import test helpers from `vite-plus/test`.
- **Vite+**: call `vp fmt` and `vp lint`, never `oxfmt` or `oxlint`: those ignore the configuration in `vite.config.ts`. When you update `vite-plus`, also set the `vite` override, `@oxlint/plugins` and `@vitest/browser-playwright` to its versions (`scripts/repo-config.test.ts` guards them).
- **Buttons, menu and colors**: read `docs/adr/0002-shared-shapes-from-groundwork.md` before you change one. Change a shape in groundwork, never here.
- **Tool versions**: Node, Bun, shellcheck and shfmt live only in `mise.toml`. After changing one, run `mise lock --platform linux-x64,macos-arm64`; CI installs with `--locked`.
- **Oxlint** is the only linter, type-aware through Vite+. Its rules live in `tools/oxlint/config.ts` and come from journal's `.oxlintrc.json`; port a rule change between the two repos. JS plugins get no type information, so leave out any plugin rule that needs it.
- **TypeScript**: `vp check` checks types; the `typescript` package stays the TS 6 alias the lint plugins need (`scripts/repo-config.test.ts` guards it).
- **Anti-slop**: `tools/oxlint/anti-slop/` is vendored; update it with `/install-anti-slop`, never by hand.
- **Fallow** has no baseline: fix each finding. It runs only `dead-code` and `dupes`; health scores without coverage are estimates.
- **Worktrees**: create them with `git worktree add -b <branch> ../portfolio.<branch> origin/main`, then run `scripts/setup-worktree.sh` there. It copies `CLAUDE.local.md` and `.env*`, then installs packages and the test browser.
- **Shared setup files**: `scripts/install-if-lock-changed.sh` comes from `~/personal-projects/journal`. Edit it there, then copy it here. Do not run journal's `scripts/sync-shared-setup.sh` on this repo: it would replace the Vite+ versions of `scripts/check.ts` and `.claude/hooks/format-edited-file.sh`.

## Lessons log

- Commitlint runs from lefthook's `commit-msg` hook; lefthook ignores unknown hook names, so a misnamed hook never runs.
- Title a merge commit with an allowed type such as `refactor:`; commitlint rejects `merge:`, though older history uses it.
- `CLAUDE.md` is a symlink to `AGENTS.md`: edit `AGENTS.md`, and never write to `CLAUDE.md`, or it replaces `AGENTS.md`.
