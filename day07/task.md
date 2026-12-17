# [Day 7](https://adventofcode.com/2026/day/7) - Locate SHOVEL

## Part 1

Each line defines a point on a two-dimensional map. Names are unique and
consist of uppercase letters. Find the point named `SHOVEL` and return
its coordinates as **`x,y`**, with a comma and no spaces or parentheses.

### Three ways to define a point

| Form | Meaning |
| --- | --- |
| `A is at x,y` | A has these coordinates. No other point is needed. |
| `B is dx,dy from A` | Add `dx` to A's x-coordinate and `dy` to A's y-coordinate. The two offsets have independent signs. |
| `C is between A and B` | C is the exact midpoint. Average the two x-coordinates, then the two y-coordinates. |

The lines are definitions, not instructions that move a single object.
A point may refer to another point defined much later. Some definitions
are unrelated to `SHOVEL` and may refer to names that never appear.
You do not need coordinates for every point to give the answer.

### [AoC sample input](https://adventofcode.com/2026/day/7)

```text
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
```

**Sample answer:** `10185,13797`. This is the midpoint of `F` (`9960,13817`)
and `C` (`10410,13777`). The missing point `H` does not affect `SHOVEL`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/7#part2)
