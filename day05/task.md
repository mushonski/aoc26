# [Day 5](https://adventofcode.com/2026/day/5) - Sum reachable numbers

## Part 1

The input lists the buttons available on a number display, separated by
spaces. It is **not** a sequence you must execute. Start at `0` and choose
any sequence of zero, one, two, or three presses. A button can be used
more than once.

Return the **sum of all distinct numbers** you can finish on. Count a number
only once, even if several sequences or different numbers of presses reach it.

### Button reference

Each press acts on the current display. `A` and `B` stand for numbers
written on the button.

| Button | Effect | Example |
| --- | --- | --- |
| `[A]` | Append the digits of A. Replace a lone zero rather than keeping it. | `[4]` takes `0` to `4`, then `4` to `44`. |
| `[*A]` | Multiply by A. | `14` with `[*3]` becomes `42`. |
| `[/A]` | Divide by A and round down. | `29` with `[/6]` becomes `4`. |
| `[A->B]` | Replace every occurrence of A with B. | `202` with `[2->7]` becomes `707`. |
| `[oct]` | Write the value in base 8, then read those digits as decimal. | `20` becomes `24`. Another press gives `30`. |
| `[bksp]` | Remove the last digit. A one-digit value becomes `0`. | `81` becomes `8`, then `0`, then stays `0`. |

### Worked example

```text
[2] [*3]
```

| Presses | Values reached for the first time |
| ---: | --- |
| 0 | `0` |
| 1 | `2` |
| 2 | `6`, `22` |
| 3 | `18`, `62`, `66`, `222` |

**Result:** `398`. For example, pressing `[2]`, `[*3]`, `[2]` displays
`2`, then `6`, then `62`. Pressing `[*3]` first leaves the initial `0`
unchanged and does not add another copy of it to the sum.

### [AoC sample input](https://adventofcode.com/2026/day/5)

```text
[9] [*9] [/2] [1->9] [oct] [bksp]
```

**Sample answer:** `4268`, the sum of 22 distinct values.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/5#part2)
