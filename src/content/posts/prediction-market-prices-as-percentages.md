---
title: Showing prediction-market prices as percentages
description: A prediction-market partner needed its prices shown as probabilities, not betting odds, so we made the odds format a backend setting.
date: 2026-12-01
month: 2026-12
tags: [Mobile, Web, Prediction markets, Architecture]
---

In December, a prediction-market partner asked us to change how its prices show up in our app and on our website. Both display odds in whatever format the user picks: American, decimal or fractional. A prediction-market price is a probability, so it should read like one: 62%, not -163.

The first plan was a quick fix in the app, shipped as an over-the-air patch. We replaced it with a better one: the format now comes from the backend, as a setting on each market and each book. The app and the website show what they're told. Outside the betslip a percentage is a whole number held between 1% and 99%, and in the betslip you can still type a decimal like 62.5.

That matters because rules like this keep coming. When the next partner or regulator wants a different format, it's a configuration change, not an app release waiting on review.

A week later came the wording. A prediction market isn't a sportsbook, so the partner's screens couldn't say "bet." "Bet Now" became "Trade," and a few labels changed with it. That shipped as an over-the-air update, so it reached most people within days instead of waiting on the stores.

Moving the format to the backend was a joint call between our senior leads and me. The app, the website and likely other products would all need display options, so one setting in one place made the most sense. My part after that was coordinating across those teams and with stakeholders, and getting the changes out with the team.

How does your app handle rules that change faster than your release cycle?
