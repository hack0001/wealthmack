---
title: "Option assignment and early exercise explained, with every number shown"
description: "What happens when your covered call or cash-secured put is assigned, when early exercise really happens, the ex-dividend trap, and what you'll see at your broker."
date: 2026-12-08
tool: /tools/covered-call-calculator
mentions:
  - name: Exercise (options)
    url: https://en.wikipedia.org/wiki/Exercise_(options)
  - name: Options Clearing Corporation
    url: https://en.wikipedia.org/wiki/Options_Clearing_Corporation
  - name: Option style
    url: https://en.wikipedia.org/wiki/Option_style
  - name: Ex-dividend date
    url: https://en.wikipedia.org/wiki/Ex-dividend_date
  - name: Covered call
    url: https://en.wikipedia.org/wiki/Covered_call
  - name: Put–call parity
    url: https://en.wikipedia.org/wiki/Put%E2%80%93call_parity
  - name: Option time value
    url: https://en.wikipedia.org/wiki/Option_time_value
  - name: Pin risk
    url: https://en.wikipedia.org/wiki/Pin_risk
---

Assignment is what happens when the person who bought your option uses it. If you sold a [covered call](/options/how-a-covered-call-works), your shares are sold at the strike price. If you sold a [cash-secured put](/options/how-a-cash-secured-put-works), you buy 100 shares per contract at the strike. You keep the premium either way. For income investors, assignment is not a failure; it is one of the two outcomes you agreed to when you sold the option.

Most assignments happen at expiration. Early assignment is less common than people fear, and it follows predictable rules. This guide uses the same figures as the rest of the site: a share bought at $50, a $52.50 call sold for $1.20, and a $47.50 put sold for $1.00, with implied volatility of 37%.

## What is option assignment?

Assignment is the seller's side of an exercise. When an option holder exercises, the Options Clearing Corporation (OCC), which guarantees every listed US option, assigns that exercise to a brokerage firm with a matching short position. The broker then picks one of its customers who sold that option, usually at random or first in, first out, and that customer must deliver.

| You sold | If assigned, you must | You keep |
|---|---|---|
| A covered call | Sell 100 shares per contract at the strike | The premium |
| A cash-secured put | Buy 100 shares per contract at the strike | The premium |

You don't choose whether to be assigned. That decision belongs to the option holder.

## What happens if my covered call is in the money at expiration?

Your shares are sold at the strike price, usually automatically, and you keep the premium. Under the OCC's exercise-by-exception process, expiring equity options that finish at least $0.01 in the money are exercised unless the holder instructs otherwise, so an in-the-money call will almost always be exercised.

Using our example, if the share finishes at $56, your 100 shares are sold at $52.50:

| | Per share | For 100 shares |
|---|---|---|
| Bought the shares at | $50.00 | $5,000 |
| Sold at the strike | $52.50 | $5,250 |
| Premium kept | $1.20 | $120 |
| Profit | $3.70 | $370 |

That $370 is the maximum the trade could ever make, and it is exactly what the [covered call calculator](/tools/covered-call-calculator) shows as "most you can make". The only cost is the gain above $52.50 that you gave up, here $350.

## What happens if my cash-secured put is in the money at expiration?

You buy 100 shares per contract at the strike, using the cash you set aside, and you keep the premium. If the share finishes at $45 against a $47.50 put, you pay $4,750 for shares worth $4,500. Allowing for the $100 premium, your real cost is $46.50 a share and you are down $150 on paper. You now own the shares and can hold them, sell them, or sell a covered call against them, which is the next step in [the wheel strategy](/options/the-wheel-strategy).

## When will I find out I've been assigned?

Usually the next morning. Holders have until 5:30 pm Eastern time on expiration day to decide whether to exercise, which is well after the stock market closes, so assignment notices arrive overnight. Your broker will show the option gone and the shares added or removed from your account by the next trading day, with the trade settling one business day later.

What you typically see at a broker:

- The option position disappears from your account.
- A notice or message reading "assigned" or "assignment", with the strike and number of contracts.
- For a call: your shares are gone and the strike value appears as cash.
- For a put: shares appear and the strike value is taken from your cash.

## Can my option be assigned before expiration?

Yes. Options on individual US shares and ETFs are American-style, which means the holder can exercise on any business day before expiration. Index options such as those on the S&P 500 index are usually European-style and can only be exercised at expiration. Early exercise is rare in practice, because a holder who exercises early throws away any time value left in the option. Selling the option almost always pays them more.

## When does early assignment usually happen?

Early assignment usually happens in two situations: a call that is in the money just before the share goes ex-dividend, and an option so deep in the money that it has almost no time value left. Both come down to the same test: the holder gains more by exercising than by keeping or selling the option.

