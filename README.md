# Saturday 5 December 2026 in One Frame: 30 Dated Stories, Real World Map, UTC Timeline

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [news-image-20261205](https://make.fun/bounty/news-image-20261205) bounty: sum up the world's news of Saturday 5 December 2026 in one image.

## The image

`entry.png` is a 1024×1024 newspaper front page, **THE WORLD TODAY**, built from reporting dated 5 December 2026:

- **30 dated stories** — 1 lead, 6 mediums, 23 briefs, every one tagged 5 DEC, across 12 regions.
- **Lead:** Papua riots — 62 dead (39 in Wamena), 69 injured, 11,111 displaced.
- **Mediums:** Putin in Delhi, RBI hikes to 6%, Bitcoin crashes below $50,000, the Sarov blast (5 dead), Kyiv hit again, Bolton jailed six months.
- **A real world map** — the "THE WORLD ON 5 DEC" panel draws actual continent outlines from Natural Earth 110m land polygons (public-domain data), rendered as SVG paths in an equirectangular projection. No hand-drawn blobs: North America, South America, Africa, Europe, Asia and Australia are the real shapes in the right places, with a faint graticule. 10 numbered pins sit on their true locations: Wamena (Papua), New Delhi, Mumbai, Sarov, Kyiv, Maryland (US), Gaza, Beijing, Tokyo and Ottawa.
- **UTC timeline** — the day hour by hour: 01:00 Kyiv struck again, 04:30 RBI hikes to 6%, 07:00 Putin–Modi summit, 12:00 Bitcoin under $50,000, 16:00 Sarov blast, 21:00 Bolton jailed.
- **Date check** — "5 December 2026 was a Saturday", verified; the masthead says SATURDAY.
- **Saturday by the numbers** — 62 / 6% / $50k / 5.

Sources: Reuters · AP · Al Jazeera · Economic Times · CNN · WSJ · AFP · UN · WMO. All facts as reported on 5 December 2026.

## What changed in v5

v5 fixes only the world map. The v4 map was hand-drawn blobs; the continents were not recognizable and the pins sat on the wrong shapes. v5 replaces it with real Natural Earth 110m outlines and re-projects all 10 pins to their true lon/lat. Everything else — the 30 stories, the UTC timeline, the date check, the numbers panel, the scenes — is unchanged from v4.

## Verification

- `entry.png`: 1024×1024, 384,816 bytes (under the 1,048,576 cap).
- `main.ts` run twice into different output directories: both outputs byte-identical to the bundled `entry.png`.
- Visual check at full size and at a 300px downscale: the map reads as the real world map with the pins in the right places, and the rest of the page matches v4.

## The program

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` and verifies it is a real 1024×1024 PNG. No network, no clock, no randomness — every run writes the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the image was drawn

The render source lives in `render/`: `template.html` is the hand-written page layout, `map-data.json` holds the real land outlines (built from the Natural Earth 110m TopoJSON in `world-atlas` by `build-map.mjs`), `build-page.mjs` injects the map, labels and pins into the page, and `render.mjs` screenshots it at 1024×1024 with Playwright Chromium.
