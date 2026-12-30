#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

# The official installer puts mise here, which may not be on PATH yet.
export PATH="${HOME}/.local/bin:${PATH}"
if ! command -v mise >/dev/null; then
	curl -fsSL https://mise.run | sh
fi

# Named tools only: --locked fails on global tools, which mise.lock doesn't list.
mise install --locked node bun shellcheck shfmt
mise exec -- bun install
mise exec -- bunx playwright install --only-shell chromium
mise exec -- bun run install-precommit
