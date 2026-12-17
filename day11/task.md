# [Day 11](https://adventofcode.com/2026/day/11) - Run an accumulator

## Part 1

Your input is a program for a computer with one register, the
**accumulator** (`acc`). Set `acc` to **2026** (the item number). Run each
line once, from top to bottom. Return the final value of `acc` (the
location ID).

### Instructions

Each line has one assignment. `X` is an integer and can be negative.

| Instruction | Meaning | Example |
| --- | --- | --- |
| `acc = acc + X` | Add `X` to `acc`. | If `acc` is `11`, `acc = acc + -3` gives `8`. |
| `acc = X - acc` | Subtract `acc` **from** `X`. | If `acc` is `8`, `acc = 93 - acc` gives `85`. |

### Conditions

A line can end with one condition:

| Condition | Run the instruction only if |
| --- | --- |
| `if acc < Y` | `acc` is less than `Y` |
| `if acc > Y` | `acc` is greater than `Y` |

Check the condition with the value of `acc` **before** the line runs. If it
is false, leave `acc` unchanged and go to the next line. If `acc` equals
`Y`, both conditions are false.

Example: if `acc` is `90`, `acc = acc + 10 if acc < 100` changes it to `100`.
Running the same line again does nothing, because `100` is not less than
`100`.

### Sample input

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

### Walkthrough

| Line | `acc` before | Runs? | `acc` after |
| --- | ---: | --- | ---: |
| `acc = acc + 48 if acc < 460` | 2026 | no | 2026 |
| `acc = 1538 - acc` | 2026 | yes | -488 |
| `acc = 2109 - acc if acc > 1055` | -488 | no | -488 |
| `acc = acc + 513` | -488 | yes | 25 |
| `acc = acc + -8 if acc > 1554` | 25 | no | 25 |
| `acc = 3937 - acc` | 25 | yes | 3912 |
| `acc = 4773 - acc if acc > 2385` | 3912 | yes | 861 |
| `acc = acc + 1 if acc > 2380` | 861 | no | 861 |
| `acc = 4765 - acc if acc < 2382` | 861 | yes | 3904 |
| `acc = acc + -1 if acc < 2384` | 3904 | no | 3904 |
| `acc = 4769 - acc if acc < 2385` | 3904 | no | 3904 |
| `acc = acc + -359` | 3904 | yes | 3545 |

**Sample answer:** `3545`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/11#part2)
