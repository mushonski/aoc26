# [Day 11](https://adventofcode.com/2026/day/11) - Run an accumulator

## Part 1

Start with `acc = 2026`. In order, each line sets `acc` to either `acc + X`
or `X - acc`, where `X` is a signed integer.

Check any `if acc < Y` or `if acc > Y` **before** the update. Equality fails
both tests. Skip failed instructions and return the final `acc`.

### [Sample input](https://adventofcode.com/2026/day/11)

**Sample answer:** `3545`. The first line is skipped because `2026` is not less than `460`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/11#part2)
