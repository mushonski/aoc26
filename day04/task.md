# [Day 4](https://adventofcode.com/2026/day/4) - Repeating barcodes

## Part 1

Each line describes one damaged barcode. The letters `r`, `o`, `y`, `g`,
`b`, and `v` stand for red, orange, yellow, green, blue, and violet.
A `?` marks one unreadable position, not a missing section of the line.

The printer charges for the **number of colors in its program**, not for
the length of the printed barcode. Find the cheapest program for each line
and return the sum of their lengths.

### How printing works

1. Choose a nonempty sequence of colors. A program cannot contain `?`.
2. Print the sequence repeatedly, starting at its first color. Stop as
   soon as the output reaches the input line's length, even mid-repeat.
3. Every known color must match at its exact position. Any printed color
   is acceptable at a `?`. Different `?` positions need not match each other.

The printer forgets its program after each line. Even an entirely unreadable
barcode needs at least one instruction.

### Worked example

```text
b?bgb
yo?yo
????
```

| Barcode | A shortest program | Printed result | Cost |
| --- | --- | --- | ---: |
| `b?bgb` | `bg` | `bgbgb` | 2 |
| `yo?yo` | `yob` | `yobyo` | 3 |
| `????` | `g` | `gggg` | 1 |

**Result:** `6`. In the second line, a two-color program would put the
same color at positions 2 and 4, but those must be `o` and `y`. Three
instructions work even though the barcode length is not divisible by three.

### [AoC sample input](https://adventofcode.com/2026/day/4)

```text
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
```

**Sample answer:** `16` (`3 + 2 + 5 + 4 + 1 + 1`). For example, `vr` produces `vrv`, which matches `?rv`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/4#part2)
