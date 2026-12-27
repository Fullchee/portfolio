---
id: TASK-29
title: "Add a \"last updated\" date to case studies and /llm/* pages"
status: To Do
assignee: []
created_date: '2026-11-15T05:55:30Z'
updated_date: '2026-11-15T05:55:30Z'
labels:
  - "enhancement"
  - "needs-triage"
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/29
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Problem

Readers and search engines can't tell whether a case study or `/llm/*` page is current.

## Outcome

Every case study and `/llm/*` page shows when it was last updated.

Source: `docs/research/portfolio-site-in-the-age-of-ai.md` (recommendation 5).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 `app/project/*` and `app/llm/*` pages show a visible "Last updated" date.
- [ ] #2 The date comes from one source per page, not hand-copied into the markup twice.
- [ ] #3 Adding a new page of either kind needs no extra step to get the date.
<!-- AC:END -->
