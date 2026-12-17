# [Day 10](https://adventofcode.com/2026/day/10) - Move robots to shelters

## Part 1

Your input contains several **regions** (maps), separated by blank lines.
Each region has some robots and some shelters. For each region, find the
**fewest instructions** needed to get every robot onto its own shelter.
Return the **product** of these minimums over all regions.

### Reading a map

| Symbol | Meaning |
| --- | --- |
| `@` | A robot's starting tile. It is a path tile, so it is free once the robot leaves. |
| `.` | A path. Robots can move here. |
| `S` | A shelter. Any robot can use any shelter. |
| `#` | A crystal. Robots can never move onto it. |

### Moving

- One instruction moves **one robot one tile** up, down, left, or right.
- You can choose a different robot for each instruction.
- Robots may only stand on paths or shelters.
- Two robots can never be on the same tile at the same time.
- At the end, **all robots must be on shelters at the same time**, each on
  a different shelter.
- Minimize the **total number of instructions** for the region, not the
  distance of the slowest robot.

### Sample input

```text
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################
```

### Walkthrough

The first region has three robots and three shelters. The fewest
instructions is `28`. One way:

| Robot | Instructions | Count |
| --- | --- | ---: |
| Left | `DDDDRRRR` | 8 |
| Middle | `RRRRDDDD` | 8 |
| Right | `DDDDRRUURRDD` | 12 |

| Region | Robots | Fewest instructions |
| ---: | ---: | ---: |
| 1 | 3 | 28 |
| 2 | 4 | 36 |
| 3 | 3 | 48 |

**Sample answer:** `28 * 36 * 48 = 48384`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/10#part2)
