---
title: "How to choose a strike price for covered calls and cash-secured puts"
description: "Delta, moneyness, expiration and implied volatility explained with a real option chain, plus direct answers to the questions income investors ask most."
date: 2026-11-30
tool: /tools/covered-call-calculator
mentions:
  - name: Strike price
    url: https://en.wikipedia.org/wiki/Strike_price
  - name: Covered call
    url: https://en.wikipedia.org/wiki/Covered_call
  - name: Put option
    url: https://en.wikipedia.org/wiki/Put_option
  - name: Moneyness
    url: https://en.wikipedia.org/wiki/Moneyness
  - name: Greeks (finance)
    url: https://en.wikipedia.org/wiki/Greeks_(finance)
  - name: Implied volatility
    url: https://en.wikipedia.org/wiki/Implied_volatility
  - name: Option time value
    url: https://en.wikipedia.org/wiki/Option_time_value
  - name: Black–Scholes model
    url: https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model
---

The strike price is the single biggest decision in a [covered call](/options/how-a-covered-call-works) or a [cash-secured put](/options/how-a-cash-secured-put-works). It sets how much premium you collect, how likely the option is to be exercised, and how much of the share's move you keep. Choose it by the outcome you want, not by the premium on offer, and use delta, expiration and implied volatility to see what each strike is really offering.

Every figure below comes from one illustrative option chain: a share trading at $50, options expiring in 30 days, and an implied volatility of 37%, priced with the Black–Scholes model. These are the same numbers used in the site's covered call and cash-secured put examples, so you can follow one trade across every article.

## What does the strike price mean for a covered call?

For a covered call, the strike is the price at which you agree to sell your shares. Above the strike, your profit stops growing, because the shares will be called away at that price. Below it, you keep the shares and the premium. A higher strike leaves more room for the share to rise but pays less premium.

Here is the call side of the chain:

| Strike | Moneyness | Delta | Premium | Breakeven | Return if called | Return if unchanged |
|---|---|---|---|---|---|---|
| $47.50 | In the money | 0.71 | $3.65 | $46.35 | 2.5% | 2.5% |
| $50.00 | At the money | 0.53 | $2.19 | $47.81 | 4.6% | 4.6% |
| $52.50 | Out of the money | 0.35 | $1.20 | $48.80 | 7.6% | 2.5% |
| $55.00 | Out of the money | 0.21 | $0.59 | $49.41 | 11.3% | 1.2% |
| $57.50 | Out of the money | 0.11 | $0.27 | $49.73 | 15.6% | 0.5% |

Returns are for 30 days, measured on the share price minus the premium, as in the [covered call calculator](/tools/covered-call-calculator). Read across a row and the trade-off is visible: lower strikes pay more premium and protect you further down, while higher strikes keep more of the upside and pay less.

## What delta should I sell covered calls at?

Many income investors sell covered calls with a delta between about 0.20 and 0.35, which in this chain means the $52.50 or $55 strike. That range pays a worthwhile premium while leaving room for the share to rise before it is called away. There is no correct delta; it depends on whether you care more about income or about keeping the shares.

Delta is one of the option Greeks. For a call it runs from 0 to 1 and measures how much the option's price moves for each $1 move in the share. A 0.35 delta call gains about $0.35 when the share rises $1. Sellers watch it because it doubles as a rough guide to the odds of being exercised.

## Is delta the probability of an option expiring in the money?

Roughly, yes. Delta is a useful shorthand for the market's estimate of the chance an option finishes in the money, but it is not exact. In this chain, the $52.50 call has a delta of 0.35, while the model's own probability of it expiring in the money is about 31%. Treat a 0.30 delta as "about a one-in-three chance", not a precise forecast.

The probability also comes from option prices, which reflect what traders expect, not what will happen. Shares jump on news, earnings and market shocks more often than smooth models assume.

## Should I sell covered calls in the money or out of the money?

Out of the money if your priority is keeping the shares and some of their growth; in the money if your priority is downside protection and you are content to sell. Most income investors sell out of the money, because an in-the-money call is likely to be exercised and much of its premium is simply the share price you are giving up.

Look at the $47.50 call. Its $3.65 premium sounds large, but $2.50 of that is intrinsic value: the amount the option is already in the money. Only $1.15 is extrinsic value, or time value, which is the part you actually earn for taking the risk. The out-of-the-money $52.50 call is all time value. In-the-money calls lower your breakeven further, to $46.35 here, but cap your profit at just 2.5% even if the share soars.

## What strike should I choose for a cash-secured put?

Choose the strike at which you would be genuinely happy to buy the shares, and check that the breakeven, the strike minus the premium, gives you a margin below what you think the business is worth. Then look at the premium. If it is too small to bother with, the market does not expect the share to fall that far.

Here is the put side of the same chain:

| Strike | Delta | Premium | Breakeven | Return on cash | Breakeven below today |
|---|---|---|---|---|---|
| $42.50 | −0.05 | $0.12 | $42.38 | 0.28% | 15.2% |
| $45.00 | −0.14 | $0.40 | $44.60 | 0.89% | 10.8% |
| $47.50 | −0.29 | $1.00 | $46.50 | 2.11% | 7.0% |
| $50.00 | −0.47 | $2.03 | $47.97 | 4.06% | 4.1% |

