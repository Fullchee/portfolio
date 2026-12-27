---
id: TASK-17
title: "Explore design tooling: Hallmark skill + Inspo MCP server"
status: To Do
assignee: []
created_date: '2026-09-19T21:20:49Z'
updated_date: '2026-09-19T21:20:49Z'
labels: []
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/17
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Draft spec — do not grill yet

This issue is a placeholder for future grilling. Per reporter request, no grilling session now; grilling starts only when work on this issue begins.

## Context

Evaluate using AI design tools to improve portfolio visual quality and avoid generic AI-slop UI:

- Video overview: https://www.youtube.com/watch?v=Ow_z94c3wKk — "This New Design Tool Just Fixed Claude Code's Design Problem"
- **Hallmark** — opinionated frontend design skill for Claude Code / Cursor / Codex. Enforces structural variety, honest copy, design tokens, mobile responsiveness. Features: ~21 macro page structures, ~22 themes, slop-test gates, `study` (design DNA extraction from URL/screenshot → DESIGN.md), project memory.
- **Inspo MCP server** (https://inspomcp.dev/mcp) — MIT-licensed MCP server exposing ~2,320 real screens across ~832 curated production sites, 68 reference components, per-site DESIGN.md (palette roles, type ramp, spacing). Key tools: `recommend(brief)`, `search_screens`, `find_similar`, `get_screen`, `get_design_system`, `find_reference_components`. Install: `npx -y inspo-mcp install` or `claude mcp add --transport http inspo https://inspomcp.dev/api/mcp`.

## Possible scope (to be grilled later)

- Install / trial Hallmark skill in this repo
- Install / trial Inspo MCP server (local vs hosted endpoint)
- Define when agent should consult these tools (landing pages vs components vs redesigns)
- Token cost / workflow impact, docs update if adopted
- Success criteria: less generic AI look, consistent tokens, responsive

## Notes

- Status: draft. Awaiting explicit kickoff before spec/grill.
<!-- SECTION:DESCRIPTION:END -->
