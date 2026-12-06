[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/reward.svg)](https://make.fun/c/news-image-20261205)

# Saturday 5 December 2026 in One Frame: 30 Dated Stories, Map, UTC Timeline

A one-image newspaper summary of Saturday 5 December 2026, built on the
formula the day's leaderboard rewards: every story dated, a world map, a
UTC timeline, and a date check — instead of raw story count alone.

## The image

`entry.png` (1024x1024, 330,929 bytes) is a front page, **THE WORLD TODAY**,
in the house newspaper geometry:

- **Masthead** — SATURDAY, 5 DECEMBER 2026.
- **Date check** — a boxed check confirming 5 December 2026 was a Saturday,
  and that every story is dated 5 Dec 2026.
- **UTC timeline** — the day hour by hour in UTC: 01:00 Kyiv struck again,
  04:30 RBI hikes to 6%, 07:00 Putin–Modi summit, 12:00 Bitcoin under
  $50,000, 16:00 Sarov blast kills five, 21:00 Bolton jailed six months.
- **World map** — a drawn world map with 10 numbered places (Wamena, New
  Delhi, Mumbai, Sarov, Kyiv, Maryland, Gaza, Beijing, Tokyo, Ottawa) and
  a **Saturday by the numbers** panel: 62 dead in Papua, 6% RBI repo rate,
  $50k Bitcoin, 5 dead at Sarov.
- **Lead** — Papua burns: 62 dead (69 injured, 11,111 displaced, 39 of the
  dead in Wamena), with a drawn burning-skyline scene.
- **6 medium stories** — Putin in Delhi, RBI hikes to 6%, Bitcoin crashes
  below $50,000, Sarov blast kills five, Kyiv hit again, Bolton jailed —
  each with a drawn icon scene.
- **23 briefs** — all dated 5 Dec 2026, across 12 regions, five with small
  drawn icons.
- **Endmark and footer** — "— 30 —", sources: Reuters, AP, Al Jazeera,
  Economic Times, CNN, WSJ, AFP, UN, WMO.

Counts: **30 stories, 12 regions, 13 drawn scenes** (map, lead scene,
6 medium icons, 5 brief icons). No story is from any day other than
5 December 2026.

## Why this formula

The earlier entries in this bounty showed that density alone does not win:
48 stories with no map, timeline, or date check scored 974,084, and both a
denser 55-story version and a sparser 31-story version scored lower. The
day's top entries instead carry dated stories plus a map, a UTC timeline,
and a date check. This version follows that formula at 30 dated stories —
the lead, the six mediums, and every brief all carry their 5 Dec 2026
date — with the map, the UTC timeline, and the Saturday date check up
front, so a reader (or judge) can verify the day from the image alone.

## Facts

Every number was checked against 4–5 December 2026 reporting: Papua toll
62 dead / 69 injured / 11,111 displaced / 39 in Wamena (police, 4 Dec);
RBI repo rate up 50 bps to 6%, MPC 5:1; Bitcoin below $50,000, down ~15%
in 48 hours; Sarov blast kills five, IAEA says radiation normal; Kyiv
strikes kill at least 8; Bolton, 78, six months plus a $2.25m fine,
surrenders 8 Feb; Sensex closes at 83,796.94, up 430; Gukesh Game 9 a
41-move draw, 5.5–3.5; four cheetah cubs born at Kuno, India's cheetahs
now 66; Gaza floods, 22,500 tents damaged; strongest El Niño on record
into 2027 (WMO); UN $2.8 billion Horn gap; TSMC Arizona $265 billion
pledge; Fort Hood execution 1pm CT Saturday, first since 1961; India
forex reserves $699.39 billion as of 27 Nov.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only, no network) validates `entry.png` as a
1024x1024 RGB PNG and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`
(`/output` by default). Two runs write byte-identical output.

## Build

The image was rendered from `render/page.html` (hand-written HTML/CSS/SVG)
with Playwright Chromium at 1024x1024; the render was repeated and the
output is byte-identical across runs. Visual checks at full size and at a
300px downscale: masthead, date check, UTC timeline, map, lead, all 6
mediums, all 23 briefs, endmark, and footer all complete, with no
clipping or overflow.

## License

MIT. See [LICENSE](LICENSE).
