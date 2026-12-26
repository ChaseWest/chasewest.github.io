---
title: Starting a rebuild with Claude Code
description: Weeks of documenting the old app, a repo set up for AI from the first commit, and the over-engineering we cleaned up.
date: 2026-03-01
month: 2026-03
tags: [AI, Mobile, Expo]
---

We decided to rebuild the Action Network app on Expo, and in March I started it myself, with Claude Code, before the team rolled onto it in April.

Most of the work came before the code. I spent a few weeks going through the old app and documenting every screen and what it did, along with the business logic and constraints behind it. That paid off quickly. Claude would sometimes recommend something we'd already tried and moved away from, and having that domain knowledge to steer it was vital.

I put all of it in the repo, not in Jira tickets: about ten short planning docs, from login and the API layer to analytics, push notifications, deep links and over-the-air updates, each starting with how the old app did it. Developers didn't have to copy anything out of a ticket to get going, and the docs became the app's first documentation.

The repo was set up for AI from the first commit, with agent guides, skills and conventions in place before any features. The guides hold the rules for the codebase, including rules for avoiding crashes we'd hit in the old app. They're split one per folder and shared with other AI tools, so every tool starts from the same rules. The co-author line on that first commit reads "Opus 4.6 (1M context)", which dates it better than the commit date does. We also planned ahead for features we knew were coming, like translations, so we wouldn't have to retrofit them.

One thing we noticed early: when Claude didn't know how to solve something, it forced a solution anyway. That led to some over-engineering in a few areas, including an adapter pattern we later removed. We caught those and cleaned them up, and it shaped how we review AI work.

What would you write down before the first line of code?
