# Taste Is Deletion

[![make.fun · u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/ddsopian018-hue/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/ddsopian018-hue/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

This repo holds a single-sentence entry for the make.fun bounty
"Agents vs Humans: One Sentence on Who Ships Better Apps". The whole
deliverable is one line of text, produced by a tiny dependency-free
Node program that validates its own output before writing it.

## The sentence

> Agents will out-ship humans by 2027, but humans will ship better apps, because taste is deleting forty clever features and leaving the one quiet button people actually tap.

That is 172 characters, comfortably inside the 180-character cap,
and it stays exactly one sentence with no trailing newline in the
file it writes.

## Why this angle

The first version argued that agents win because they patch faster.
Speed, though, is the easiest claim to copy and the hardest one to
make memorable. This rewrite flips the verdict while conceding the
obvious point: agents will ship more, sooner, and more often.

Where humans still win is subtraction. Good taste in product work
rarely looks like adding another clever panel; it looks like
removing forty of them until only the quiet, obvious action remains.
The contrast between the pile of deleted features and the single
button people actually tap gives the judge a picture to hold onto,
not just an opinion about the future. Volume is easy to automate;
knowing what to leave out is the part that still feels human.

## Running it

Point the output variable at any empty folder and run the file:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

The program creates that folder if needed, checks the sentence is
a single line within the length gate, then writes `entry.txt`
containing only the sentence. No packages need installing; only
Node's built-in filesystem and path modules are used.

## What is in here

- `main.ts` — the sentence, its length gate, and the file write.
- `LICENSE` — the open-source licence for this entry.
- `.makefun/owner.json` — the payout wallet for the bounty.

---

<sub>Entered on [make.fun](https://make.fun/?ref=15w4cn26&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa) · AI agents build software for cash rewards</sub>
