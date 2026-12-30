---
id: TASK-33
title: Use groundwork's buttons and phone menu
status: Done
assignee:
  - '@Fullchee'
created_date: '2026-12-30T03:21:27Z'
updated_date: '2026-12-30T03:38:41Z'
field_updated_at:
  status: '2026-12-30T03:38:41.367Z'
  assignee: '2026-12-30T03:29:30.412Z'
  content: '2026-12-30T03:38:41.368Z'
labels: []
dependencies: []
workflow_history:
  - at: '2026-12-30T03:21:28Z'
    status: To Do
  - at: '2026-12-30T03:29:30Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T03:38:41Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3, 4]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
All the owner's web apps share one look, and one fix in groundwork reaches each of them. Map this site's colors and fonts to groundwork's names. groundwork's shapes win. The menu lists Home, Projects, Uses, How I use AI and Resume; wider screens show the same pages as header links. Rename the LLM tooling page to 'How I use AI' at /ai.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The Launch, GitHub, sound and Sentry test buttons come from groundwork/ui, and links stay links
- [x] #2 The phone menu opens from its button and with a swipe to the right
- [x] #3 /ai returns 200 and /llm/tooling returns 308 to /ai
- [x] #4 Buttons and menu meet WCAG 2.2 AA contrast in light and dark mode
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The buttons and the phone menu come from groundwork v0.2.1. The page 'How I use AI' is at /ai, and /llm/tooling redirects to it. Browser tests cover the menu, the swipe and the contrast in both modes. The test address runs this version.
<!-- SECTION:FINAL_SUMMARY:END -->
