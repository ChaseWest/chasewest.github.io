---
title: Scoping Playbook
description: Five days from a scoping doc to a locked MVP, an MVP that barely changed by launch, and why the code was the easy part.
date: 2026-07-01
month: 2026-07
tags: [Product, Mobile, Engineering leadership]
---

In July I scoped the [Playbook](https://apps.apple.com/us/app/playbook-sports-betting/id6800790450) app myself. I wrote the scoping doc on July 10 and locked the MVP in a PRD on July 15.

The plan was always a feed of community picks from betting creators, coming in from the bets they already share through our bot. The PRD kept it small, with one line I kept coming back to: "build the best possible version of exactly these."

Most of the work was deciding what to leave out. The first version had no accounts or login, no personalized recommendations and no in-app purchases, and it launched in the US only.

The estimate was short. A lot of what Playbook needed already existed in our other apps: odds, boost widgets, deep links into sportsbooks. So the front end came out at two to four weeks. The long pole was never going to be code. It was legal review and app store approval for a betting app. The doc called the build "the easy 20%."

The first commit landed three weeks later, on August 6, and the app reached both stores in about three months. The MVP barely changed along the way. With a little time to spare, we even added a Bet Bot beta.

What would you cut from your current project if it had to ship in three months?
