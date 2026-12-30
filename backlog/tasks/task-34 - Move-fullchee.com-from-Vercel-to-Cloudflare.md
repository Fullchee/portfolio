---
id: TASK-34
title: Move fullchee.com from Vercel to Cloudflare
status: To Do
assignee: []
created_date: '2026-12-30T03:21:28Z'
labels:
  - ready-for-human
dependencies: []
workflow_history:
  - at: '2026-12-30T03:21:29Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The new site runs at https://portfolio.fullchee.workers.dev. The domain's DNS is on Vercel. The owner approves the test site first. The domain has no MX or TXT records (checked 2026-12-29); check again before the move.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The owner approved the test site
- [ ] #2 fullchee.com serves the Cloudflare Worker, and www.fullchee.com redirects to it
- [ ] #3 Cloudflare Web Analytics counts visits
- [ ] #4 A push to main deploys after CI passes
<!-- AC:END -->
