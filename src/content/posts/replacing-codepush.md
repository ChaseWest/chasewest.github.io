---
title: Replacing CodePush
description: Microsoft retired App Center on March 31, so we moved our over-the-air updates onto our own AWS setup.
date: 2025-03-01
month: 2025-03
tags: [Mobile, React Native, Releases]
---

Microsoft retired App Center, and CodePush with it, on March 31. Our app shipped its over-the-air fixes through CodePush, so we had a deadline we didn't pick.

Over-the-air updates matter because they skip app review. New versions were reaching about 90% of users within days, and the replacement had to at least match that.

We went through a lot of options. Expo's EAS Update would have worked, but it's priced by monthly active users, and at our size that got expensive. Building our own was the front runner, since we already had the infrastructure. Then [Hot Updater](https://github.com/gronxb/hot-updater) came along, an open-source project that did much of what we'd have built anyway. We use it to push our update bundles to S3 behind CloudFront, plus a small amount of glue code in the app to pull the latest one.

The AWS side was new to a lot of the team. A colleague ran weekly AWS sessions as an internal course to help everyone learn it, and the setup that keeps the update bucket private behind CloudFront came straight out of those.

It shipped in our March release, alongside a React Native upgrade, and the switch was clean. Within a week we needed it: a bug with nested modals was breaking alerts in settings, and the fix went out over the air. By April it was part of our CI pipeline and CodePush was gone. Adoption of new versions moved closer to 99%.

My part was the decision, the architecture and the plan, then some of the building and testing. On a team this small, everyone wears a few hats.

If you're still on a retired update service, what's your plan?
