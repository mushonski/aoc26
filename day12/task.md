# [Day 12](https://adventofcode.com/2026/day/12) - Cross an expanded map

## Part 1

The input describes how to build a map from smaller rooms. Your goal is
to cross the **finished map** from its left edge to its right edge in the
fewest steps. The room names themselves are not walkable cells.

### Reading a room

Each `Room "X":` header names a room type with a single, case-sensitive
character. For example, `T` and `t` are different types. Two square grids
follow each header, separated by a blank line:

1. The **layout** contains room names. Each character requests one complete
   copy of the named room at that position.
2. The **floor plan** contains walls (`#`) and open cells (`.`). Each of
   its four sides has one opening for passing between adjacent rooms.

### Which grid to use

Start with the **layout of `T`**. This is round zero, not round one.

Perform **eight rounds**. In each round, replace every character in the
current grid with the corresponding room's full layout. Neighboring names
in a row become blocks side by side; the next row of blocks goes underneath.
All replacements use the grid from the start of that round. A newly inserted
name is not expanded again until the next round.

After round eight, replace every remaining name with its **floor plan**
exactly once. Only now do you have the map of walls and open cells.

### Crossing the map

Start on any open cell in the leftmost column and finish on any open cell
in the rightmost column. Each step moves to an open cell directly above,
below, left, or right. The start costs zero. Return the smallest step count
over all possible entrances and exits. They need not be on the same row.

### Worked example

```text
Room "T":

TTT
TTT
TTT

#.#
...
#.#
```

The initial layout is three cells wide. Each round triples the width,
so round one has 9 room names across and round eight has `3^9 = 19,683`.
The floor plans triple that width once more, to `59,049` cells.

Every floor plan has an open middle row. Those rows line up across adjacent
rooms, so a straight path crosses the map without any vertical moves.

**Result:** `59048`. Crossing 59,049 cells takes 59,048 steps because the
starting cell is free. No path can use fewer rightward steps.

### [AoC sample input](https://adventofcode.com/2026/day/12)

```text
Room "T":

92tt9
2929t
TTt2T
ttt29
99t9t

##.##
##..#
..#..
#...#
##.##


Room "t":

t9tt9
9t2tt
t9t9t
tt22t
9tt29

##.##
##..#
..#..
#..##
##.##


Room "9":

92229
ttt9t
t2ttt
t9t29
9tt9t

##.##
###.#
..#..
#.###
##.##


Room "2":

92299
222t2
222t2
9t222
29229

##.##
#..##
..#..
##..#
##.##
```

**Sample answer:** `19472200` moves. With five-by-five grids, the initial
layout, eight rounds and final floor plans give a width of `5^10 = 9,765,625`.
The smaller illustration on the puzzle page that takes 40 steps uses
**zero** expansion rounds, so it is not the answer to Part 1.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/12#part2)
