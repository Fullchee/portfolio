#!/usr/bin/env bash
# Remove worktrees and branches already in main or behind a merged PR, then list unmerged branches that look abandoned.
# A SessionStart hook in .claude/settings.json runs it.
set -euo pipefail

min_age_days="${PRUNE_MIN_AGE_DAYS:-3}"
idle_days="${PRUNE_IDLE_DAYS:-14}"
target=origin/main
default_branch="${target#origin/}"

cd "$(git rev-parse --show-toplevel)"

# Squash merges and deleted remote branches are only visible after a fetch.
git fetch --prune --quiet origin || echo "prune-worktrees: fetch failed; using local refs" >&2
git worktree prune

# Pruning treats the current worktree like any other, so lock it to keep this session's directory.
main_checkout="$(git worktree list --porcelain | sed -n '1s/^worktree //p')"
lock_reason="prune-worktrees: in use"
# A run killed by the hook timeout skips its EXIT trap, so a lock with this reason is a leftover to reclaim.
if [[ "${PWD}" != "${main_checkout}" ]] && {
	git worktree lock --reason "${lock_reason}" "${PWD}" 2>/dev/null ||
		[[ "$(cat "$(git rev-parse --git-dir)/locked" 2>/dev/null)" = "${lock_reason}" ]]
}; then
	trap 'git worktree unlock "$PWD"' EXIT
fi

now="$(date +%s)"
min_age_cutoff=$((now - min_age_days * 86400))
idle_cutoff=$((now - idle_days * 86400))

# A squash merge leaves no shared commit, so a branch also counts as merged when merging it into main changes nothing.
# Full refs, because a tag with the branch's name would win over the bare name.
is_integrated() {
	git merge-base --is-ancestor "refs/heads/$1" "${target}" && return 0
	local merged_tree
	merged_tree="$(git merge-tree --write-tree "${target}" "refs/heads/$1" 2>/dev/null)" || return 1
	[[ "${merged_tree}" = "$(git rev-parse "${target}^{tree}")" ]]
}

# A branch just created from main looks merged, so its age comes from the time of its oldest reflog entry, not of its commit; no reflog counts as new.
is_old_enough() {
	local oldest created
	oldest="$(git reflog show --date=unix --format=%gd "refs/heads/$1" 2>/dev/null | tail -n 1)"
	created="${oldest##*@\{}"
	created="${created%\}}"
	[[ "${created}" =~ ^[0-9]+$ ]] && [[ "${created}" -le "${min_age_cutoff}" ]]
}

# An old merged branch can get a new worktree to resume it, so the worktree's own age counts too: git writes its gitdir file once, at creation.
is_worktree_old_enough() {
	local admin_dir created
	admin_dir="$(git -C "$1" rev-parse --absolute-git-dir)" || return 1
	created="$(date -r "${admin_dir}/gitdir" +%s)" || return 1
	[[ "${created}" -le "${min_age_cutoff}" ]]
}

# Another session's prune, or a rebase in progress on the branch, can make the delete fail; that must not stop the rest of the run.
delete_branch() {
	git branch --quiet -D "$1" 2>/dev/null && echo "pruned: $1"
	return 0
}

# A status that fails, or a config that hides untracked files, must not make a worktree look clean.
has_uncommitted_changes() {
	local status
	status="$(git -C "$1" status --porcelain --untracked-files=all --ignore-submodules=none)" || return 0
	[[ -n "${status}" ]]
}

# Deleting node_modules takes seconds per worktree, longer than the hook timeout allows for a backlog, so it runs detached.
remove_worktree() {
	local path="$1" branch="$2" trash
	trash="$(mktemp -d "$(dirname "${path}")/.prune-trash.XXXXXX")" || return 0
	# Another session's prune can move the same worktree first.
	mv "${path}" "${trash}/" 2>/dev/null || {
		rmdir "${trash}"
		return 0
	}
	git worktree prune
	nohup rm -rf "${trash}" >/dev/null 2>&1 &
	# A PR merged into another PR's branch is not in main yet, so its branch stays.
	if is_integrated "${branch}"; then
		delete_branch "${branch}"
	else
		echo "pruned worktree, kept unmerged branch: ${branch}"
	fi
}

# Rows of: path, branch, HEAD, locked (1 or 0). The main checkout and detached worktrees are left out.
linked_worktrees() {
	git worktree list --porcelain | awk -v main="${main_checkout}" '
		/^worktree / { path = substr($0, 10); head = ""; branch = ""; locked = 0 }
		/^HEAD / { head = $2 }
		/^branch / { branch = substr($2, 12) }
		/^locked/ { locked = 1 }
		/^$/ { if (path != main && branch != "") print path "\t" branch "\t" head "\t" locked }
	'
}

merged_heads=""
if ! merged_heads="$(gh pr list --state merged --limit 100 --json headRefName,headRefOid --jq '.[] | "\(.headRefName)\t\(.headRefOid)"')"; then
	echo "prune-worktrees: gh pr list failed; skipping merged-PR check" >&2
fi

while IFS=$'\t' read -r path branch head locked; do
	# A second session in this worktree finds the first one's lock and releases it on exit, so the lock alone cannot protect it.
	[[ "${path}" = "${PWD}" ]] && continue
	[[ "${locked}" = 1 ]] && continue
	has_uncommitted_changes "${path}" && continue
	# A merged PR whose head is the worktree's HEAD proves the branch holds no new work, so it skips the age guard.
	if grep -Fxq "${branch}"$'\t'"${head}" <<<"${merged_heads}" ||
		{ is_integrated "${branch}" && is_old_enough "${branch}" && is_worktree_old_enough "${path}"; }; then
		remove_worktree "${path}" "${branch}"
	fi
done < <(linked_worktrees)

checked_out="$(git worktree list --porcelain | sed -n 's|^branch refs/heads/||p')"
main_branch="$(git -C "${main_checkout}" branch --show-current)"
while IFS=$'\t' read -r branch committed_at track; do
	{ [[ "${branch}" = "${main_branch}" ]] || [[ "${branch}" = "${default_branch}" ]]; } && continue
	if is_integrated "${branch}"; then
		if ! grep -Fxq "${branch}" <<<"${checked_out}" && is_old_enough "${branch}"; then
			delete_branch "${branch}"
		fi
	elif [[ "${track}" = "[gone]" ]]; then
		echo "remote gone, unmerged: ${branch}"
	elif [[ "${committed_at}" -lt "${idle_cutoff}" ]]; then
		echo "idle since $(git log -1 --format=%cs "refs/heads/${branch}"), unmerged: ${branch}"
	fi
done < <(git for-each-ref --format=$'%(refname:lstrip=2)\t%(committerdate:unix)\t%(upstream:track)' refs/heads)

# The weave merge driver leaves its temp files at the root; a day-old one belongs to no running merge.
find "${main_checkout}" -maxdepth 1 -name '.merge_file_*' -mmin +1440 -delete
