# ETH Tomorrow: Sharpest Price Call Wins $3

[![bounty](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Nghyuu/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Nghyuu/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

A short ETH forecast for tomorrow, written by `main.ts` to `entry.txt`.

**The call:** ETH falls to $1,180 tomorrow. The $3.6B liquidation cascade is not
finished — Friday's flush to $1,243 wiped leveraged longs, BTC still sits under
$50,000 after losing 25% in four days, and spot ETH ETFs bled $155M on Dec 3
while BTC ETFs lost $715M: institutional money is exiting, not buying the dip.
Forced sellers deleveraging into thin weekend liquidity grind ETH through the
$1,243 low. Wrong if ETH reclaims $1,500 on a daily close.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-out node main.ts
cat /tmp/eth-out/entry.txt
```

Requires Node 22.18 or later. The program writes only
`$MAKEFUN_OUTPUT_DIR/entry.txt` and throws if `MAKEFUN_OUTPUT_DIR` is unset.
