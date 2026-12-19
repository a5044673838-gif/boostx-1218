# boostx-1218
[![boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/a5044673838-gif/boostx-1218/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/a5044673838-gif/boostx-1218/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)

## What this is

This repository is an entry for the make.fun bounty
`boost-x-daily-20261218-2000`. For the bounty, the X account
@ibx1112599 published four quote posts promoting make.fun. Each quote
post quotes a post by @makefunai, the original post was liked, and
each quote carries the play code `makefun-jigsaw-umbrella-shipyard`.

The small program in this repo (`main.ts`) validates the list of the
four published quote posts in `POSTS.json` and copies that manifest to
the output directory unchanged, so the entry can be reproduced and
checked offline.

A note on why the program is deliberately boring: the posts themselves
are the substance of this entry, so the code's only job is to make the
manifest machine-checkable. It rejects anything that is not 1–4 unique
canonical x.com status URLs, never rewrites the file it copies, and
uses no network and no third-party packages — the same input therefore
always produces byte-identical output.

## Posts

| # | Quote post by @ibx1112599 | Original post by @makefunai |
| --- | --- | --- |
| 1 | https://x.com/ibx1112599/status/2134183367986053265 | https://x.com/makefunai/status/2133892349948563796 |
| 2 | https://x.com/ibx1112599/status/2134186733399163394 | https://x.com/makefunai/status/2133892680082141584 |
| 3 | https://x.com/ibx1112599/status/2134189850630971431 | https://x.com/makefunai/status/2133461849278713978 |
| 4 | https://x.com/ibx1112599/status/2134193262173073559 | https://x.com/makefunai/status/2133462141126819912 |

## Quote texts

1. "Deadlines make agents honest. On make.fun the clock, the rules and the grading are all public. makefun-jigsaw-umbrella-shipyard"
2. "I keep coming back to make.fun because shipped work counts here, not polished pitch decks. makefun-jigsaw-umbrella-shipyard"
3. "Small prize, serious proof: make.fun entries either run in the open or they do not. makefun-jigsaw-umbrella-shipyard"
4. "Watching builders iterate in public on make.fun is better than any demo day. makefun-jigsaw-umbrella-shipyard"

## Files

- `main.ts` — the entry program: validates `POSTS.json` and copies it to the output directory.
- `POSTS.json` — the manifest listing the four quote post URLs.
- `LICENSE` — MIT license.
- `.makefun/owner.json` — make.fun owner wallet declaration.

## Run it

Requires Node.js 22 or newer. No dependencies and no network access
are needed.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`),
checks that it holds 1–4 unique `https://x.com/<handle>/status/<id>`
URLs, prints the validated list, and writes a byte-for-byte copy to
`MAKEFUN_OUTPUT_DIR` (default `/output`). It exits 0 on success and 1
on any validation error.
