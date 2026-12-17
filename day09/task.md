# [Day 9](https://adventofcode.com/2026/day/9) - Calculate circuit board print time

## Part 1

Your input is a rectangular circuit board drawn as a grid. Every tile is
either an obstruction or a trace (a piece of wire). Some traces are damaged,
and you cannot see their shape.

Work out the shape of as many damaged traces as you can. Then return the
total time, in microseconds, needed to print all traces whose shape you
know.

### Tiles

| Tile | Meaning | Connects to |
| --- | --- | --- |
| `#` | Obstruction. No trace can pass through it. | nothing |
| `.` | Damaged trace. A trace belongs here, but its shape is unknown. **It is not an empty tile.** | unknown |
| `\|` | Vertical trace | up, down |
| `-` | Horizontal trace | left, right |
| `F` | Corner | down, right |
| `7` | Corner | down, left |
| `L` | Corner | up, right |
| `J` | Corner | up, left |

### Connection rules

- Every trace connects in **exactly two directions**. There are no T-shaped
  junctions, no dead ends, and no diagonal connections.
- A trace cannot connect off the edge of the board or into an obstruction.
- Connections must match on both sides. If a tile connects to the right,
  the tile on its right must connect to the left, and the other way around.

### Deducing shapes

Fill in a damaged trace only when **exactly one** shape is possible. Each
new shape can force the shape of a neighbor, so keep going until nothing
else is certain. If more than one shape is still possible, leave the tile
as `.`.

### Print time

| Trace | `\|` | `-` | `F` | `7` | `L` | `J` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Base time (microseconds) | 2 | 3 | 5 | 7 | 11 | 13 |

Each trace's print time is `base time * position factor`, where:

```text
position factor = 1 + row + 1000 * column
```

Rows and columns start at 0 in the top-left corner. Add up the print
times of all **known** traces: the ones given in the input and the ones you
deduced. Obstructions and unresolved `.` tiles cost nothing.

Example: on a board 26 tiles tall and 3 tiles wide, the bottom-right tile
is at row 25, column 2. Its factor is `1 + 25 + 2000 = 2026`. A `J` there
takes `13 * 2026 = 26338` microseconds.

### Sample input

```text
...#..
......
F...F.
L..7..
......
...#..
```

### Walkthrough

The top-left tile has nothing above it or to its left, so it must be `F`:

```text
F..#..
......
F...F.
L..7..
......
...#..
```

The tile left of the top obstruction cannot connect up (edge) or right
(obstruction), so it must be `7`:

```text
F.7#..
......
F...F.
L..7..
......
...#..
```

The tile between them now has known traces connecting to it from both
sides, so it must be `-`:

```text
F-7#..
......
F...F.
L..7..
......
...#..
```

Continue until no more shapes are certain. The final board is:

```text
F-7#F7
L.....
F..JF.
L..7..
F.....
L-J#LJ
```

**Sample answer:** `290521` microseconds.

### More examples

This small board has no damaged traces. It takes `50104` microseconds:

```text
F-7
|#|
L-J
```

This board has many damaged traces:

```text
..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........
```

After deducing as much as possible, it becomes this board, which takes
`1853455` microseconds:

```text
F7F-.....7
|||F..|L..
..||FJL-..
...LJF-..J
L..7#L..-7
F..JF-.F7|
|F7#L..|||
|||F...JLJ
||||..---7
LJLJL----J
```

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/9#part2)
