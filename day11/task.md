# [Day 11](https://adventofcode.com/2026/day/11) - Run an accumulator

## Part 1

Set `acc` to `2026` and process the lines in order. Each instruction either
adds a signed integer `X` to `acc` or replaces `acc` with `X - acc`.

If a line ends with `if acc < Y` or `if acc > Y`, test the current value
before changing it. Skip the operation if the strict comparison is false.
Return the final value of `acc`.

**Sample answer:** `3545`

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/11#part2)
