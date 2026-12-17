# [Day 10](https://adventofcode.com/2026/day/10) - Move robots to shelters

## Part 1

The input contains independent maps separated by blank lines. On each map,
get every robot onto a different shelter using as few individual moves as
possible. Return the **product** of the minimum move counts for all maps.

### Reading a map

| Symbol | Meaning |
| --- | --- |
| `@` | A robot's starting cell. It becomes a normal path when the robot leaves. |
| `.` | A path a robot can cross. |
| `S` | A shelter. Any robot can use it. |
| `#` | A crystal that blocks movement. |

One instruction moves **one robot one cell** up, down, left, or right.
It must stay on the map and cannot enter a crystal or a cell occupied by
another robot. You can switch robots between instructions.

All robots must occupy shelters **at the same time**. Visiting a shelter
and moving away does not count. Minimize the sum of the robots' moves on
each map, not the distance traveled by the slowest robot.

### Worked example

```text
#######
#@.S..#
#...@S#
#######

#####
#@#S#
#...#
#####
```

- On the first map the upper robot moves right twice and the lower robot
  moves right once. That takes `2 + 1 = 3` instructions.
- On the second map the crystal blocks the direct route. The robot must
  go down, right, right, then up. That takes `4` instructions.

**Result:** `12`. Add moves within a map, then multiply across maps: `3 * 4`.

### [AoC sample input](https://adventofcode.com/2026/day/10)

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

**Sample answer:** `48384`. The first map takes `8 + 8 + 12 = 28` moves.
The other two take `36` and `48`, giving `28 * 36 * 48`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/10#part2)
