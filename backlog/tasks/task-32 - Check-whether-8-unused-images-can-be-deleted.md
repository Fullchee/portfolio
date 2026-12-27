---
id: TASK-32
title: "Check whether 8 unused images can be deleted"
status: To Do
assignee: []
created_date: '2026-11-28T13:33:37Z'
updated_date: '2026-11-28T13:33:37Z'
labels:
  - "ready-for-human"
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/32
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
No code references these 8 images (about 1.1 MB in total). The site loads its other project screenshots from Cloudinary, and these may be there under other names.

| Size | File |
|---|---|
| 429 kB | `public/assets/images/projects/reminders/desktop.png` |
| 277 kB | `public/assets/images/fullchee.com.png` |
| 194 kB | `public/assets/images/projects/courseography.jpg` |
| 99 kB | `public/assets/images/projects/car-detail-exchange.jpg` |
| 23 kB | `public/assets/images/projects/dragon-boat-calls.jpg` |
| 9 kB | `public/fullchee.png` |
| 7 kB | `public/assets/images/blog/control-props.png` |
| 6 kB | `public/assets/images/blog/sources-tab.png` |

## Outcome

Each image is either deleted or kept on purpose.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Search Cloudinary for each image (the repo enables the Cloudinary Claude plugin).
- [ ] #2 Delete each image that is on Cloudinary or no longer needed.
- [ ] #3 For each image kept, note why. Files under `public/` may be linked from outside the repo, such as old blog posts.
- [ ] #4 `bun run check` passes.
<!-- AC:END -->
