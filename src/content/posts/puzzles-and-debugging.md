---
title: Board games, logic puzzles and debugging
description: Scrabble, Catan, D&D, and the Hermes sort bug that changed our app without changing our code.
date: 2026-04-01
month: 2026-04
tags: [Puzzles, Engineering]
---

I like solving puzzles. At home that means board games, logic puzzles and video games. At work it's usually a bug.

Our favorites at the table are Scrabble, Catan and Love Letter, which the kids enjoy too. I've played Dungeons & Dragons on and off since high school, and when I can, I'd rather play than be the Dungeon Master. On a screen it's Baldur's Gate 3, Rocket League and Red Dead Redemption 2, among plenty of others.

One bug has stuck with me for years. We moved the Android version of our early React Native Action app to Hermes, the JavaScript engine built for React Native, and some sorting stopped behaving the way it had. The cause was the 0 case. A sort comparator returns a negative number, a positive number or 0, and 0 means "these two are equal." Hermes handled that case differently than JavaScriptCore, the engine we'd been on, so code that had worked for years quietly changed behavior.

That's what made it a puzzle. Nothing in our code had changed, only the engine running it.

What's on your table this month?
