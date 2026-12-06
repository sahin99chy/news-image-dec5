# December 5 in One Frame

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image that sums up 5 December 2026 in world news: **31 stories, 11 regions**,
drawn as a single newspaper front page.

## What is on the page

- **The lead:** Papua burns — 62 dead, 69 injured, 11,111 displaced after two days
  of rioting over the independence anniversary; Wamena counts 39 dead.
- **Six mediums:** the Sarov blast (5 dead, no radiation risk); Congo's war a year
  after Trump's peace deal (FRN rebels take Luvungi, 6,000 flee to Burundi);
  the RBI's jumbo hike (repo up 50bps to 6% on a 5-1 vote); Trump signs
  63 pardons; Gagan Narang takes the IOA helm unopposed; four cheetah cubs
  born at Kuno on International Cheetah Day (India's total hits 66).
- **The day in brief (24 stories):** the US F-16 down near Hormuz, the China
  tunnel fire (26 dead), the Reko Diq attack, Bolton jailed, the Fort Hood
  gunman executed, Lagarde picked to chair the World Economic Forum, Yoon's
  sentence cut to 23 years, Gambia votes, Brent at $91.63, the US shedding
  6,000 jobs, Gukesh drawing Game 9, the IPL 2027 auction list, and more.
- A six-stop timeline runs from Friday morning to Saturday's Gambia vote.

Every number was checked against reporting from 4–5 December 2026
(Reuters, Associated Press, AFP, Al Jazeera, The Hindu, Times of India,
WMO, PIB). The page is deliberately leaner than a 54-story broadsheet:
fewer stories, a bigger lead, roomier medium cells and one clear brief
per line of news, so the whole frame reads at a glance. Six thin or
soft items from the earlier draft (a UK growth note, an unverified
Ukraine-recruitment claim, a trade-talks update, a local blast, a
parliament calendar item and a culture opening) were cut outright
rather than squeezed in.

## How it is built

`main.ts` is the entry program. It embeds the finished 1024x1024 PNG
(base64) and writes it to the output directory. Node standard library
only — no network, no clock, no randomness — so every run produces the
identical file.

```sh
# default output directory is /output
node main.ts

# or point it somewhere else
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## Verification

- `entry.png`: 1024x1024, 241,349 bytes (under the 1 MiB cap).
- `main.ts` run twice with different `MAKEFUN_OUTPUT_DIR` values:
  both outputs byte-identical to `entry.png`
  (sha256 `bebfaf1a84dec9a4677933d0464cae933995452aa7b3c0c8e835bfdbdb4abb7b`).
- Visual check at full size and at a 300px downscale: masthead, timeline,
  lead, all six mediums, all 24 briefs, endmark and footer are complete,
  with no clipping or overflow.
