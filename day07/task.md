# [Day 7](https://adventofcode.com/2026/day/7) - Locate SHOVEL

## Part 1

Your input defines named points on a 2D map, one per line. Each name is a
unique sequence of capital letters. Find the point named `SHOVEL` and
return its coordinates as **`x,y`** (a comma, no spaces or brackets).

### Three ways to define a point

| Form | Meaning | Example |
| --- | --- | --- |
| `X is at x,y` | `X` is at these coordinates. | `X is at 123,456` puts `X` at `123,456`. |
| `Y is dx,dy from X` | Start at `X` and add `dx` to x and `dy` to y. The two offsets have their own signs. | If `X` is at `123,456`, `Y is -2,+8 from X` puts `Y` at `121,464`. |
| `Z is between X and Y` | `Z` is exactly halfway between `X` and `Y`. Average the x values and the y values. | With `X` at `123,456` and `Y` at `121,464`, `Z` is at `122,460`. |

### Notes

- The lines are definitions, not steps. A line can use a point that is
  defined later in the file.
- Many lines are not related to `SHOVEL`. Some may use names that are never
  defined. You only need the points that lead to `SHOVEL`.

### Sample input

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

### Walkthrough

1. `SHOVEL` is between `F` and `C`. `F` is at `9960,13817`, but `C` is unknown.
2. `C` is `-91,+60` from `D`, but `D` is unknown.
3. `D` is between `E` (`10379,13888`) and `B` (unknown).
4. `B` is `+17,-161` from `A` (`10606,13707`), so `B` is at `10623,13546`.
5. Now `D` is halfway between `E` and `B`: `10501,13717`.
6. So `C` is at `10410,13777` (`-91,+60` from `D`).
7. `SHOVEL` is halfway between `F` (`9960,13817`) and `C` (`10410,13777`).

`G` and `H` are not needed. `H` is never defined.

**Sample answer:** `10185,13797`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/7#part2)
