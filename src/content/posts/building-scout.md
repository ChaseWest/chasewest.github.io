---
title: Building Scout, my fantasy football tool
description: A draft and in-season tool for my fantasy leagues, built mostly by Claude, the auction bug that looked right, and the report card it gave itself.
date: 2026-09-01
month: 2026-09
tags: [AI, Fantasy football]
---

I play in several fantasy football leagues. Every summer I'd open a dozen tabs of rankings, projections and news and try to keep them straight across every draft. This year I built one tool to pull it together and called it Scout. Claude wrote most of the code: it co-authored 174 of the 200 commits.

Scout puts projections, ADP from several sites, Vegas win totals and last season's usage from [nflverse](https://github.com/nflverse) into one table, ranked separately for best ball, half-PPR and auction. During a draft I can send it a screenshot and ask who to take. After the draft it became a weekly plan for start/sit, waivers and trades.

Claude was fast, sometimes too fast. Three times it fixed one thing by regenerating the whole board and dropped columns I'd already built. A written spec of what the board must always contain put a stop to that.

The bigger check was knowing the game. For auctions, Scout gives every player two prices: cost, what the room will probably pay based on two seasons of real auctions, and worth, what he's worth to my team. Rooms don't pay the same every year, so I added a range, and the first version put it on worth. A player worth $36 showed up as "worth up to $56," which any fantasy player reads as "fine, bid $56." The range measured how unpredictable the room is, not how good the player is. The math was right and the number was in the wrong place, so everything on screen looked reasonable. I caught it because no $36 player is worth $56 to anybody.

Those two seasons of auctions also said stars are overpriced and usually still good. Players bought for $45 or more cost about $20 more than they returned, on average, but most of them didn't bust. At $1, most did.

Every four weeks Scout grades itself. Through week 11, its lineup advice would have cost me about six points a week compared with what I actually started, and its win odds were less accurate than Yahoo's. Its buy-low calls did hold up over three or more weeks.

So it's good at the slow questions and worse than me on Sunday morning. My league-mates asked if I'd share it or sell it. Maybe once it beats me at lineups.

If you build one, have it grade itself early, and read the grades.
