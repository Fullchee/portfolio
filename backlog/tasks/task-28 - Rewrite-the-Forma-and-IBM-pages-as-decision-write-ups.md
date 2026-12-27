---
id: TASK-28
title: "Rewrite the Forma and IBM pages as decision write-ups"
status: To Do
assignee: []
created_date: '2026-11-15T05:55:29Z'
updated_date: '2026-11-15T05:55:29Z'
labels:
  - "enhancement"
  - "needs-triage"
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/28
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Problem

AI-era interviews grade judgment: the decisions made and the options rejected. The Forma and IBM pages list output instead.

## Outcome

`app/project/forma/page.tsx` and `app/project/ibm/page.tsx` read as write-ups of decisions.

Source: `docs/research/portfolio-site-in-the-age-of-ai.md` (recommendation 1).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each page covers, per decision: problem, options considered, choice and result.
- [ ] #2 Each page names at least one rejected option and why.
- [ ] #3 Results state a measurable effect where one exists.
<!-- AC:END -->
