# 28 November 2026 in one image — v3

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/fynix39/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A newspaper front page summing up **Saturday 28 November 2026** in one
image: **40 stories across 13 regions and 23 fields**, each of the 13
lead stories with its own code-drawn scene, a UTC timeline, a stat
strip, a clean world map with 13 numbered pins, a DATE CHECK box listing
the stories deliberately left out because they belong to another day,
and an EDITOR'S CHECK line stating how the page was put together.

This is v3, an iteration on the v2 entry (rank 2,705 of 13,992, judge
rate 0.980122, 11 wins / 1 draw / 0 losses — outside the top 50, where
every entry is 12-0). v2's breadth already matched the winners, so v3
attacks the quality gaps the post-mortem found by comparing v2 with the
rank 1 / 3 / 10 artefacts:

- **Recognizable scenes, redrawn.** v2's scenes were abstract and small
  (a hexagon and a box for Taiwan, an "N" circle and an arrow for
  Netanyahu). v3 draws the places and moments themselves: Taipei 101
  over green mountains beside a ballot box, a school beside its blast,
  a night city under drones, a migrant boat, a wedding hall, a
  rotation offer, a seismograph, a parade balloon, an oil rig, a
  trophy, a half-mast flag, a rocket and its station.
- **Deeper leads.** Every lead now carries a 2–3 sentence summary with
  specific facts and figures, one UTC time, 2–3 named sources, and a
  one-line WHY IT MATTERS. The Taiwan panel keeps its seat chart
  (KMT 11 / independent 1 / DPP 10) and adds the Taipei vote shares
  (Chiang, KMT 53.7% · Shen 45.7%).
- **Stronger selection.** 15 of v2's 27 ALSO stories are swapped for
  stronger ones, each verified against dated Tier 1/2 sources: the
  Kamchatka M6.7 quake, Virginia's 51 measles cases, Wyoming snow up to
  18 inches, a Kazakhstan cyclone, El Niño floods in Peru and Ecuador,
  Russian drones over Kyiv, 250,000+ fleeing fighting in South Kivu,
  Algeria's local elections, Nigeria's nationwide voting-machine test,
  Sarawak's record 29 unopposed seats, Small Business Saturday, the
  Braves re-signing Mahle for $40m, Russell's Qatar pole, Malinin's NHK
  Trophy, and the All Blacks beating England 26–8.
- **One date correction.** v2 carried the MSF Gaza strike as a
  Saturday story. MSF's own statement, UN News and CNN all put the
  strike on the night of Friday 27 November (first reported Saturday),
  so v3 drops it and lists it in DATE CHECK, following the rank 1
  entry.
- **Clean map.** v2's dotted map is replaced by a solid-land outline
  map in the winners' manner.

- **3 big stories:** Taiwan votes — the KMT keeps Taipei and 11 posts
  while the DPP doubles to 10 · Netanyahu offers his rival first turn
  in a unity government to break Israel's post-election deadlock · a
  magnitude 5.0 earthquake rattles Los Angeles, the strongest there in
  12 years.
- **10 more leads, each illustrated:** a school blast in Kunar ·
  Moscow claims a record 1,246 drones downed in one night · a Coalition
  landslide ends 12 years of Labor in Victoria · about 1,000 migrants
  reach Crete in a day · an airstrike hits a wedding in Myanmar ·
  Macy's 100th parade marches two days late · a court rejects
  Argentina's Falklands oil bid 18–3 · Palmeiras win the Libertadores
  1–0 in Montevideo · South Africa's state funeral for Phumzile
  Mlambo-Ngcuka · the Shenzhou-23/24 crew handover aboard Tiangong.
- **27 more** in the "Also on Saturday 28 November" list.
- Every story happened or was first reported on 28 November 2026,
  verified against dated Tier 1/2 sources (Reuters, AP, AFP, USGS, ABC,
  PANA, Xinhua/CMSA, the South African Presidency, FIFA, Formula 1,
  APS, Bernama, NWS, Kazhydromet, INEC). Trust tags: CONFIRMED = 2+
  outlets, OFFICIAL = on the record, REPORTED = one outlet, CLAIM = a
  single-side claim flagged on the detail — the 1,246-drone figure is
  Moscow's claim, reported by Reuters, and is tagged CLAIM.
- The image is drawn entirely in code (PIL + DejaVu fonts) — maps,
  charts and all 13 scenes included. Drawn illustrations, not
  photographs; no photos, no AI-generated art, no external images.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png`
(1024×1024 PNG, 259,492 bytes) to `$MAKEFUN_OUTPUT_DIR/entry.png`,
verifying the 1 MiB cap, the PNG signature and IHDR dimensions (8-bit
RGB), walking the PNG chunk chain and checking every chunk's CRC32,
requiring IHDR first and exactly once, at least one IDAT, and the file
to end exactly at IEND. Two runs write the same bytes; corrupted copies
are refused (bad IDAT CRC, a chunk before IHDR, a duplicate IHDR, and
an illegal IHDR interlace method were all tested).

Entry for the [make.fun bounty "Sum up 28 November's world news in one
image"](https://make.fun/bounty/news-image-20261128).
