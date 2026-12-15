---
title: "Implied volatility for covered calls and cash-secured puts: what it means for your income"
description: "What implied volatility is, how it sets the premium you're paid, what 20%, 50% or 80% actually means, and why a big premium is often a warning. Worked numbers and the research."
date: 2026-12-15
tool: /tools/covered-call-calculator
mentions:
  - name: Implied volatility
    url: https://en.wikipedia.org/wiki/Implied_volatility
  - name: Volatility (finance)
    url: https://en.wikipedia.org/wiki/Volatility_(finance)
  - name: VIX
    url: https://en.wikipedia.org/wiki/VIX
  - name: Black–Scholes model
    url: https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model
  - name: Cboe Global Markets
    url: https://en.wikipedia.org/wiki/Cboe_Global_Markets
  - name: CBOE S&P 500 BuyWrite Index
    url: https://en.wikipedia.org/wiki/CBOE_S%26P_500_BuyWrite_Index
  - name: Covered call
    url: https://en.wikipedia.org/wiki/Covered_call
  - name: Earnings
    url: https://en.wikipedia.org/wiki/Earnings
---

Implied volatility is the size of price move the market is building into an option's price. When it is high, a covered call or cash-secured put pays you more, because the market expects bigger swings in the share. The extra premium is payment for that extra risk.

**Key takeaways**

- For a given strike and expiry, implied volatility is the biggest driver of the premium you receive. On our example share, moving from 25% to 50% implied volatility more than triples the premium on the same call.
- 30% implied volatility means the market expects the share to stay within about 8.6% of today's price over the next month, around two times in three.
- On the S&P 500, options have usually priced in more movement than actually happened. That gap is why selling index options has, on average, paid over long periods, with sharp losses in crashes. The evidence for single shares is weaker.
- A very high reading usually means something real is going on, such as results or a takeover bid. Check the reason before you take the premium.

## What is implied volatility, in plain terms?

Implied volatility is the market's estimate of how much a share will move, worked backwards from what people are paying for its options. It is quoted as an annual percentage. A share with 30% implied volatility is expected to move about 30% up or down over a year, in the statistical sense of one standard deviation.

It is "implied" because nobody publishes it directly. You take an option's market price, put it into a pricing model such as Black–Scholes along with the share price, strike, time to expiry and interest rate, and solve for the one input that is missing: volatility.

Historical volatility is different. It measures how much the share actually moved in the past. Implied volatility looks forward, and it changes every minute the option trades.

## How does implied volatility change the premium you're paid?

Here is the same option chain used across this site: a share at $50, options expiring in 30 days, a 4% interest rate, priced with Black–Scholes. Only the implied volatility changes.

| Implied volatility | $52.50 call premium | Call delta | $47.50 put premium | Put delta |
|---|---|---|---|---|
| 25% | $0.58 | 0.27 | $0.45 | -0.21 |
| 37% | $1.20 | 0.35 | $1.00 | -0.29 |
| 50% | $1.91 | 0.40 | $1.65 | -0.33 |
| 80% | $3.60 | 0.47 | $3.24 | -0.36 |

At 37%, selling one $52.50 call against 100 shares brings in $120, and the most the covered call can make, if you bought the shares at $50, is $370 before costs (the $250 gain to the strike plus the premium). At 50% the premium rises to $191 and the maximum to $441.

The delta column is the catch. Delta rises with implied volatility, which means the same strike is more likely to end up in the money. At 25% the call has roughly a one-in-four chance of being exercised. At 80% it is closer to two in five. You are paid more because your shares are more likely to be called away, or your put more likely to be assigned, often after a sharp fall.

You can test this yourself in the [covered call calculator](/tools/covered-call-calculator) or the [cash-secured put calculator](/tools/cash-secured-put-calculator) by entering the premiums from the table.

## What does 20% or 30% implied volatility actually mean?

It tells you the size of move the market expects. To turn the annual figure into a move over the life of your option, multiply it by the square root of the time left, as a fraction of a year.

For a 30-day option that is the square root of 30 divided by 365, about 0.287. So:

| Implied volatility | Expected one-month move | Range on a $50 share |
|---|---|---|
| 20% | about 5.7% | $47.13 to $52.87 |
| 30% | about 8.6% | $45.70 to $54.30 |
| 50% | about 14.3% | $42.83 to $57.17 |
| 80% | about 22.9% | $38.53 to $61.47 |

The model assumes the share finishes inside that range about 68% of the time, roughly two times in three. Real share prices jump more often than the model assumes, so treat the range as a guide to what the market is pricing rather than a forecast.

A quick check: if you plan to sell a call at a strike that sits inside the expected range, the market is telling you there is a fair chance it gets exercised.

## Is high implied volatility good for selling covered calls?

On average, sellers of index options have been paid for taking on volatility risk. On a single share, high implied volatility is a reason to look harder before you sell.

