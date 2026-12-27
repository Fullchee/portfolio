#!/usr/bin/env bash
branch=$(git branch --show-current)
if [[ "${branch}" == main ]]; then
	echo "commit on a branch in a worktree, then: git push origin HEAD:main" >&2
	exit 1
fi
