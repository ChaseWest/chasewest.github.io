---
title: Building an assistant in Obsidian
description: A plugin that pulls my calendar, meetings, code and news into my daily note, writes code from my plans, and the rules that make me trust it.
date: 2026-12-01
month: 2026-12
tags: [AI, Agents, Obsidian, Engineering leadership]
---

A lot of my job is connecting things. The PR that merged yesterday is the one we discussed in a 1:1 last week. Tuesday's planning decision never made it into a ticket. Calendar, notes, GitHub, Jira and a pile of newsletters each hold a piece, and my memory was doing the joining. In February I started building something better: an Obsidian plugin that runs on Claude.

Each morning it writes a Kickoff into my daily note with my meetings, prep for each one and anything urgent. The next morning a Recap covers the day before. Before a 1:1 it adds what that person has shipped since we last talked. It collects action items and decisions I write anywhere, and matches people by email instead of first name.

It also writes code. I write a plan as a note and click Queue, and a few agents turn it into a reviewed branch: one plans the change, one writes it, plain code runs the checks, because a model shouldn't grade its own homework, and another reads the diff. The Queue click stays manual. The assistant reads email and web pages, and I don't want a line in an email starting a run.

I only use it because I trust what it writes. The model copies numbers from sources but never calculates them; plain code does the math. Anything outside the vault asks first, and if the permission gate is down, the answer is no. Every AI call is logged with its cost.

It hasn't always worked. My first big review found that 95% of the spend had gone to the assistant building itself. In November it stopped for my approval 38 times across 28 runs, and I sent none of them back. So I simplified it: stop only for a decision only I can make, and get close to a plain Claude Code session on cost and quality, or stop. Since then 14 of 16 multi-step plans have landed, at a few dollars a run.

The best change I made was deleting things. By October it also tracked fantasy football, prediction markets, family plans, goals and a task board. I took them all out. Adding a feature with AI is cheap. Keeping it costs attention and tokens every day.

If you lead a team, you're probably doing this joining by hand. Start with one morning note that pulls in your calendar and open action items, and add the next thing when you miss it.
