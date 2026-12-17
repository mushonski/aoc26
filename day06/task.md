# [Day 6](https://adventofcode.com/2026/day/6) - Find the center light

## Part 1

The lights form a complete square grid, but you are given a list of wires
instead of a picture. Return the **ID of the light in the middle row and
middle column**. The ID is a label, not a coordinate or a position in the file.

### Reading the connections

- Each line has one ID before the dash and a comma-separated list after it.
  `A-B,C` describes two wires: A to B and A to C. It does not describe a
  chain from A through B to C.
- A wire works both ways. A light's neighbors may be listed on other lines,
  including lines where that light appears only after the dash.
- Each light connects to every neighbor immediately above, below, left, or
  right, but never diagonally. Corners have two wires, other edge lights
  have three, and interior lights have four.

The center is a position in the grid. On a larger grid, several lights can
have four neighbors, but only one is equally far from all four edges.

### Worked example

```text
8-3,1
3-5,7
5-4
1-7,6
7-4,2
4-9
6-2
2-9
```

One arrangement that satisfies every wire is:

```text
8---3---5
|   |   |
1---7---4
|   |   |
6---2---9
```

**Result:** `7`. The line starting with `7` lists only `4` and `2`.
The lines starting with `3` and `1` supply its other two neighbors.
Turning the grid around does not change the center.

### [AoC sample input](https://adventofcode.com/2026/day/6)

```text
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
```

**Sample answer:** `6`. Its neighbors are `1`, `5`, `8`, and `9`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/6#part2)
