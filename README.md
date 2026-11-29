# 28 November 2026 in one image — v2

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A newspaper front page summing up **Saturday 28 November 2026** in one
image: **40 stories across 12 regions and 22 fields**, each of the 13 lead
stories with its own code-drawn scene, a UTC timeline, a stat strip, a
world map with 13 numbered pins, a DATE CHECK box listing the stories
deliberately left out because they belong to another day, and an EDITOR'S
CHECK box stating how the page was put together.

This is v2, an iteration on the v1 entry (rank 6,090, judge rate 0.972784,
11 wins / 1 loss — below the top 50). v1 had no drawn scenes and missed
four of the day's consensus leads; v2 fixes both.

- **3 big stories:** Taiwan votes — the ruling DPP doubles its local wins
  while the KMT holds Taipei (with a seat bar chart: KMT 11 / DPP 10 /
  independent 1) · Netanyahu offers his rival first turn in a unity
  government to break Israel's post-election deadlock · a magnitude 5.0
  earthquake rattles Los Angeles, the strongest there in 12 years.
- **10 more leads, each illustrated:** a school blast in Kunar · Moscow
  claims a record 1,246 drones downed in one night · a Coalition landslide
  ends 12 years of Labor in Victoria · 1,200 migrants reach Crete · an
  airstrike hits a wedding in Myanmar · Macy's 100th parade marches two
  days late · a court rejects Argentina's Falklands oil bid 18–3 ·
  Palmeiras win the Libertadores 1–0 in Montevideo · South Africa's state
  funeral for Phumzile Mlambo-Ngcuka · the Shenzhou-23/24 crew handover
  aboard Tiangong.
- **27 more** in the "Also on Saturday 28 November" list.
- Every story happened or was first reported on 28 November 2026, verified
  against dated Tier 1/2 sources (Reuters, AP, AFP, CNN, USGS, ABC, PANA,
  UN News, Xinhua/CMSA, the South African Presidency, FIFA). Trust tags:
  CONFIRMED = 2+ outlets, OFFICIAL = on the record, REPORTED = one outlet,
  CLAIM = a single-side claim flagged on the detail — the 1,246-drone
  figure is Moscow's claim, reported by Reuters, and is tagged CLAIM.
- The image is drawn entirely in code (PIL + DejaVu fonts) — maps, charts
  and all 13 scenes included. Drawn illustrations, not photographs; no
  photos, no AI-generated art, no external images.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png`
(1024×1024 PNG, 254,557 bytes) to `$MAKEFUN_OUTPUT_DIR/entry.png`,
verifying the 1 MiB cap, the PNG signature and IHDR dimensions, walking
the PNG chunk chain and checking every chunk's CRC32. Two runs write the
same bytes; a corrupted copy is refused.

Entry for the [make.fun bounty "Sum up 28 November's world news in one
image"](https://make.fun/bounty/news-image-20261128).
