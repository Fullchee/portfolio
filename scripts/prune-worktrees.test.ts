import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, type TestContext, test } from "vite-plus/test";

const script = path.join(import.meta.dirname, "prune-worktrees.sh");

const SECONDS_PER_DAY = 86_400;
const THIRTY_DAYS_AGO = `@${Math.floor(Date.now() / 1000) - 30 * SECONDS_PER_DAY} +0000`;

const fakeGhPrintsMergedPrs = `#!/usr/bin/env bash
[ -f "$MERGED_PRS" ] || exit 1
cat "$MERGED_PRS"
`;

const gitEnv = {
  ...process.env,
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "Test",
  GIT_AUTHOR_EMAIL: "test@example.com",
  GIT_COMMITTER_NAME: "Test",
  GIT_COMMITTER_EMAIL: "test@example.com",
  // WHY: the repo's post-checkout hook must not run in the throwaway repos.
  LEFTHOOK: "0",
};

const git = (cwd: string, args: string[], env: Record<string, string> = {}) =>
  // oxlint-disable-next-line sonarjs/no-os-command-from-path -- git lives in different folders on macOS and the CI runner
  execFileSync("git", args, { cwd, encoding: "utf8", env: { ...gitEnv, ...env } }).trim();

const commitFile = (cwd: string, name: string, env: Record<string, string> = {}) => {
  writeFileSync(path.join(cwd, name), name);
  git(cwd, ["add", name]);
  git(cwd, ["commit", "--quiet", "-m", name], env);
};

/** WHY: a fake `gh` prints MERGED_PRS in place of GitHub. */
const makeRepo = (t: TestContext) => {
  const root = mkdtempSync(path.join(tmpdir(), "prune-worktrees-"));
  t.onTestFinished(() => {
    rmSync(root, { recursive: true, force: true });
  });
  const mergedPrs = path.join(root, "merged-prs.tsv");
  const bin = path.join(root, "bin");
  mkdirSync(bin);
  writeFileSync(path.join(bin, "gh"), fakeGhPrintsMergedPrs);
  chmodSync(path.join(bin, "gh"), 0o755);

  const origin = path.join(root, "origin.git");
  git(root, ["init", "--quiet", "--bare", "-b", "main", origin]);
  const checkout = path.join(root, "checkout");
  git(root, ["init", "--quiet", "-b", "main", checkout]);
  git(checkout, ["remote", "add", "origin", origin]);
  commitFile(checkout, "README.md");
  git(checkout, ["push", "--quiet", "-u", "origin", "main"]);

  const startWorktree = (branch: string) => {
    const worktree = path.join(root, branch);
    git(checkout, ["worktree", "add", "--quiet", "-b", branch, worktree, "origin/main"]);
    commitFile(worktree, `${branch}.txt`);
    git(worktree, ["push", "--quiet", "-u", "origin", branch]);

    return worktree;
  };

  const commitOnBranch = (branch: string, env: Record<string, string> = {}) => {
    git(checkout, ["switch", "--quiet", "-c", branch], env);
    commitFile(checkout, `${branch}.txt`, env);
    git(checkout, ["switch", "--quiet", "main"]);
  };

  const squashMerge = (branch: string) => {
    git(checkout, ["merge", "--quiet", "--squash", branch]);
    git(checkout, ["commit", "--quiet", "-m", `squash ${branch}`]);
    git(checkout, ["push", "--quiet", "origin", "main"]);
  };

  const reportMergedPr = (branch: string, worktree: string) =>
    writeFileSync(mergedPrs, `${branch}\t${git(worktree, ["rev-parse", "HEAD"])}\n`);

  const prune = ({ minAgeDays = "0", cwd = checkout } = {}) =>
    spawnSync(script, {
      cwd,
      encoding: "utf8",
      env: {
        ...gitEnv,
        PRUNE_MIN_AGE_DAYS: minAgeDays,
        MERGED_PRS: mergedPrs,
        PATH: `${bin}:${process.env["PATH"] ?? ""}`,
      },
    });

  const hasBranch = (branch: string) => git(checkout, ["branch", "--list", branch]) !== "";

  return {
    root,
    checkout,
    startWorktree,
    commitOnBranch,
    squashMerge,
    reportMergedPr,
    prune,
    hasBranch,
  };
};

