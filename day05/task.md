# [Day 5](https://adventofcode.com/2026/day/5) - Sum reachable numbers

## Part 1

A display shows a number, and it starts at `0`. Your input is one line that
lists the **buttons** you can press, separated by spaces. It is not a
sequence you must run.

Find **every number you can reach with at most three button presses**
(zero, one, two, or three presses), starting from `0`. Return the **sum of
these numbers**. Count each distinct number only once, even if several
press sequences reach it.

You can press the same button more than once.

### Button reference

`A` and `B` stand for numbers written on the button.

| Button | Effect | Example |
| --- | --- | --- |
| `[A]` | Append the digits of `A` to the display. If the display is `0`, replace it with `A`. | From `0`, `[3]` gives `3`. Pressing it again gives `33`. |
| `[*A]` | Multiply the display by `A`. | `0` stays `0` with `[*11]`. `123` becomes `1353`. |
| `[/A]` | Divide the display by `A` and round down. | `118` with `[/7]` becomes `16`. Again gives `2`. |
| `[A->B]` | Replace every `A` in the displayed digits with `B`. | `101` with `[1->8]` becomes `808`. `0` with `[0->8]` becomes `8`. |
| `[oct]` | Write the value in base 8, then read those digits as a decimal number. | `123` becomes `173`. Again gives `255`. |
| `[bksp]` | Remove the last digit. A one-digit value becomes `0`. | `26` becomes `2`, then `0`, then stays `0`. |

### Sample input

```text
[9] [*9] [/2] [1->9] [oct] [bksp]
```

### Walkthrough

These are all the numbers reachable in at most three presses, with one way
to reach each:

| Number | Example presses |
| ---: | --- |
| 0 | no presses |
| 1 | `[9][oct][bksp]` |
| 2 | `[9][/2][/2]` |
| 4 | `[9][/2]` |
| 5 | `[9][oct][/2]` |
| 8 | `[9][*9][bksp]` |
| 9 | `[9]` |
| 11 | `[9][oct]` |
| 13 | `[9][oct][oct]` |
| 36 | `[9][/2][*9]` |
| 40 | `[9][*9][/2]` |
| 49 | `[9][9][/2]` |
| 81 | `[9][*9]` |
| 89 | `[9][*9][1->9]` |
| 99 | `[9][9]` |
| 119 | `[9][oct][9]` |
| 121 | `[9][*9][oct]` |
| 143 | `[9][9][oct]` |
| 729 | `[9][*9][*9]` |
| 819 | `[9][*9][9]` |
| 891 | `[9][9][*9]` |
| 999 | `[9][9][9]` |

**Sample answer:** `4268`, the sum of these 22 distinct numbers.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/5#part2)
