# [Day 2](https://adventofcode.com/2026/day/2) - How far does the robot travel?

## Part 1

A robot travels along a straight path marked with colored posts, called
waypoints. Neighboring posts are one step apart. Your input is **a list of
destinations, not a map of the path**. Return the total number of steps the
robot travels while following the entire list.

### The path

The six colors always occur in the same order. After violet comes another
red, and the pattern repeats forever. The robot starts on red at position 0.

| Color | Red | Orange | Yellow | Green | Blue | Violet |
| --- | --- | --- | --- | --- | --- | --- |
| Letter | `r` | `o` | `y` | `g` | `b` | `v` |
| First six positions | 0 | 1 | 2 | 3 | 4 | 5 |
| Next six positions | 6 | 7 | 8 | 9 | 10 | 11 |

### How to follow the program

Read the single line of letters from left to right. For each letter:

1. Start where the previous instruction ended. Move **forward** at least one step.
2. Stop at the first post of the requested color. Count every step, including
   the one that lands on that post.
3. Add those steps to the running total. Do not return to the start.

The current post never counts as a destination. Asking for the same color
twice means traveling six more steps the second time. Going from violet to
red costs just one step, even though red comes first in the color list.

### Worked example

```text
brro
```

| Instruction | Start | Posts visited, in order | End | Steps | Total |
| --- | --- | --- | --- | ---: | ---: |
| `b` | Red, 0 | `o y g b` | Blue, 4 | 4 | 4 |
| `r` | Blue, 4 | `v r` | Red, 6 | 2 | 6 |
| `r` | Red, 6 | `o y g b v r` | Red, 12 | 6 | 12 |
| `o` | Red, 12 | `o` | Orange, 13 | 1 | 13 |

**Result:** `13`. Four instructions cost `4 + 2 + 6 + 1` steps.

### [AoC sample input](https://adventofcode.com/2026/day/2)

```text
obbvb
```

**Sample answer:** `16`. The robot stops at positions `1, 4, 10, 11, 16`.
The second blue is six steps past the first. From violet at 11, the robot
cannot go back to blue at 10, so it travels five steps to blue at 16.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/2#part2)
