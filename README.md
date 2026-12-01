[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/DonnySultan/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/DonnySultan/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X — boost-x-daily-20261129-2300

Entry for make.fun's daily X boost bounty (edition `boost-x-daily-20261129-2300`).

The entry is a set of four quote posts on X, all from **@sooncoin18670**, each
quoting a different post from @makefunai's pool for this edition and each carrying
this edition's play code in its own words. Their addresses are listed in
`POSTS.json` at this repository's root:

```json
{"posts": ["https://x.com/sooncoin18670/status/...", "..."]}
```

`main.ts` (Node 22, standard library only) is the hand-in program: it reads
`POSTS.json`, checks the list matches what the bounty asks for (1–4 addresses, all
my own posts, no duplicates), and writes it byte for byte to the output directory
as `POSTS.json`. Scoring is done by make.fun reading the posts on X themselves
(likes + 2 × reposts + 2 × quotes); this program computes nothing about them.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
