---
title: When to force an update
description: iOS 26 broke our deep links, and how we decide between a hot update, a forced update and waiting.
date: 2025-10-01
month: 2025-10
tags: [Mobile, iOS, Releases]
---

For years, our app's deep links started with `action://`. They opened the app from notifications, emails and partner sites, and they just worked. Then iOS 26 came out and they stopped working reliably. Users noticed before we did, with complaints that links weren't opening where they should. Our hunch was that iOS had claimed a word that generic for itself.

The fix was a new link scheme, and it shipped early in October. Since the problem affected practically every version in the wild, the question was what to do about everyone who didn't update.

We rarely force anyone. We do keep a force update screen for very old versions, which lets us clean up things in the app and on the backend that aren't backwards compatible. This time we let the release roll out on its own until about 90 to 95% of users had it, then forced the rest. It went smoothly, with no complaints once the fix was out.

How we decide comes down to something like an Eisenhower matrix. A forced update planned ahead, to help a migration or clear out tech debt, is usually worth it. If a problem is important and urgent, we ship a hot update over the air. If the app is crashing early on launch, or something is badly hurting people's experience, we force it, since an app that crashes on launch may never get the chance to download a hot update.

This one was worth it. Forcing the last few percent fixed the problem for good instead of leaving a tail of people with broken links.

When did you last force an update, and would you do it again?
