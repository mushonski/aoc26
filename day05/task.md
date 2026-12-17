# [Day 5](https://adventofcode.com/2026/day/5) - Sum reachable numbers

## Part 1

Start at `0`. Sum the distinct values reachable in **zero to three presses**
of the listed buttons. You can reuse buttons.

- `[A]`: append A's digits, replacing an initial zero.
- `[*A]`: multiply by A.
- `[/A]`: divide by A and round down.
- `[A->B]`: replace every occurrence of A with B.
- `[oct]`: read the octal digits as a decimal number, so `9` becomes `11`.
- `[bksp]`: drop the last digit, leaving `0` if there are no digits left.

### [Sample input](https://adventofcode.com/2026/day/5)

**Sample answer:** `4268`, the sum of 22 distinct values.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/5#part2)
