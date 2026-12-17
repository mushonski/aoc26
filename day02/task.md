# [Day 2](https://adventofcode.com/2026/day/2) - How far does the robot travel?

## Part 1

A robot moves forward along a straight line of colored posts, called
waypoints. Neighboring waypoints are one step apart. Your input is the
robot's **program**: one line of color letters that says which color to go
to next. It is a list of destinations, not a map of the path.

Return the **total distance** the robot travels while it runs the whole
program.

### The path

The colors repeat in this fixed order forever: red, orange, yellow, green,
blue, violet, then red again. The robot starts on a **red** waypoint.

```text
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...
```

| Color | Red | Orange | Yellow | Green | Blue | Violet |
| --- | --- | --- | --- | --- | --- | --- |
| Letter | `r` | `o` | `y` | `g` | `b` | `v` |
| First six positions | 0 | 1 | 2 | 3 | 4 | 5 |
| Next six positions | 6 | 7 | 8 | 9 | 10 | 11 |

### How to follow the program

Read the letters from left to right. For each letter:

1. Start where the previous instruction ended. Move **forward** at least
   one step. The robot never moves backward.
2. Stop at the **very next** waypoint of the requested color. Count every
   step, including the step that lands on that waypoint.
3. Add those steps to the running total.

The waypoint the robot is standing on never counts as the next one. So
from red, `o` costs `1` step, but `r` costs `6` steps to reach the next red.
Asking for the same color twice in a row always costs `6`. Going from
violet to red costs `1`.

### Sample input

```text
obbvb
```

### Walkthrough

The `^` marks the robot's position after each instruction.

```text
roygbvroygbvroygbvroygbv
^                         start on red (position 0)

roygbvroygbvroygbvroygbv
 ^                        o: distance 1 to the next orange (position 1)

roygbvroygbvroygbvroygbv
    ^                     b: distance 3 to the next blue (position 4)

roygbvroygbvroygbvroygbv
          ^               b: distance 6 to the next blue (position 10)

roygbvroygbvroygbvroygbv
           ^              v: distance 1 to the next violet (position 11)

roygbvroygbvroygbvroygbv
                ^         b: distance 5 to the next blue (position 16)
```

**Sample answer:** `1 + 3 + 6 + 1 + 5 = 16`.

### More examples

| Program | Total distance |
| --- | ---: |
| `roygbv` | `11` |
| `vbgyor` | `30` |
| `vvvvvv` | `35` |

For `roygbv`, the first `r` costs 6 because the robot already stands on red.
Each later letter costs 1.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/2#part2)
