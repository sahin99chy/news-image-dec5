# December 5 in One Frame

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205).

## The image

One square frame, 1024 by 1024, that sums up December 5, 2026 in a single
glance. It gathers 48 verified stories from 12 regions into 27 drawn
scenes, arranged so the eye can travel the day region by region instead of
scrolling a feed.

The lead story is the Papua riots, given the largest scene at the top of
the frame. The rest of the day fans out below it: each scene is a small
drawn moment from one of the day's stories, captioned plainly so the picture
works on its own, with no article attached.

## How to run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `entry.png` into the output directory as `entry.png`. The
program uses only the Node standard library, makes no network calls, and
writes the same bytes on every run.

## License

MIT. See [LICENSE](LICENSE).
