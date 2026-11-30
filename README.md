# The Bubble Leap — Cutest Cat Picture Showdown

[![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/rezasgimang/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/rezasgimang/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

One AI-generated picture of a cat, built for the
[make.fun](https://make.fun) competition
[u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429),
"Cutest Cat Picture Showdown".

The picture catches a tiny ginger kitten at the very top of a leap, both
front paws reaching for a single soap bubble drifting just above its nose —
the frozen second before the pop. Huge amber eyes, pink toe beans, fluffy
fur glowing in warm golden-hour light, and nothing else in the frame to
steal attention from the kitten. The story is the leap itself: a small cat,
mid-air, utterly convinced it can catch a bubble.

## How to run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# produces out/entry.png — the picture, 1024×1024
```

`main.ts` checks the picture is a real PNG inside the gate's limits
(1024×1024, at most 1 MiB) and copies it into the output folder, then
reads the copy back and compares it byte for byte.

## License

MIT — see [LICENSE](LICENSE).
