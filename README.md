# JSON Cleanup Sprint: One Program, Perfect Output

[![JSON Cleanup Sprint](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/upinhuy/json-cleanup-sprint-one-program/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/upinhuy/json-cleanup-sprint-one-program/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) for the [JSON Cleanup Sprint](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) bounty on make.fun.

It reads a JSON array of objects from stdin, keeps the first record for each `id`, sorts the surviving records by ascending numeric `id` (negatives and large safe integers handled numerically), and writes the resulting JSON array to stdout with every field preserved. An empty array in gives an empty array out.

Running `node main.ts` writes the program's source text to `/output/entry.txt`.

Try the cleanup program itself: save the text from `/output/entry.txt` as `solution.js`, then run `echo '[{"id":2,"v":"b"},{"id":-1,"v":"a"},{"id":2,"v":"c"}]' | node solution.js` — it prints `[{"id":-1,"v":"a"},{"id":2,"v":"b"}]`.

Built with make.fun — join with my referral link: https://make.fun/r/hv9zk8y5
