---
id: TASK-36
title: Move the checks to Vite+
status: Done
assignee:
  - '@Fullchee'
created_date: '2026-12-30T03:21:31Z'
updated_date: '2026-12-30T04:26:07Z'
field_updated_at:
  status: '2026-12-30T04:26:07.084Z'
  assignee: '2026-12-30T04:23:35.326Z'
  content: '2026-12-30T04:26:07.084Z'
labels: []
dependencies: []
workflow_history:
  - at: '2026-12-30T03:21:32Z'
    status: To Do
  - at: '2026-12-30T04:23:35Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T04:26:07Z'
    from: In Progress
    status: Done
    checked: {ac: [1]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The owner's other web apps run format, lint, types and tests through Vite+. This site still runs oxfmt, Oxlint, tsc and the Node test runner on their own.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The check and test scripts use Vite+, with every current lint rule and test kept
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
vp check now runs format, lint and types, and vp test run runs all tests. All 756 lint rules and 3 overrides moved to tools/oxlint/config.ts. The 31 Node tests and 9 browser tests all pass on Vite+.
<!-- SECTION:FINAL_SUMMARY:END -->
