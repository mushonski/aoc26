# [Day 3](https://adventofcode.com/2026/day/3) - Count squares

## Part 1

Your input is a map. Each line is one row. A `#` is a tree and a `.` is
empty ground.

Count how many times **four trees sit exactly on the four corners of a
square** whose sides follow the grid (horizontal and vertical sides).
Return that count.

### What counts as a square?

- Its top and bottom edges must span the same two columns. The distance
  between those columns must equal the distance between the two rows.
- Measure distance in **steps between cells**. Two adjacent cells are one
  step apart, so a solid two-by-two block of trees counts as one square.
- Only the four corners matter. Other trees on the edges or inside do not
  stop it from being a square.
- Count each square once. Squares may overlap, share corners, or contain
  smaller squares.
- Do not count tilted squares or rectangles that are not squares.

### Sample input

```text
#.#.#
.....
#.#.#
.....
#.#.#
```

**Sample answer:** `5`. Four small squares have side length 2, and one large
square has side length 4.

### More examples

Each of these maps contains **one** square:

```text
#...#
.....
.....
.....
#...#
```

```text
.#..#
.....
.....
.#..#
.....
```

```text
.....
.....
.##..
.##..
.....
```

```text
#.###
.##.#
##.##
.#.#.
.##.#
```

Each of these maps contains **two** squares:

```text
#..#
.##.
.##.
#..#
```

```text
#...#
.....
..#.#
.....
#.#.#
```

```text
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
```

```text
.##..
.##.#
.....
#.##.
..##.
```

This map contains **30** squares (16 of size 1, 9 of size 2, 4 of size 3,
and 1 of size 4):

```text
#####
#####
#####
#####
#####
```

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/3#part2)
