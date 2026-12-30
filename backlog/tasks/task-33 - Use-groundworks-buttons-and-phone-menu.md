---
id: TASK-33
title: Use groundwork's buttons and phone menu
status: In Progress
assignee:
  - '@Fullchee'
created_date: '2026-12-30T03:21:27Z'
updated_date: '2026-12-30T03:29:30Z'
field_updated_at:
  status: '2026-12-30T03:29:30.412Z'
  assignee: '2026-12-30T03:29:30.412Z'
labels: []
dependencies: []
workflow_history:
  - at: '2026-12-30T03:21:28Z'
    status: To Do
  - at: '2026-12-30T03:29:30Z'
    from: To Do
    status: In Progress
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
All the owner's web apps share one look, and one fix in groundwork reaches each of them. Map this site's colors and fonts to groundwork's names. groundwork's shapes win. The menu lists Home, Projects, Uses, How I use AI and Resume; wider screens show the same pages as header links. Rename the LLM tooling page to 'How I use AI' at /ai.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The Launch, GitHub, sound and Sentry test buttons come from groundwork/ui, and links stay links
- [ ] #2 The phone menu opens from its button and with a swipe to the right
- [ ] #3 /ai returns 200 and /llm/tooling returns 308 to /ai
- [ ] #4 Buttons and menu meet WCAG 2.2 AA contrast in light and dark mode
<!-- AC:END -->
