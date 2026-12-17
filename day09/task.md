# [Day 9](https://adventofcode.com/2026/day/9) - Calculate circuit board print time

## Part 1

The input is a rectangular circuit board. Every cell is either an obstruction
(`#`) or a piece of conducting track called a trace. A dot (`.`) means a trace
belongs there but its shape is unknown. **It is not an empty cell.**

Determine as many missing shapes as you can without guessing. Return the total
time, in microseconds, to print the traces whose shapes you know.

### Connections

Every trace has exactly two ends. Each end must meet an end on the adjacent
tile. For example, if a tile connects to the right, the tile to its right
must connect back to the left. Neither end may point off the board or into
an obstruction. There are no diagonal connections or three-way junctions.

| Trace | Directions | Base time |
| --- | --- | ---: |
| `\|` | up, down | 2 |
| `-` | left, right | 3 |
| `F` | down, right | 5 |
| `7` | down, left | 7 |
| `L` | up, right | 11 |
| `J` | up, left | 13 |

Learning one shape can force a neighboring shape. Keep applying the rules
until no more shapes are certain. If more than one shape is still possible
for a tile, leave it unresolved.

### Print time

Number rows downward and columns to the right, both starting at zero.
Each known trace costs `base time * (1 + row + 1000 * column)`. Include
both the traces given in the input and the ones you deduced. Obstructions
and unresolved traces cost nothing.

### Worked example

```text
F.
..
```

The top-right cell can only connect left and down, so it must be `7`.
The bottom-left cell must be `L` and the bottom-right must be `J`.

| Cell (row, column) | Trace | Print time |
| --- | --- | ---: |
| (0, 0) | `F` | `5 * 1 = 5` |
| (0, 1) | `7` | `7 * 1001 = 7007` |
| (1, 0) | `L` | `11 * 2 = 22` |
| (1, 1) | `J` | `13 * 1002 = 13026` |

**Result:** `20060` microseconds, including the original `F`.

### [AoC sample input](https://adventofcode.com/2026/day/9)

```text
...#..
......
F...F.
L..7..
......
...#..
```

**Sample answer:** `290521` microseconds. For example, the top-left cell must
be `F` because it can only connect right and down.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/9#part2)
