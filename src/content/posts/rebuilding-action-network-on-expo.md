---
title: Rebuilding the Action Network app
description: Why we rebuilt on Expo instead of patching a legacy React Native app, and how the launch went.
date: 2026-08-01
month: 2026-08
tags: [React Native, Expo, Mobile]
---

This year my team rebuilt the [Action Network](https://apps.apple.com/us/app/action-network-sports-betting/id1083677479) app on Expo and shipped it as version 7.0 on August 31, ahead of the NFL season.

## Why rebuild

We had compliance updates due on a fixed date, a small team, and a bare React Native app with custom native modules, a homegrown update system and unmaintained packages. We could have made the changes on the old stack, but the estimate came out about the same as a rebuild. One path ended with a modern app. The other ended with the same app and more debt.

## The bar

Full feature parity before the NFL season, the same crash-free rate, and two big new features, Markets and BetSync, built once in the new app instead of twice. The old app stayed as the reference for behavior and analytics, but we didn't copy its patterns.

One idea worth stealing: you can't wait for a live game every time you test a scoreboard, so we built a way to replay real NBA and NFL games as if they were live.

## Launch

It went surprisingly smoothly. We had bugs, but over-the-air updates were in from day one, so we could patch them without waiting on app review. The new app took over the existing store listings, so users just got an update and the ratings came with it.

Since then we've shipped 7.1 through 7.4 in about nine weeks on a two-week release train. The Google Play rating went from 2.9 to 4.7, iOS holds 4.8 from more than 40,000 ratings, crash-free sessions stay above 99.9%, and the new checkout converts about 15 to 20% better.

If you're weighing a patch against a rebuild, estimate both honestly. When they cost about the same, rebuild. And ship over-the-air updates on day one.

Credit goes to the team. They did the hard part.
