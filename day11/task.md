# [Day 11](https://adventofcode.com/2026/day/11) - Run an accumulator

## Part 1

The input is a program with one variable, `acc`, called the accumulator.
Set it to **2026** before the first line. Process the instructions once,
from top to bottom, and return the value left in `acc` after the last line.

### Instructions

Each line has one assignment, optionally followed by a condition. `X` is
an integer and can be negative.

| Assignment | Meaning |
| --- | --- |
| `acc = acc + X` | Add X to the current value. Adding a negative X reduces it. |
| `acc = X - acc` | Subtract the current value **from X**. For example, if `acc` is 8, `3 - acc` gives `-5`. |

Without a condition, always apply the assignment. With `if acc < Y` or
`if acc > Y`, first compare the **old** value of `acc` with Y. If the
comparison is false, leave `acc` unchanged and continue to the next line.
Equality fails both comparisons.

### Worked example

```text
acc = acc + -26
acc = 2012 - acc if acc > 1999
acc = acc + 5 if acc < 12
acc = 20 - acc
```

| Line | Before | What happens | After |
| ---: | ---: | --- | ---: |
| 1 | 2026 | Add `-26`. | 2000 |
| 2 | 2000 | `2000 > 1999` is true, so calculate `2012 - 2000`. | 12 |
| 3 | 12 | `12 < 12` is false. Skip the addition. | 12 |
| 4 | 12 | Calculate `20 - 12`. | 8 |

**Result:** `8`. Only the final value is returned, not the sum of intermediate values.

### [AoC sample input](https://adventofcode.com/2026/day/11)

```text
acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359
```

**Sample answer:** `3545`. The first line is skipped because `2026` is not less than `460`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/11#part2)