Put deltas are negative because a put gains as the share falls; sellers usually quote them as positive numbers. Return on cash is the premium divided by the cash you set aside, as in the [cash-secured put calculator](/tools/cash-secured-put-calculator). The pattern mirrors the calls: strikes closer to today's price pay much more, but you are far more likely to end up owning the shares at a price only slightly below today's.

This is Benjamin Graham's margin of safety applied to options. As the [Intelligent Investor summary](/psychology/the-intelligent-investor-summary) explains, your protection comes from the price you pay. A put strike chosen for its premium rather than its price throws that protection away.

## How far out should I sell covered calls?

Many option sellers choose expirations between about 30 and 45 days. Over that window an option loses value steadily as time passes, which is the decay a seller earns, while still paying a worthwhile premium. Shorter expirations pay more per day but need more frequent decisions; longer ones pay less per day and lock you in for longer.

The $52.50 call shows how time value melts away as expiration approaches:

| Days to expiration | Premium | Premium per day |
|---|---|---|
| 60 | $2.10 | 3.5¢ |
| 45 | $1.68 | 3.7¢ |
| 30 | $1.20 | 4.0¢ |
| 14 | $0.57 | 4.1¢ |
| 7 | $0.25 | 3.6¢ |

The rate at which an option loses value from time alone is called theta. It speeds up over the final weeks, which is why 30 days pays more per day than 60. But the per-day gain from going shorter is small, and weekly options mean four times as many decisions. As [covered calls on dividend shares](/options/covered-calls-on-dividend-shares) explains, the biggest risk for most income investors is not the market but doing too much.

## Does implied volatility change which strike I should sell?

Yes. Implied volatility is the size of move the market expects, worked out from option prices. When it rises, every strike pays more premium, but the extra income is payment for a higher chance of a big move. The same strike becomes more likely to be exercised.

| Implied volatility | $52.50 call premium | Delta |
|---|---|---|
| 25% (calm) | $0.58 | 0.27 |
| 37% | $1.20 | 0.35 |
| 55% (stressed) | $2.18 | 0.42 |

Market-wide fear is often tracked through Cboe's VIX index, but each share has its own implied volatility, and it jumps before events like earnings announcements. If you keep a fixed delta, high volatility automatically pushes your strike further from today's price. If you keep a fixed strike, it raises both your income and your risk. For what the numbers mean and how to read them, see [implied volatility for covered calls and cash-secured puts](/options/implied-volatility-for-option-sellers).

## Should I sell covered calls before earnings?

Be careful. Implied volatility usually rises before an earnings announcement, which makes premiums look generous, but the share can gap well past your strike overnight. If you would hate to lose the shares at that strike, either choose a strike further out or choose an expiration that ends before the earnings date.

The same applies to ex-dividend dates. Most US share options are American-style, so the holder can exercise early, and an in-the-money call may be exercised the day before the share goes ex-dividend so the holder can collect the dividend. If income is why you own the shares, check the ex-dividend date before choosing an expiration. [Option assignment and early exercise explained](/options/option-assignment-and-early-exercise) shows the exact test.

## What if the strike is below what I paid for the shares?

Then being called away locks in a loss on the shares, partly offset by the premium. This often happens after a share falls and the only strikes paying a worthwhile premium are below your cost basis. Unless you are content to sell at a loss, keep your covered call strikes at or above your cost, even if the income is small.

This is the hardest moment in [the wheel strategy](/options/the-wheel-strategy), and it is where many traders start [rolling losing positions](/psychology/rolling-losing-positions) instead of making a clear decision.

## Practical checks before you sell

- **Liquidity:** look for a narrow bid–ask spread and healthy open interest. A wide spread quietly costs you part of the premium.
- **Order type:** use a limit order at or near the mid price, never a market order on an option.
- **Event dates:** check earnings and ex-dividend dates against your expiration.
- **Your outcome:** for a call, would you be happy to sell at this strike? For a put, would you be happy to buy at the breakeven?
- **The numbers:** run the trade through the [covered call calculator](/tools/covered-call-calculator) or the [cash-secured put calculator](/tools/cash-secured-put-calculator), and look at where holding the shares outright would have done better.

## Quick answers

### What is the best strike price for a covered call?

There is no single best strike. A common starting point is an out-of-the-money strike with a delta around 0.20 to 0.35, 30 to 45 days out, at a price you would be happy to sell at. Then adjust for how much upside you want to keep.

### Is it better to sell covered calls weekly or monthly?

Monthly calls pay slightly less per day than weeklies but need a quarter of the decisions. For most long-term income investors, fewer decisions is the bigger advantage.

### What happens if my covered call expires in the money?

Your shares are sold at the strike price, usually automatically, and you keep the premium. Your profit is the strike minus what you paid, plus the premium.

### What happens if my cash-secured put expires in the money?

You buy 100 shares per contract at the strike price, using the cash you set aside. Your effective cost is the strike minus the premium.

### Why are premiums higher on some shares than others?

Because their implied volatility is higher: the market expects bigger moves. A high premium is a warning as much as an opportunity.

### Where can I read the official risks of options?

Before trading listed US options, read the Options Clearing Corporation's Characteristics and Risks of Standardized Options, linked from our [disclosures page](/disclosures).
