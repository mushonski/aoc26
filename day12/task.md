# [Day 12](https://adventofcode.com/2026/day/12) - Cross an expanded map

## Part 1

Each case-sensitive room name has two square grids: a layout of room names
and a floor plan of walls (`#`) and open cells (`.`).

1. Start with the **layout** of room `T`.
2. Perform **eight** expansions. Each time, replace every name simultaneously
   with that room's entire layout, keeping the tiles in their relative positions.
3. Replace every remaining name with its **floor plan** once.

Return the fewest moves from any open cell in the leftmost column to any
open cell in the rightmost column. Each move goes one open cell up, down,
left, or right. The starting cell costs no moves.

**Sample answer:** `19472200` (after all eight expansions)

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/12#part2)
