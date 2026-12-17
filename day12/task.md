# [Day 12](https://adventofcode.com/2026/day/12) - Cross an expanded map

## Part 1

Your input is a schematic that describes room types. You use them to build
a huge map of walls and open floor. Return the **fewest steps** needed to
cross the finished map from its leftmost column to its rightmost column.

### Reading a room

Each `Room "X":` header names a room type with one character. Names are
case-sensitive, so `T` and `t` are different rooms. Two square grids follow
each header, separated by a blank line:

1. The **layout** (recursive mode). Each character is the name of a room to
   place at that position.
2. The **floor plan** (mundane mode). Each character is a wall (`#`) or open
   space (`.`). Each of its four outer walls has exactly one opening, which
   works as a door to the neighboring room.

### Building the map

The whole workshop is one copy of room **`T`** used in layout mode.

1. **Start** with the layout of `T`. This is round zero. No expansion has
   happened yet.
2. **Expand eight times.** In each round, replace every character in the
   current grid with the full layout of that room. Neighbor names in a row
   become blocks side by side, and the next row of blocks goes below. All
   replacements in a round use the grid from the start of that round.
3. **Finish** by replacing every room name with that room's floor plan,
   once. Only now do you have walls and open spaces.

Room names are not walkable tiles. Only the final floor plan map is.

### Crossing the map

- Start on **any open tile in the leftmost column**.
- End on **any open tile in the rightmost column**. It does not need to be
  in the same row as the start.
- Each step moves up, down, left, or right to an open tile. No diagonal
  moves.
- The starting tile costs zero steps.

### Map sizes in the example

All grids in the example are 5x5.

| Expansion rounds | Room-name grid | Final map |
| ---: | --- | --- |
| 0 | 5x5 | 25x25 |
| 1 | 25x25 | 125x125 |
| 8 | 1953125x1953125 | 9765625x9765625 |

### Sample input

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

### Walkthrough: zero expansion rounds

This is only a smaller check. It is **not** the Part 1 answer.

Replacing each name in the layout of `T` with its floor plan gives this
25x25 map:

```text
##.####.####.####.####.##
###.##..####..###..####.#
..#....#....#....#....#..
#.#####..##..###..###.###
##.####.####.####.####.##
##.####.####.####.####.##
#..#####.##..#####.###..#
..#....#....#....#....#..
##..##.#####..##.####..##
##.####.####.####.####.##
##.####.####.####.####.##
##..###..###..##..####..#
..#....#....#....#....#..
#...##...##..####..##...#
##.####.####.####.####.##
##.####.####.####.####.##
##..###..###..##..#####.#
..#....#....#....#....#..
#..###..###..####..##.###
##.####.####.####.####.##
##.####.####.####.####.##
###.####.###..####.###..#
..#....#....#....#....#..
#.####.####..###.####..##
##.####.####.####.####.##
```

The fewest steps across it is `40`. One shortest path, with `S` as the
start and `O` for each step:

```text
##.####.####.####.####.##
###.##..####..###..####.#
..#....#....#....#....#..
#.#####..##..###..###.###
##.####.####.####.####.##
##.####.####.####.####.##
#..#####.##..#####.###..#
..#....#....#....#....#..
##..##.#####..##.####..##
##.####.####.####.####.##
##.####.####.####.####.##
##..###..###..##..####..#
SO#OOOO#OOOO#....#OOOO#OO
#OOO##OOO##OO####OO##OOO#
##.####.####O####O####.##
##.####.####O####O####.##
##..###..###OO##OO#####.#
..#....#....#OOOO#....#..
#..###..###..####..##.###
##.####.####.####.####.##
##.####.####.####.####.##
###.####.###..####.###..#
..#....#....#....#....#..
#.####.####..###.####..##
##.####.####.####.####.##
```

### Walkthrough: one expansion round

After one round, the layout of `T` becomes this 25x25 grid of room names.
Using floor plans on it would give a 125x125 map.

```text
9222992299t9tt9t9tt992229
ttt9t222t29t2tt9t2ttttt9t
t2ttt222t2t9t9tt9t9tt2ttt
t9t299t222tt22ttt22tt9t29
9tt9t292299tt299tt299tt9t
92299922299229992229t9tt9
222t2ttt9t222t2ttt9t9t2tt
222t2t2ttt222t2t2tttt9t9t
9t222t9t299t222t9t29tt22t
292299tt9t292299tt9t9tt29
92tt992tt9t9tt99229992tt9
2929t2929t9t2tt222t22929t
TTt2TTTt2Tt9t9t222t2TTt2T
ttt29ttt29tt22t9t222ttt29
99t9t99t9t9tt292922999t9t
t9tt9t9tt9t9tt99229992229
9t2tt9t2tt9t2tt222t2ttt9t
t9t9tt9t9tt9t9t222t2t2ttt
tt22ttt22ttt22t9t222t9t29
9tt299tt299tt29292299tt9t
9222992229t9tt992229t9tt9
ttt9tttt9t9t2ttttt9t9t2tt
t2tttt2tttt9t9tt2tttt9t9t
t9t29t9t29tt22tt9t29tt22t
9tt9t9tt9t9tt299tt9t9tt29
```

### Part 1 rules applied to the example

Start with the layout of `T`, expand **eight** times, then use floor plans.
The final map is 9,765,625 tiles wide and tall (`5^10`). It is far too big
to build in memory.

**Sample answer:** `19472200` steps.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/12#part2)
