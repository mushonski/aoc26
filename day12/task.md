# [Day 12](https://adventofcode.com/2026/day/12) - Cross an expanded map

## Part 1

Each case-sensitive room name has two square grids: a **layout** of room
names and a **floor plan** of walls (`#`) and open cells (`.`).

1. Start with the layout of `T` (round zero).
2. For **eight rounds**, replace every name simultaneously with its full
   layout, preserving the order of rows and columns.
3. Replace each remaining name with its floor plan **once**.

Return the fewest moves between any open cell on the left edge and any open
cell on the right. Each move goes one open cell up, down, left, or right.

### [Sample input](https://adventofcode.com/2026/day/12)

**Sample answer:** `19472200` moves. After all eight expansions and the final
replacement, the sample map is `9765625` cells wide and just as tall.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/12#part2)
