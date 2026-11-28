# DealBeacon — Black Friday & Cyber Monday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Dekarizq/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Dekarizq/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

DealBeacon is a static Black Friday and Cyber Monday deal finder: 48 real deals at 9 stores, every price checked by hand on 27–28 November 2026. Each deal shows the product, the store, a link to it at the store, the sale price, the usual price, the discount, when the price was checked, where it was read, and an honest verdict — REAL DEAL (lowest price seen), STRONG DEAL (big cut, worth it) or ROUTINE SALE (small cut, seen cheaper). A Deal Score (0–100) ranks every deal so the strongest are first: the homepage opens with a Top 10 by Deal Score, and a "Same product, best price wins" table compares one product's price across stores.

## Use it

Serve `app/` with any static server and open `index.html`:

```sh
node serve.ts
# then open http://localhost:8080
```

Search deals by name, filter by category, store and discount (30%+ / 50%+), and sort by Deal Score, biggest discount, biggest saving or lowest price. Every deal has its own page, e.g. `#/deal/ring-doorbell-bundle`. The site works on desktop and on a phone, loads no network resources, and keeps all its data in its own files under `app/`.

## How the deals were checked

Each deal was found and verified in the build sessions on Black Friday, 27–28 November 2026, by reading the price at the named store or in the named deals roundup that links to it (CNN Underscored, Gizmodo, PopSci, Tom's Guide, TechRadar, 9to5Toys, Tasting Table, Consequence, PC World and others). The v1 headlines were re-checked live on 28 November (Ring bundle, LG C6 OLED, Dyson V9), eleven store links were upgraded from store search pages to the verified product page, and twelve more deals were found and checked on 28 November. Prices can move after the check — the check time and the source are printed on every deal card and detail page, so a shopper can re-check at the store before buying.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of this site in a browser: the homepage, a filtered view, the phone layout and a deal detail page.
