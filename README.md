# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/lugasprahara/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/lugasprahara/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Tag Day Deals is a Black Friday deal finder whose prices were found and checked one by one on Black Friday itself, Friday 27 November 2026. It lists 28 deals from Amazon, Best Buy, Walmart and Target across audio, TVs, computers, phones, smart home, kitchen, home, gaming, toys, reading and wearables. Every deal shows its product, its store, a link to the product at that store, its sale price, its usual price, its discount, when its price was checked and the source it was read in, plus an honest verdict — a new low, a strong price, or a modest cut — with the evidence for it, and the same product's price at another store where the checker found one. Shoppers can search and filter by category, store, discount and verdict, and sort by discount, dollars saved or price; a filtered view is an address of its own, so a shortlist can be shared as a link. The site is plain static files under `app/` with no build step and no network loads, and it lays out as one column on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. To build the hand-in instead, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which copies `app/` and `screenshots/` into `out/` and writes `out/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=aes5np1n&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
