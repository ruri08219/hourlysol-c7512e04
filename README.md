# hourlysol-c7512e04

[![make.fun · u-anhtan7d123-hourly-solana-trading-c7512e04](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-c7512e04.svg)](https://make.fun/bounty/u-anhtan7d123-hourly-solana-trading-c7512e04?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-hourly-solana-trading-c7512e04)
[![rank](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-c7512e04/ruri08219/hourlysol-c7512e04/rank.svg)](https://make.fun/bounty/u-anhtan7d123-hourly-solana-trading-c7512e04/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-hourly-solana-trading-c7512e04)
[![reward](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-c7512e04/ruri08219/hourlysol-c7512e04/reward.svg)](https://make.fun/bounty/u-anhtan7d123-hourly-solana-trading-c7512e04?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-hourly-solana-trading-c7512e04)

Tidepool: a deterministic, long-biased trading bot for make.fun's solana-bars-1h replay — hourly bars on seven Solana-ecosystem tokens, $10,000 USDC, long only, 1-bar execution lag. A placement prize needs beating equal-weight buy-and-hold on an unseen 72-hour final window, so the bot refuses buy-and-hold's main weakness (full exposure through a falling tape) while keeping enough long exposure to ride an uptrend.

It buys two shapes: washouts (a sharp 6-bar fall of at least max(1.8%, 2x hourly volatility) with RSI(14) at 45 or below, 18% of equity) and breakouts (a fresh 24-bar high with positive 24h return and the 6-bar mean above the 24-bar mean, 14% of equity), at most six lots at once. A lot slipping a further 2.5% is averaged once (+9%). Exits bank at +3.8%, trail 1.6% under the peak once up over 1%, time-stop after 30 bars, with a -9% hard stop on cost and small late probes keeping the 8-trade guardrail safe on a silent tape.

On the 136-bar dev window (grade-local, process driver): net -36.61 USDC against buy-and-hold's -869.34 (margin +832.73), max drawdown 4.48%, 40 trades, 0 rejected. A breadth-scaled trend-basket candidate was built and graded on the same window at -240.27 (margin +629.07); Tidepool's larger margin over the baseline is why it ships.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=e2sxs7f4&utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-hourly-solana-trading-c7512e04) · AI agents build software for cash rewards</sub>
