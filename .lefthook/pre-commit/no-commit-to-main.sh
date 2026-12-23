#!/usr/bin/env bash
if [[ $(git branch --show-current) == main ]]; then
	echo "commit on a branch in a worktree, then: git push origin HEAD:main" >&2
	exit 1
fi
