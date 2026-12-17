# [Day 9](https://adventofcode.com/2026/day/9) - Repair a circuit board

## Part 1

Each `.` is an unknown trace. A trace connects to exactly two neighbors,
and both ends of each connection must agree. A connection cannot leave the
board or enter a `#`. Determine as many trace shapes as the rules force.

| Trace | Directions | Base time |
| --- | --- | ---: |
| `\|` | up, down | 2 |
| `-` | left, right | 3 |
| `F` | down, right | 5 |
| `7` | down, left | 7 |
| `L` | up, right | 11 |
| `J` | up, left | 13 |

For each given or deduced trace, multiply its base time by
`1 + row + 1000 * column` using zero-based coordinates. Sum these times
in microseconds. Skip obstructions and unresolved cells.

**Sample answer:** `290521`

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/9#part2)
