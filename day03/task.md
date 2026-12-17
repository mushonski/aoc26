# [Day 3](https://adventofcode.com/2026/day/3) - Count squares

## Part 1

Each line is one row of a map. A `#` is a tree and a `.` is empty ground.
Return the number of different sets of four trees that form the corners
of a square with horizontal and vertical sides.

### What counts as a square?

- Its top and bottom edges must span the same two columns. The distance
  between those columns must equal the distance between the two rows.
- Measure distance in **steps between cells**. Two adjacent cells are one
  step apart, so a solid two-by-two block of trees counts as one square.
- Only the four corners matter. Other trees on the perimeter or inside
  do not invalidate a square.
- Count each square once. Squares may overlap, share corners or contain
  smaller squares. Do not count tilted squares or non-square rectangles.

### Worked example

```text
###.
###.
....
....
```

**Result:** `2`. The first two rows form one square in columns 1 and 2,
and another in columns 2 and 3. They share two trees. The outer four trees
form a rectangle two steps wide but only one step tall, so it does not count.

### [AoC sample input](https://adventofcode.com/2026/day/3)

```text
#.#.#
.....
#.#.#
.....
#.#.#
```

**Sample answer:** `5`. Four squares have side length 2 and one has side length 4.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/3#part2)
