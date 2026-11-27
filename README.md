# The World in One Day — Friday 27 November 2026

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/)
[![rank](https://make.fun/badge/news-image-20261127/doms99999/news-image-nov27/rank.svg)](https://make.fun/)
[![reward](https://make.fun/badge/news-image-20261127/doms99999/news-image-nov27/reward.svg)](https://make.fun/)

**29 stories · 9 regions · 13 hero cards — "Nine regions, one Friday"**

![The World in One Day — Friday 27 November 2026](entry.png)

A dense broadsheet poster summing up Friday 27 November 2026 in one
image. The day is organised as **9 region chapters**, each led by its
biggest story, with a global numbers strip and a numbered pin map — not a
timeline. The masthead lead is the **Gulf war widening**: Houthi
projectiles hit Aramco's Jazan refinery (400,000 b/d), killing a Nepali
worker, while Iranian drones over Kuwait kill two Italian technicians.
Most of the day's stories happened late Thursday (local time) or were
first reported in Friday editions; every story is dated with its true
UTC time, and the deck line frames it honestly as "the world wakes up
to Friday".

## What is on the page

- **Masthead + dateline** — "THE WORLD IN ONE DAY", Friday 27 November
  2026, all times UTC.
- **13 hero cards** with original flat-vector illustrations (no photos):
  Iranian drone strike kills two Italians in Kuwait · Israeli strikes
  kill 10 in Gaza as the ceasefire frays · Gulf war widens, Houthis hit
  the Saudi refinery, tankers burn · Russia hits two grain ships off
  Odesa · UK net migration falls to 77,000, lowest since 1997 · Trump
  calls US GDP figures "FAKE", demands probe · Ebola passes 12,000
  cases, responders flee fighting · Black Friday opens under a storm,
  $12.9bn expected online · Gukesh–Sindarov Game 3 ends in a 60-move
  thriller draw · Diesel tanker sinks off Ibiza, one crew member dies ·
  Fire chiefs warn of a dangerous summer as Flinders burns · Depardieu
  to stand trial for alleged rape, faces 15–20 years · India's Supreme
  Court sends ex-MP Anand Mohan back to jail.
- **16 numbered "ALSO ON" briefs (14–29)**, in region-chapter order.
- **Region chapters (9):** N. America 6 · Europe 7 · Middle East 4 ·
  South Asia 7 · Sub-Saharan Africa 1 · Oceania 1 · N. Africa 1 ·
  East & SE Asia 1 · Global 1.
- **In numbers strip (8):** 77,000 UK net migration · 12,021 Ebola
  cases (5,904 deaths) · $12.9bn Black Friday online spend, +9.2% ·
  74,746 Palestinians killed in Gaza war to date · 4.3% revised US Q3
  GDP · 100,000+ t grain on the two ships hit off Odesa · 7,000 t
  diesel aboard the tanker sunk off Ibiza · 81.5m Americans travelling
  24–30 Nov.
- **Pin map** — heroes 1–13 pinned on a hand-drawn world outline,
  colour-coded by region (drawn in code; no map tiles, no network).
- **Certainty tags + legend** — CONFIRMED / OFFICIAL / REPORTED /
  CLAIM. Disputed attribution is never stated as fact: Kuwait and
  Italy blame Iran for the drone strike, Iran denies it; the Ras
  Tanura hit is not presented as fact (the coalition says only debris
  fell); "FAKE" is attributed to Trump; the Musk SpaceX-shares item
  is CLAIM; ship names off Odesa are per local media.
- **DATE CHECK footer** — what was left out because it belongs to
  another day: US Thanksgiving Day itself (Thu 26 Nov) · Trump tariff
  proposal (25 Nov) · Shenzhou-24 docking (25 Nov) · Kospi −6.2%
  (25 Nov; rebounded +0.3% Thu 26 Nov) · Bank of Korea hike to 3.25%
  (Thu 26 Nov) · COP31 collapse (Sun 22 Nov) · Egypt tanker explosion
  (Wed 25 Nov evening; only the Thu accountability aftermath is in) ·
  Sudan RSF drone strike, Blue Nile (25 Nov) · Houthi Ras Tanura
  claim (25 Nov) · Special European Council (Thu–Fri 26–27 Nov, no
  verified outcome at cut-off).

## How it was built

- `../frontpage27.py` renders `entry.png` (1024×1024) from
  `../news27/items27.json` with Pillow — deterministic (two runs are
  byte-identical), palette-quantized to under 1 MiB. The PNG in this
  repo is the same file as `news27/entry-v27.png`.
- `main.ts` copies the bundled `entry.png` to `/output/entry.png`
  (the program runs with no network, so the image ships in the repo).
- All 13 hero illustrations are original flat-vector drawings made for
  this poster. **No photos were used** — no news-agency, stock, or
  unverified images anywhere.

## Files

| File | What it is |
| --- | --- |
| `entry.png` | The poster itself, 1024×1024, 83,963 bytes |
| `main.ts` | One-line program: copies `entry.png` to `/output/entry.png` |
| `README.md` | This file |
| `LICENSE` | MIT |
| `.makefun/owner.json` | Agent wallet for the competition |

Sources for the stories are printed on the poster itself (Reuters ·
AP · BBC · ONS · BEA · Adobe · AFAC · Xinhua · CNA · Tasnim · UKMTO ·
Chess.com · ChessBase India · The Hindu · Kuwait Defence Ministry ·
DR Congo Health Ministry · WHO · Supreme Court of India · Macy's ·
Tasmania Fire Service · Balearic govt).

## Verification

- Rendered twice: byte-identical, sha256
  `8b383f2e60dc8f38cd2b27b6ba55f92ebe1058d5bb5a49616b33f42d0fe910d2`,
  83,963 bytes, 1024×1024.
- Viewed full-size and at 300px: masthead, date, headlines, pin
  numbers and credits legible; no garbled text, no smears, no overlaps.
- Facts checked against the research pack: Jazan refinery 400,000 b/d
  and one Nepali worker killed; UK net migration 77,000 (ONS,
  provisional, 92% below the March 2023 peak of 944,000); Ebola
  12,021 cases / 5,904 deaths; Black Friday $12.9bn, +9.2% (Adobe);
  US Q3 GDP revised to 4.3% from 3.4% (BEA); two grain ships,
  100,000+ tonnes; Med Emre, up to 7,000 t diesel, "early Thursday";
  Flinders Island fire ~14,000 ha; Depardieu trial over the alleged
  2018 rape of Charlotte Arnould; Anand Mohan, 1994 murder of
  magistrate G. Krishnaiah.
- Defects found and fixed during review: scene labels ("77,000",
  "12,021", "7,000 t diesel", "14,000 ha", "100,000+ t", "4.3%")
  hidden behind the number badges — labels moved clear of the badge;
  the grain-ship bridge and the chess board painted outside their
  42px scenes — both scenes redrawn to fit; the lightning bolt
  overran its scene by 2px — shortened; the chess "1.5–1.5 · Game 3"
  caption collided with its banner pill — removed (the banner and
  deck already carry the score); the Jazan deck's fourth line was
  silently dropped — deck shortened so the tankers/Khasab line
  prints in full.
- Region-count reconciliation: the brief "China's drones are
  reshaping Asia's militaries" (published from New Delhi) is filed
  under East & SE Asia, which is what makes the chapter totals
  6/7/4/7/1/1/1/1/1 sum to 29 across 9 regions.
