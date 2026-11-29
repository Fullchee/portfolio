#!/usr/bin/env bash
# Git passes "<local ref> <local sha> <remote ref> <remote sha>" per pushed ref on stdin.
if grep -q ' refs/heads/main '; then
	echo "main changes only through merged PRs: push a branch, then gh pr create" >&2
	exit 1
fi
