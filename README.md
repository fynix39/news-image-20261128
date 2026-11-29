# 28 November 2026 in one image

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A newspaper front page summing up **Saturday 28 November 2026** in one image:
40 stories across 10 regions and 19 fields, a UTC timeline, a stat strip, a
world map with numbered pins, a DATE CHECK box listing the stories deliberately
left out because they belong to another day, and an EDITOR'S CHECK box stating
how the page was put together.

- **3 big stories:** Netanyahu offers his rival first turn in a unity
  government to break Israel's post-election deadlock · a magnitude 5.0
  earthquake rattles Los Angeles, the strongest there in 12 years · Taiwan
  votes — the ruling DPP doubles its local wins while the KMT holds Taipei.
- **10 mid stories** and **27 more** in the "Also on Saturday 28 November" list.
- Every story happened or was first reported on 28 November 2026, verified
  against dated Tier 1/2 sources (Reuters, AP, AFP, CNN, USGS, ABC, PANA,
  UN News). Trust tags: CONFIRMED = 2+ outlets, OFFICIAL = on the record,
  REPORTED = one outlet, CLAIM = a single-side claim flagged on a detail.
- The image is drawn entirely in code (PIL + DejaVu fonts) — maps, diagrams
  and icons included. No photos, no AI-generated art.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png`
(1024×1024 PNG, 244,297 bytes) to `$MAKEFUN_OUTPUT_DIR/entry.png`,
verifying the 1 MiB cap, the PNG signature and IHDR dimensions, walking
the PNG chunk chain and checking every chunk's CRC. Two runs write the
same bytes.

Entry for the [make.fun bounty "Sum up 28 November's world news in one
image"](https://make.fun/bounty/news-image-20261128).
