# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers: recruiters and engineering leads deciding whether to interview Fullchee. They skim the home page, open one or two case studies, and decide in minutes.

## Product Purpose

fullchee.com is Fullchee Zhang's personal portfolio. It exists to get Fullchee interviews. Success means a hiring manager leaves able to say what Fullchee does differently and wants an interview.

## Positioning

A team force multiplier: a full-stack developer who makes the whole team faster through docs, tooling and teaching. Shipped apps are supporting proof, not the headline. Most dev portfolios show only apps; this one shows how Fullchee raises a team's output.

## Operating Context

- Current role: full-stack developer at Citylitics. Forma was 2021 to 2025. The résumé PDF still names Forma as current and must be updated.
- Visitors arrive from a résumé, LinkedIn or a shared link, often on a phone.
- Reference pages (`/uses`, `/ai`, `/llm/code-review`) double as evidence of opinionated tooling practice.

## Capabilities and Constraints

- TanStack Start, Tailwind CSS 4, TypeScript, MDX; hosted on Cloudflare Workers.
- Routes: `/` home, `/project` and `/project/<slug>` case studies, `/uses`, `/ai`, `/llm/*`, `/attributions`.
- Project records live in `lib/projects.ts`; terms are defined in `GLOSSARY.md`.
- Dark mode is required.

## Brand Commitments

- Name: Fullchee Zhang. The home intro splits the name as "Full / chee".
- Existing assets, not binding: the stacked full/chee logo (`public/fullchee.svg`, `public/fullchee-og.png`) and headshot (`public/professional-face.jpg`).

## Evidence on Hand

- Docs-as-code: built Forma's internal MkDocs site alone, 30k+ words; public notes at fullcheezhang.com.
- Teaching: led a monthly Dev Article Club at Forma; top contributor to TIL Slack channels.
- Case studies: Forma, IBM, Toronto water monitor, Hong Fa Granite, Reminders, Batch calendar events (`lib/projects.ts`).
- Tooling pages: `/uses`, `/ai`, `/llm/code-review`.
- Absent: Citylitics case study, testimonials, metrics on team impact. Do not invent them.
- Citylitics limits: publish team results and team tooling. Describe product features in general terms, and leave out ticket keys, teammate names and private repo names.
- Team tooling: a Claude Code plugin that takes work from ticket to reviewed pull request, started December 2026, with no measured effect yet. The public, personal version is https://fullchee.github.io/skills/, and several of its skills are forks.

## Product Principles

1. Lead with the force-multiplier story; apps prove it, they don't replace it.
2. Show evidence, not adjectives: link the docs, the tooling pages, the shipped work.
3. Respect a skimming hiring manager: the pitch lands in the first screen.
4. Side projects are cheap to make now, so they do not prove the pitch.
5. Keep copy current; a stale employer undermines every other claim.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard access and focus states, in light and dark themes.
