---
title: Three months of AI on the team
description: What worked and what didn't once the whole team was building our app with Claude Code, and why consistency matters more than the solution.
date: 2026-06-01
month: 2026-06
tags: [AI, Engineering leadership, Code review]
---

The rebuild started with me and Claude Code in March. By June the whole team was building the app that way.

The guides worked from the start: the rules for the codebase live in files the agent reads at the start of every session, including the crash-prevention rules we carried over from the old app. In June the team added a shared PR review skill that checks every change against a written rubric. As the rubric got better, reviewers spent less time on stylesheets and common patterns and more on the parts that needed a person.

What didn't work, in the team's own words from our first architecture sync of July: "Duplicate functions are pretty common." PRs got big, and one request to consolidate a few things came back as a much larger refactor than anyone expected. The agent sometimes stopped at "good enough."

The worst PRs were the ones where the AI forced a fix in the wrong part of the stack, like working around a backend problem in the app instead of fixing it at the source.

So we keep adapting, with more skills and documentation to keep the work efficient and consistent. Consistency matters most to me. I often care less about which solution we pick than that the whole team picks the same one. Agents make that harder, and they can also make it easier: with the documentation and skills set up right, they're more consistent than we are.

We're spending much more time planning and testing, and we're getting to the point where the code is an artifact of the product. Reading it line by line is becoming rare. Understanding the architecture choices, and why things are done a certain way, matters more than ever.

Which of these has your team hit?
