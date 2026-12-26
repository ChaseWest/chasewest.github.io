---
title: Shipping Playbook
description: A new app from first commit to both stores in about three months, mostly with one engineer, because the platform was already there.
date: 2026-11-01
month: 2026-11
tags: [Mobile, React Native, AI]
---

For most of my career, mobile has been the slow part. The web ships on Tuesday and the app catches up after a build, a review and a release. With [Playbook](https://apps.apple.com/us/app/playbook-sports-betting/id6800790450) it went the other way.

Playbook went from first commit on August 6 to the App Store on November 18, with Android alongside it. Most of the code came from one engineer. My part was early: helping architect the app and scope the first version, plus the shared mobile architecture we'd been moving our brands toward.

That architecture did most of the work. Our apps share Expo, common packages and one build and release pipeline, so builds, releases, push, analytics and store setup were solved before day one. Screens like odds and sportsbook links came from the Action Network app. The first version was small on purpose: three features and no accounts. And AI is very good at iterating in React Native. Describe a change, look at it, adjust, repeat.

So the app was often ready before the product decisions, content and backend work it depended on. That's a good problem, and a new one for mobile. When the app isn't the bottleneck, leading mobile means helping with whatever is: clearer specs, earlier API contracts, faster decisions.

Playbook shipped four updates in its first two weeks and holds a 4.9 rating on both stores.

If you lead mobile, do the platform work even when it feels slow. Nobody celebrates a shared build pipeline, but the next app gets it for free.