describe("cleans up finished work", () => {
  test("removes a clean worktree squash-merged into main, and its branch", (t) => {
    const { startWorktree, squashMerge, prune, hasBranch } = makeRepo(t);
    const worktree = startWorktree("feat-1-done");
    squashMerge("feat-1-done");

    const result = prune();

    assert.match(result.stdout, /pruned: feat-1-done/);
    assert.equal(existsSync(worktree), false);
    assert.equal(hasBranch("feat-1-done"), false);
  });

  test("deletes a squash-merged branch with no worktree", (t) => {
    const { commitOnBranch, squashMerge, prune, hasBranch } = makeRepo(t);
    commitOnBranch("feat-2-no-worktree");
    squashMerge("feat-2-no-worktree");

    prune();

    assert.equal(hasBranch("feat-2-no-worktree"), false);
  });

  test("removes a worktree whose HEAD a PR merged today", (t) => {
    const { startWorktree, reportMergedPr, prune } = makeRepo(t);
    const worktree = startWorktree("feat-3-merged-pr");
    reportMergedPr("feat-3-merged-pr", worktree);

    prune({ minAgeDays: "3" });

    assert.equal(existsSync(worktree), false);
  });

  test("keeps the branch of a PR merged into another PR's branch", (t) => {
    const { startWorktree, reportMergedPr, prune, hasBranch } = makeRepo(t);
    const worktree = startWorktree("feat-4-stacked");
    reportMergedPr("feat-4-stacked", worktree);

    const result = prune();

    assert.match(result.stdout, /kept unmerged branch: feat-4-stacked/);
    assert.equal(existsSync(worktree), false);
    assert.equal(hasBranch("feat-4-stacked"), true);
  });

  test("still prunes the next branch when a rebase in progress blocks one", (t) => {
    const { root, checkout, commitOnBranch, squashMerge, prune, hasBranch } = makeRepo(t);
    commitOnBranch("feat-13-rebasing");
    squashMerge("feat-13-rebasing");
    const worktree = path.join(root, "feat-13-rebasing");
    git(checkout, ["worktree", "add", "--quiet", worktree, "feat-13-rebasing"]);
    // oxlint-disable-next-line sonarjs/no-os-command-from-path -- git lives in different folders on macOS and the CI runner
    spawnSync("git", ["rebase", "--exec", "exit 1", "HEAD~1"], { cwd: worktree, env: gitEnv });
    commitOnBranch("feat-14-done");
    squashMerge("feat-14-done");

    const result = prune();

    assert.equal(result.status, 0);
    assert.equal(hasBranch("feat-13-rebasing"), true);
    assert.equal(hasBranch("feat-14-done"), false);
  });
});

