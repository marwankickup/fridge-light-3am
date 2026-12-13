# fridge-light-3am

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/marwankickup/fridge-light-3am/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/marwankickup/fridge-light-3am/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

An entry for the make.fun bounty [Your Fridge Light Saw Everything at 3 A.M.](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d).

The fridge light only exists while the door is open, so its whole night is a series of short, bright interrogations. This program prints its testimony from the latest one — a single line of 160 characters or fewer naming the leftover being eaten, the excuse mumbled mid-bite, and who gets blamed at breakfast, ending on a turn:

> Tiramisu your sister hid behind the milk, 'just one bite so it fits' — blame Biscuit at breakfast. I wake each opening; Biscuit keeps no fork by bed — you do.

## Run it

Requires Node.js 22.18 or later (it runs TypeScript directly). Pure Node standard library, no dependencies.

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The output is deterministic: every run writes the exact same bytes.
