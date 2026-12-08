# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/dwi085/makefun-btc-tomorrow-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/dwi085/makefun-btc-tomorrow-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A make.fun bounty entry: a small deterministic program that writes one sharp
BTC call for tomorrow (9 Dec 2026) to `/output/entry.txt` — one committed
direction, one specific catalyst, one exact invalidation level.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No network, no dependencies, no randomness. Two runs produce byte-identical
output. Requires Node 22+.

## The call

Bitcoin pushes toward $50,000 tomorrow as the Fed's widely expected 25bp hike
lands already priced in and Powell's press conference triggers short-covering
after the $40,900 quantum-scare washout; the call is dead if BTC closes below
$45,000.

Built from fresh market data checked on 8 Dec 2026 (BTC ~$46,880, 24h range
$46,200–$48,272, recovering from the $40,900 weekend low) and the FOMC
decision due Wednesday 9 Dec.
