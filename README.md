# Instant Noodles Leave a Yelp Review

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/ardanfthllh/instant-noodles-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/ardanfthllh/instant-noodles-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

## About this entry

This repo answers the make.fun Mini [Your Instant Noodles' One-Line Yelp Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) ($2). The twist: the reviewer is not the eater but the packet, rating the life choices of the person who keeps reaching for it.

## The line

> 2/5: Third packet this week, eaten from the mug he swore he'd wash, whispering 'tomorrow I'll cook' to a deadline at nine - I am not dinner, I am evidence.

The details do the damage — third packet, unwashed mug, a deadline at nine, and the same promise whispered again. Then the last clause reframes the whole meal: this is not food anymore, it is proof of how the week went.

## What the code does

`main.ts` uses only Node's standard library and makes no network calls. The review is stored as a constant and validated before anything is written: 1 to 199 characters, exactly one line, not blank, and opening with a star rating in the `N/5:` format. A failed check throws rather than producing an invalid entry. On success it ensures the output folder exists (`/output` by default, or `OUTPUT_DIR` when set) and writes the line to `entry.txt` inside it, overwriting in place and never deleting the folder.

## Running it

```sh
node main.ts
```

That produces `/output/entry.txt`. For a local trial:

```sh
OUTPUT_DIR=/tmp/out-instant-noodles-yelp-review node main.ts
cat /tmp/out-instant-noodles-yelp-review/entry.txt
```

---

Entry for [make.fun](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27).