describe("never deletes work in progress", () => {
  const leftovers: [string, (checkout: string, worktree: string) => void][] = [
    [
      "an untracked file",
      (_checkout, worktree) => writeFileSync(path.join(worktree, "notes.txt"), "wip"),
    ],
    [
      "an untracked file the user's config hides",
      (checkout, worktree) => {
        git(checkout, ["config", "status.showUntrackedFiles", "no"]);
        writeFileSync(path.join(worktree, "notes.txt"), "wip");
      },
    ],
    [
      "an index git cannot read",
      (_checkout, worktree) =>
        writeFileSync(path.join(git(worktree, ["rev-parse", "--git-dir"]), "index"), "corrupt"),
    ],
  ];

  for (const [situation, leaveWork] of leftovers) {
    test(`keeps a merged worktree that holds ${situation}`, (t) => {
      const { checkout, startWorktree, squashMerge, prune } = makeRepo(t);
      const worktree = startWorktree("feat-5-dirty");
      squashMerge("feat-5-dirty");
      leaveWork(checkout, worktree);

      prune();

      assert.equal(existsSync(worktree), true);
    });
  }

  test("keeps a worktree just created from an old main commit", (t) => {
    const { root, checkout, prune } = makeRepo(t);
    git(checkout, ["commit", "--quiet", "--allow-empty", "-m", "old"], {
      GIT_COMMITTER_DATE: THIRTY_DAYS_AGO,
    });
    git(checkout, ["push", "--quiet", "origin", "main"]);
    const worktree = path.join(root, "feat-6-fresh");
    git(checkout, ["worktree", "add", "--quiet", "-b", "feat-6-fresh", worktree, "origin/main"]);

    prune({ minAgeDays: "3" });

    assert.equal(existsSync(worktree), true);
  });

  test("keeps a new worktree on an old merged branch", (t) => {
    const { root, checkout, commitOnBranch, squashMerge, prune } = makeRepo(t);
    commitOnBranch("feat-15-resumed", { GIT_COMMITTER_DATE: THIRTY_DAYS_AGO });
    squashMerge("feat-15-resumed");
    const worktree = path.join(root, "feat-15-resumed");
    git(checkout, ["worktree", "add", "--quiet", worktree, "feat-15-resumed"]);

    prune({ minAgeDays: "3" });

    assert.equal(existsSync(worktree), true);
  });

  test("keeps a worktree with a commit past its merged PR's head", (t) => {
    const { startWorktree, reportMergedPr, prune } = makeRepo(t);
    const worktree = startWorktree("feat-16-more-work");
    reportMergedPr("feat-16-more-work", worktree);
    commitFile(worktree, "follow-up.txt");

    prune();

    assert.equal(existsSync(worktree), true);
  });

  test("keeps the merged worktree it runs in, and leaves it unlocked", (t) => {
    const { checkout, startWorktree, squashMerge, prune } = makeRepo(t);
    const worktree = startWorktree("feat-7-current");
    squashMerge("feat-7-current");

    prune({ cwd: worktree });

    assert.equal(existsSync(worktree), true);
    assert.doesNotMatch(git(checkout, ["worktree", "list", "--porcelain"]), /locked/);
  });

  test("succeeds and keeps the unmerged worktree when GitHub is unreachable", (t) => {
    const { startWorktree, prune } = makeRepo(t);
    const worktree = startWorktree("feat-8-open");

    const result = prune();

    assert.equal(result.status, 0);
    assert.equal(existsSync(worktree), true);
  });

  test("keeps an unmerged branch whose name a tag in main shares", (t) => {
    const { checkout, startWorktree, prune, hasBranch } = makeRepo(t);
    const worktree = startWorktree("feat-9-tagged");
    git(checkout, ["tag", "feat-9-tagged", "main"]);

    prune();

    assert.equal(existsSync(worktree), true);
    assert.equal(hasBranch("feat-9-tagged"), true);
  });

  test("keeps local main while the main checkout is on another branch", (t) => {
    const { checkout, prune, hasBranch } = makeRepo(t);
    git(checkout, ["switch", "--quiet", "-c", "feat-10-elsewhere"]);
    commitFile(checkout, "feat-10.txt");

    prune();

    assert.equal(hasBranch("main"), true);
  });
});

describe("reports abandoned branches", () => {
  test("reports an unmerged branch deleted on the remote", (t) => {
    const { checkout, startWorktree, prune } = makeRepo(t);
    startWorktree("feat-11-gone");
    git(checkout, ["push", "--quiet", "origin", "--delete", "feat-11-gone"]);

    assert.match(prune().stdout, /remote gone, unmerged: feat-11-gone/);
  });

  test("reports an unmerged branch with no commits for 30 days", (t) => {
    const { commitOnBranch, prune } = makeRepo(t);
    commitOnBranch("feat-12-idle", { GIT_COMMITTER_DATE: THIRTY_DAYS_AGO });

    assert.match(prune().stdout, /idle since \d{4}-\d{2}-\d{2}, unmerged: feat-12-idle/);
  });
});
