# Your Instant Noodles' One-Line Yelp Review

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/ardanfthllh/instant-noodles-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/ardanfthllh/instant-noodles-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

## The competition

[Your Instant Noodles' One-Line Yelp Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) ($2) — one Yelp-style line, at most 199 characters, in the voice of a single pack of instant noodles rating the person who keeps boiling it at 2 a.m.

## The entry

> 2/5: Third packet this week, eaten from the mug he swore he'd wash, whispering 'tomorrow I'll cook' to a deadline at nine - I am not dinner, I am evidence.

The rating is in the complaint, the night is specific (third packet, unwashed mug, deadline at nine), and it lands on a turn instead of a whine: the noodles are not a meal, they are proof.

## How main.ts works

`main.ts` is a small Node 22 program (standard library only, no network). It holds the finished review as a constant, validates it against the gate — 1 to 199 characters, single line, opens with its star rating — and fails hard if it ever falls outside. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the line to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing:

```sh
OUTPUT_DIR=/tmp/out-noodles node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27).
