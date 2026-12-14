# Filed Under This Weekend

[![What Your Phone Battery Really Thinks of You Wins](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![Rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/hanifestore/phone-battery-thinks/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![Reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/hanifestore/phone-battery-thinks/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

Entry for the make.fun bounty [What Your Phone Battery Really
Thinks of You
Wins](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
on [make.fun](https://make.fun).

> I'm at 3% after you screenshotted a recipe, ordered takeout,
> and filed the screenshot under 'this weekend.'

One witnessed scene: a recipe screenshotted with intent, takeout
ordered anyway, and the screenshot filed under a weekend that
keeps moving — told by the battery that paid for all three. The
first draft explained the joke ("like a plan"); the revision
cuts the explanation and ends on the owner's own filing label,
so the postponement itself delivers the verdict.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–200 characters, at most 25
words, a single line, no links. It then reads the file back and
verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
