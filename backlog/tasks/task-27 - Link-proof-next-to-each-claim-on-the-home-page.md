---
id: TASK-27
title: "Link proof next to each claim on the home page"
status: To Do
assignee: []
created_date: '2026-11-15T05:55:28Z'
updated_date: '2026-11-15T05:55:28Z'
labels:
  - "enhancement"
  - "needs-triage"
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/27
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Problem

Hiring managers distrust unverified experience. The home page makes force-multiplier claims with nothing the reader can check.

## Outcome

Each claim on the home page links to its proof: PRs, talks, the notes site or the `/llm/*` pages.

Source: `docs/research/portfolio-site-in-the-age-of-ai.md` (recommendation 4).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every claim in `components/homePage/*` has at least one proof link beside it.
- [ ] #2 Claims with no public proof are cut or reworded.
- [ ] #3 Links open the specific PR, talk or page, not a profile root.
<!-- AC:END -->
