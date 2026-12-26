---
title: Shipping around the Super Bowl
description: No major features unless they're for the event, critical work in a week early, and fallbacks for everything else.
date: 2025-02-01
month: 2025-02
tags: [Mobile, Releases]
---

The Super Bowl is one of the biggest days of the year for a sports betting app, so our release calendar works backward from it. I run most of our releases myself, and this one was planned well ahead.

My rule for a tentpole event: no major feature work unless it's for the event itself, and anything critical is in the app at least a week before. This year our last major release before the game went out the week of January 23, a little over two weeks before kickoff on February 9. It was small on purpose: updated sign-up prompts for logged-out users, a toggle for future custom bets, tech debt and bug fixes. Anything bigger waited, and the next release's feature freeze started the day after the game.

The weeks in between are for watching. Every release gets the same routine: ship, then watch adoption and crash-free users before we call it done. New versions were reaching about 90% of users within days, and crash-free users held above 99.9%.

Planning ahead matters more on mobile, because you can't take a release back once it's on someone's phone. So we plan the fallbacks too. The backend has fallbacks when a service struggles, feature flags can switch off anything new, and over-the-air updates can patch the app without waiting on app review.

On game day I watched the game with one eye on the metrics. Nothing broke, which is exactly what all that planning is for.

What does your team freeze for?