**The ex-dividend test for calls.** If your covered call is in the money and the dividend exceeds the remaining time value of the option, the call owner is likely to exercise early, the day before the ex-dividend date, to collect the dividend. A quick way to estimate the remaining time value is the price of the put at the same strike, using put–call parity.

Say the share pays a $0.40 dividend in 10 days' time:

| Share price | $52.50 call price | Time value | Same-strike put | Dividend | Likely assigned early? |
|---|---|---|---|---|---|
| $53.00 | $1.59 | $1.09 | $1.03 | $0.40 | No |
| $55.00 | $2.97 | $0.47 | $0.41 | $0.40 | Borderline |
| $56.00 | $3.80 | $0.30 | $0.24 | $0.40 | Yes |
| $58.00 | $5.63 | $0.13 | $0.07 | $0.40 | Very likely |

The further in the money the call, the less time value it has left, and the stronger the case for the holder to exercise and take the dividend instead.

**Deep in-the-money puts.** A put that is far in the money can trade at or even below its intrinsic value, because the holder would rather have the cash now. With the share at $40, our $47.50 put is worth about $7.43 with 20 days left, slightly less than its $7.50 intrinsic value. A holder who exercises early receives $4,750 in cash immediately and can earn interest on it, so early assignment becomes more likely, especially when interest rates are high.

## Is early assignment bad for me?

Usually less than it feels. If your covered call is assigned early, you still make the same maximum profit you agreed to: $370 in our example. What you lose is any dividend you would have received after the assignment, and the chance that the share falls back below the strike before expiration. If your put is assigned early, you buy the shares at the same effective price, $46.50 here, just sooner.

For dividend investors, the real risk is losing the dividend you held the shares for. As [covered calls on dividend shares](/options/covered-calls-on-dividend-shares) explains, check the ex-dividend date before choosing a strike and expiration.

## How do I avoid early assignment?

You can't rule it out, but you can make it unlikely:

- **Check the ex-dividend date** before you sell a call, and prefer expirations that end before it, or strikes far enough out of the money that the call is unlikely to be deep in the money by then.
- **Watch the same-strike put.** If it is worth less than the upcoming dividend and your call is in the money, expect assignment the day before ex-dividend.
- **Close or roll before ex-dividend** if you want to keep the shares and the dividend. Judge any roll as a new trade, as [why traders roll losing positions](/psychology/rolling-losing-positions) explains, not as a way to avoid a decision.
- **Only sell options you'd be content to have assigned.** That is the real protection, and it starts with [choosing the right strike](/options/how-to-choose-a-strike-price).

## What is pin risk?

Pin risk is uncertainty at expiration when the share closes very close to the strike price. You may not know whether you will be assigned, because holders can still decide after the close and the share can move in after-hours trading. If your $52.50 call expires with the share at $52.49, you would normally keep your shares, but news after 4 pm could make exercise worthwhile and you could find the shares gone the next morning. If the uncertainty matters to you, close the position before the market shuts on expiration day.

## Do I need to do anything when I'm assigned?

For covered calls and cash-secured puts, usually not. The shares or the cash are already in your account, which is the point of selling them covered and cash-secured. Selling options without the shares or cash behind them is different: assignment can leave you with a short share position or a margin call, which is why this site only covers the covered and cash-secured versions.

After assignment, decide your next step calmly:

- **Call assigned:** you now hold cash. Sell a cash-secured put if you want to buy back in at a lower price, or move on.
- **Put assigned:** you now hold shares. Hold them, or sell a covered call above your cost.

Run the next trade through the [cash-secured put calculator](/tools/cash-secured-put-calculator) or the [covered call calculator](/tools/covered-call-calculator) before you place it.

## Quick answers

### Do I keep the premium if I'm assigned?

Yes. The premium is yours from the moment you sell the option, whatever happens next.

### Can I stop my option being assigned?

No. Only the holder decides to exercise. You can only close the position by buying the option back before it is exercised.

### Does assignment cost extra fees?

Some brokers charge an assignment or exercise fee, often a flat amount per trade. Check your broker's fee schedule.

### Are taxes different after assignment?

Assignment can create a taxable sale of your shares, or set the cost basis of shares you buy. Rules differ between the US and the UK, so check with a tax adviser.

### How likely is early assignment on a covered call?

Unlikely unless the call is in the money and either an ex-dividend date is close or the option has almost no time value left.

Before trading listed US options, read the Options Clearing Corporation's Characteristics and Risks of Standardized Options, linked from our [disclosures page](/disclosures).
