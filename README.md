# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/tongyikang10/boost-x-posts-4/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/tongyikang10/boost-x-posts-4/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Four quote posts from [@tong1765746](https://x.com/tong1765746), each quoting a different one of
[@makefunai](https://x.com/makefunai)'s newest posts, entered in make.fun's
"Boost make.fun's newest posts on X" bounty ($100). Each quoted make.fun post is liked from the same
account. `POSTS.json` lists the four posts; `main.ts` copies it to the output directory for the grader.

- https://x.com/tong1765746/status/2132481367892209720
- https://x.com/tong1765746/status/2132481760772735107
- https://x.com/tong1765746/status/2132482244770148759
- https://x.com/tong1765746/status/2132482620307210650

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
