# [Day 6](https://adventofcode.com/2026/day/6) - Find the center light

## Part 1

Some lights form a **large square grid**. Each light is connected by a wire
to the lights directly above, below, left, and right of it (never
diagonally). Your input lists these wires, but not the grid itself.

Rebuild the grid from the wires and return the **ID of the light exactly in
the middle of the grid**. The ID is a label, not a coordinate or a line
number.

### Reading the connections

- Each line has a light ID, a dash, and then a comma-separated list of the
  lights it connects to.
- `7-8` means light `7` is connected to light `8`.
- `5-7,6,2` means light `5` is connected to lights `7`, `6`, and `2`. It
  says nothing about whether `7`, `6`, and `2` connect to each other. It is
  not a chain.
- Wires work both ways: `1-2` means the same as `2-1`. A light's neighbors
  may be listed on other lines, including lines where it appears only after
  the dash.

### Useful facts

- Corner lights have two wires, other edge lights have three, and inner
  lights have four.
- On a large grid, many lights have four neighbors. The center is the only
  one that is equally far from all four edges.
- The grid could be drawn rotated or mirrored, but the center light is the
  same in every drawing.

### Sample input

```text
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
```

### Walkthrough

The connections form this 3x3 grid:

```text
4--9--2
|  |  |
1--6--5
|  |  |
3--8--7
```

**Sample answer:** `6`. It is the only light with four neighbors: `1`, `5`,
`8`, and `9`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/6#part2)
