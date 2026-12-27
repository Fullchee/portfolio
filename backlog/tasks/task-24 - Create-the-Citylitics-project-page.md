---
id: TASK-24
title: "Create the Citylitics project page"
status: To Do
assignee: []
created_date: '2026-11-15T02:35:29Z'
updated_date: '2026-11-15T02:42:10Z'
labels:
  - "enhancement"
  - "ready-for-human"
dependencies: []
references:
  - https://github.com/Fullchee/portfolio/issues/24
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Problem

The site has no page for the Citylitics role (Nov 2025 to now), the role behind the home page's team-multiplier pitch. Every other role has a page under `app/project/`.

## Outcome

A page at `app/project/citylitics` that tells an engineering manager or recruiter, in under a minute, what was built and what changed because of it.

## Draft content

Sourced from `~/personal-projects/work-log` (`yearly/2026-work-year.md`, `quarterly/`, `monthly/2026-10.md`, `monthly/2026-11.md`). Numbers are as logged there; edit freely.

**Context.** Citylitics sells sales intelligence to firms that build public infrastructure. It reads public documents, like city council minutes and budgets, from 90k+ local governments, so its customers find projects before the request for proposals is out.

### 1. REX Radar: show reps only what changed

- **Problem:** sales reps re-read whole opportunities on each visit to spot what was new, and missed follow-ups.
- **Built:** "first vs. update" insight labels, a topic and subtopic framework, and AI insight summaries that cite every source.
- **Built:** automatic watchlists. Any opportunity a rep reacts to, shares, emails about or syncs to their CRM joins their Radar List, with a notification.
- **Built:** Team Radar, so managers see the whole team's pipeline in one place. This gives buyers a reason to roll Radar out team-wide.
- **How:** stacked small pull requests, about one merged per workday, so Product got dates it could plan around.

### 2. Replaced a legacy feedback system with no data loss

- **Problem:** the old team-reactions system was wired into the backend, frontend, data export, CRM sync and the data team's pipelines.
- **Did:** built Feedback and Custom Lists behind a feature flag, with dual writes to old and new tables, then removed the flag once stable.
- **Did:** split the teardown into ~20 small pull requests, backfilled the data, and shipped a pull request in the data team's repo.
- **Result:** retired the whole subsystem across both teams' code with no data loss. Cut the All Feedback page load from ~9 s to ~3.5 s (55% faster).

### 3. Made the dev team faster and deploys more reliable

- **Flaky frontend tests:** fixed, so they no longer block merges. Gave a tech demo on the fixes.
- **Dev setup:** one command installs 17 tools plus Python and Node.
- **Yarn 1 to pnpm:** blocks packages under a week old (supply-chain protection) and supports parallel work in git worktrees.
- **Deploys:** expired cloud credentials now retry instead of stalling; deploy scripts save about 20 minutes a week (estimate).
- **Feature flags:** a simpler flag hook and rewritten how-to docs for devs and Product.

### 4. Made AI catch bugs for the whole team

- **AI code review:** added rules for two bug classes that had reached the code: HTTP calls inside DB transactions, and unmocked network calls in tests. Every PR is now checked for both.
- **AI deploy triage:** a failed deploy posts a root-cause summary to Slack, so devs skip the build logs.
- **Schema-change guard:** AI checks the data team's pipelines before a column is renamed or removed, after one such change broke a pipeline.
- **Shared context:** a domain glossary and test-writing rules (10 PRs), so agents use the team's terms.

### First year by the numbers

- 102 tickets resolved
- 166 teammate pull requests reviewed
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 `app/project/citylitics` page exists and is linked from the project list, matching the other project pages.
- [ ] #2 Each story leads with the result, in 3–5 short bullets.
- [ ] #3 Every number comes from the work log; estimates say so.
- [ ] #4 No internal ticket keys, teammate names or private links.
<!-- AC:END -->
