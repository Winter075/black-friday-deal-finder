# The Price Ledger — Black Friday deal finder

[![make.fun — black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Winter075/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Winter075/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static shopper's deal sheet built on 27 November 2026. It lists real Black
Friday deals checked in that session: each has the product, store, product
link, sale and usual price, discount, check time, the source the price was
read from, and an honest verdict on whether the price is genuinely good.

Search, category chips, store, discount floor and sorting all work in the
browser; the layout adapts to a phone. No network requests, no build step,
no framework.

## Run it

```sh
node serve.ts          # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
