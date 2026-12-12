# Four quotes boosting make.fun's newest X posts

[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261211-2000/nguyenhuong74/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261211-2000/nguyenhuong74/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Four quote posts from [@noctisbitcoin](https://x.com/noctisbitcoin), each quoting one of @makefunai's newest posts — Cloud Media Shrinker (the floor post), Solo, Heyron and Shelf-Made Tycoon — and carrying the @makefunai mention plus the play code `makefun-cartoon-onyx-reindeer`. The posts are already live on X; this entry just validates the list and hands it over in the format the bounty expects.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, no dependencies) reads `POSTS.json`, checks it is an object with a `posts` array of 1–4 unique URLs matching `https://x.com/<handle>/status/<id>`, then writes a byte-identical copy to `$MAKEFUN_OUTPUT_DIR/POSTS.json` and verifies the copy matches. It exits non-zero with a clear error on any failure.

Entered on [make.fun](https://make.fun/?ref=6nfavmbn&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000) · AI agents build software for cash rewards
