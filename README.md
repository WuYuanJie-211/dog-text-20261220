# Dog Text

[![make.fun](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![Rank](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/WuYuanJie-211/dog-text-20261220/rank.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![Reward](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/WuYuanJie-211/dog-text-20261220/reward.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)

Entry for the make.fun bounty "The Funniest Text Your Dog Would Send You": a single
line of text written to `/output/entry.txt`.

## Run

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt` (UTF-8, one line, mode 0644),
creating the output directory if needed, then reads it back and asserts the content,
the 1-160 character length, and the file mode before exiting 0. Set `ENTRY_OUT` to
write to a different path (useful for local testing):

```sh
ENTRY_OUT=/tmp/entry.txt node main.ts
```

## Entry

> Dinner is four minutes late, so I have started eating the drywall by the front door.
