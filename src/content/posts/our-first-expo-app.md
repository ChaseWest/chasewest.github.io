---
title: Our first big Expo app
description: The FantasyLabs fantasy football app, a small first step in a strategy to move our brands onto one React Native architecture.
date: 2025-08-01
month: 2025-08
tags: [Mobile, Expo, React Native, Engineering leadership]
---

The [FantasyLabs](https://www.fantasylabs.com) fantasy football app went live on August 28, just ahead of the NFL season, with rankings, projections and tools for best ball and season-long leagues. It's built on [Expo](https://expo.dev), and it's our first big lean into an Expo stack.

That was on purpose. Our brands' apps had been built on several different mobile stacks, Xamarin among them, and I'd written a strategy to bring them down to one: a shared React Native architecture, shared utilities every app can pull in, one set of coding standards, and a migration that goes brand by brand. An app only moves when it needs more than routine maintenance, and some legacy apps stay as they are. We'd discussed and planned other projects, but this one was small enough to give us a good signal without risking a big app on it.

It took about six months from planning in February to launch, with a beta for subscribers in April. One engineer built most of it, without a dedicated designer for most of the way. I wrote the strategy and planned the architecture, talked with the developer often and helped test along the way. It went relatively smoothly, which comes down to good planning and that engineer's execution.

What Expo gave us was consistency. Dependencies are easier to reason about across projects, upgrades are much smoother, and moving between projects is quicker because they're built the same way.

Everything we learned here, and on the projects after it, went into rebuilding the Action Network app the next spring.

What would make you start your next app on Expo, or not?
