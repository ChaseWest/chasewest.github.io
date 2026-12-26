---
title: Upgrading a five-year-old React Native app
description: SvenskaFans goes from React Native 0.63 to 0.78 in one jump, and why we pin our dependencies.
date: 2025-11-01
month: 2025-11
tags: [Mobile, React Native]
---

This month the [SvenskaFans](https://www.svenskafans.com) app went from React Native 0.63, released in 2020, to 0.78. That's five years of upgrades in one jump.

The app came to us through an acquisition, and it sat for a while without being a priority. Every release it skipped made the next upgrade bigger.

The work itself was mostly patience. Every package update had to be tried on iOS and Android against the new React Native version, and each one could break something the app already did. Some packages were no longer maintained at all and had to be replaced. It was trial and error, and it was tedious.

My part was keeping it moving. We'd been through similar upgrades on other apps, so I helped plan it, helped test, and was a sounding board when an obscure package issue came up, so nobody stayed stuck for long.

It's a good argument for a rule we adopted on our main app early this year: pin every dependency to an exact version, so a package can't change underneath you between two builds of the same code. Upgrades only happen when you choose them. The catch is that you have to keep choosing them, or you end up five years behind.

It isn't finished. A few old dependencies still keep the app off React Native's new architecture, so the next upgrade means replacing them too.

How far behind is your oldest app?