The evidence for the average comes mostly from the US index market. Research by Oleg Bondarenko of the University of Illinois at Chicago, published by Cboe in 2019, found that from 1990 to 2018 the VIX (Cboe's measure of implied volatility on S&P 500 options) averaged 19.3%, while the volatility the S&P 500 actually delivered averaged 15.1%. Options were priced for more movement than happened. That gap of about 4 percentage points is called the volatility risk premium. It is what option sellers have collected on average, though not every year, and with large losses when markets fall hard.

It shows up in covered call results. A 2012 review by the consultants Hewitt EnnisKnupp, commissioned by Cboe, found that the Cboe S&P 500 BuyWrite Index (BXM), which tracks a hypothetical strategy of owning the S&P 500 and selling a one-month at-the-money call every month, returned 9.17% a year from June 1986 to January 2012. The S&P 500 returned the same 9.17%, but the BXM's annual volatility was 11.37% against the index's 15.87%. The same study notes the strategy tends to lag the index in sharply rising markets.

Roni Israelov and Lars Nielsen of AQR made the underlying point in their 2014 Financial Analysts Journal paper, Covered Call Strategies: One Fact and Eight Myths: selling a call is a way of selling volatility, and most of a covered call's risk still comes from owning the shares. The option part pays off when implied volatility turns out to have been too high. It goes wrong when the share moves more than the market expected.

That is the problem with chasing the biggest premiums. A share's implied volatility is usually high for a reason, such as results due next week, a bid rumour or a profit warning, and a premium that looks generous can still be too small for what happens next.

## What did I learn about volatility from 2008?

In my years in investment management, we invested for clients over the long term and did not trade options for them. We did not look at implied volatility on individual shares. We did keep an eye on the VIX, but not to trade. It was something to talk to clients about, because when it spiked the phones rang. We didn't mind buying in volatile markets, because we weren't trading short term.

A few colleagues did trade options during the 2008 crisis. They made money on some trades and lost the whole premium on others. Looking back, none of us properly understood how much the market had already priced in. When fear is extreme, options are expensive. A buyer needs a very large move just to break even, and a seller is being paid a lot because a very large move is a real possibility. It would have been better if we had understood volatility more.

It is something I look at now: what implied volatility an option's premium reflects, and why it is at that level.

## Is 80% implied volatility high?

For most large, established companies, yes. An 80% reading means the market expects a move of around 23% in a month, which is rare outside a crisis or a big event. For a small biotech or a highly speculative share, though, 80% can be normal.

That is why traders compare a share's implied volatility with its own history rather than with a fixed number. Two common measures:

- **IV rank** compares today's implied volatility with the highest and lowest readings of the past year. An IV rank of 80 means today's level sits 80% of the way between the year's low and high.
- **IV percentile** shows the percentage of days in the past year when implied volatility was lower than it is today.

Both tell you whether options on a share are expensive compared with normal, not whether selling them is a good idea. A share can have a high IV rank because something genuinely changed in the business.

## What is IV crush, and should I sell before earnings?

IV crush is the sharp fall in implied volatility once an expected event, usually an earnings announcement, has passed. Before results, implied volatility rises because the market is pricing in a jump. Once the news is out, the uncertainty is gone and the option loses much of its value if the share moves less than the market expected.

That can help a seller who wrote the call before the announcement. It can also hurt badly if the share jumps through the strike on good news or falls hard on bad news. Selling through earnings is a bet that the move will be smaller than the market expects. For how this affects your strike choice, see [should I sell covered calls before earnings?](/options/how-to-choose-a-strike-price) in the strike price guide.

## Implied volatility or historical volatility: which should I look at?

Both, side by side. Historical volatility tells you how much the share has actually been moving. Implied volatility tells you how much the market thinks it will move.

- **Implied well above historical:** options are pricing in more than the share's recent behaviour. Find out why. There may be an event coming, or the premium may simply be rich.
- **Implied close to or below historical:** you are being paid less than the share's own recent swings would suggest. The premium may be thin for the risk you are taking.

Neither number tells you where the share is going, only whether the price of that insurance looks high or low.

## How should an income investor use implied volatility?

Use it as a check on the premium rather than the reason for the trade. These are sensible checks before selling a covered call or a [cash-secured put](/options/how-a-cash-secured-put-works):

1. **Start with the share.** Only sell calls on shares you are happy to sell at the strike, and puts on shares you would be happy to own. Implied volatility does not change that.
2. **Read the implied volatility on the option you plan to sell,** shown in most brokers' option chains, and turn it into an expected move using the table above.
3. **Ask why it is at that level.** Check for results, dividends, news and market-wide stress (the VIX is a quick read on the US market).
4. **Compare it with the share's history** using IV rank or a chart of past implied volatility, if your platform offers it.
5. **Set the strike from the expected move.** If you want a low chance of assignment, keep the strike outside the expected range. Even then, about one time in six the share will finish beyond it. See [how to choose a strike price](/options/how-to-choose-a-strike-price) for the trade-offs.
6. **Be honest about what you would do if it goes wrong:** if the call is exercised, or the share falls well below your put strike. Planning to [roll a losing position](/psychology/rolling-losing-positions) for ever doesn't count. A fall in the shares can cost far more than the premium you collected.

If you run [the wheel strategy](/options/the-wheel-strategy), the same checks apply at both stages, and [assignment](/options/option-assignment-and-early-exercise) is more likely whenever implied volatility is high.

## Quick answers

**What is implied volatility in simple terms?**
The size of move the market expects in a share, worked out from what people are paying for its options and expressed as an annual percentage.

**Is higher implied volatility better for selling options?**
It pays more premium, but only because the market expects bigger moves. On average sellers have been paid for that risk, but on any single share a high reading often means a real event is coming.

**What does 20% implied volatility mean?**
That the market expects the share to move about 20% over a year, or about 5.7% over the next month, around two times in three.

**Is 80% implied volatility high?**
For a large, established company, yes: it implies a move of around 23% in a month. For a speculative small company it can be normal, so compare with the share's own history.

**What is IV rank?**
Where today's implied volatility sits between its lowest and highest level of the past year, on a scale of 0 to 100.

**What is IV crush?**
The drop in implied volatility, and in option prices, after an expected event such as an earnings announcement has passed.

**What is the VIX?**
Cboe's index of the implied volatility of S&P 500 options over the next 30 days, often called the fear gauge. It measures the US market as a whole, not individual shares.

**Does implied volatility predict which way a share will move?**
No. It measures the expected size of the move, up or down, not the direction.
