# [Day 9](https://adventofcode.com/2026/day/9) - Calculate circuit board print time

## Part 1

Each `.` hides a trace. A trace must connect to exactly two neighbors that
connect back, never to `#` or off the board. Fill in only the shapes these rules force.

| Trace | Directions | Base time |
| --- | --- | ---: |
| `\|` | up, down | 2 |
| `-` | left, right | 3 |
| `F` | down, right | 5 |
| `7` | down, left | 7 |
| `L` | up, right | 11 |
| `J` | up, left | 13 |

Sum `base time * (1 + row + 1000 * column)` in microseconds for all given
and deduced traces. The top-left cell is row 0, column 0.

### [Sample input](https://adventofcode.com/2026/day/9)

**Sample answer:** `290521` microseconds. For example, the top-left cell must
be `F` because it can only connect right and down.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/9#part2)
