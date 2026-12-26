---
title: Four numbers for mobile quality
description: Crash-free users, releases that need no patch, test coverage and time to fix, and the weekly review that made them matter.
date: 2025-04-01
month: 2025-04
tags: [Mobile, Quality, Engineering leadership]
---

In March I wrote down what healthy looks like for our mobile apps. We wanted a baseline, so that if something went wrong we'd know what normal was and could act when we'd left it. It came down to four numbers.

**Crash-free users.** The obvious one. We hold above 99.9%.

**Releases that need no patch in their first week.** Over-the-air updates make it cheap to fix a bad release, which also makes it easy to ship one. Counting the releases that needed no over-the-air patch in their first seven days keeps us honest about what goes out.

**Automated test coverage.** After years of moving fast as a startup, we were starting to add more tests. Tracking coverage shows whether that's actually happening.

**Time to fix a critical issue.** The goal is within 24 hours, from report to a fix in users' hands.

I set up Crashlytics and Grafana dashboards for them, and the teams went through them in a weekly review. The habit of looking mattered as much as the numbers. Going through them every week got the whole team looking at metrics, and it's how we caught release issues early and noticed when a rate spiked and was worth investigating.

The numbers have lasted. The meetings have changed since, and we added alert thresholds, so a spike finds us instead of waiting for the next review.

What would your team's four be?
