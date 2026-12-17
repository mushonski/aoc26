# [Day 4](https://adventofcode.com/2026/day/4) - Repeating barcodes

## Part 1

Each line of your input is one damaged barcode. A barcode is an ordered
list of colors:

| Letter | `r` | `o` | `y` | `g` | `b` | `v` |
| --- | --- | --- | --- | --- | --- | --- |
| Color | red | orange | yellow | green | blue | violet |

A `?` marks one position whose color cannot be read. It is not a missing
section of the line.

Every barcode must be reprinted. The printer charges **per instruction**,
not per printed color. For each barcode, find the **shortest instruction
sequence** that prints a valid replacement. Return the **sum of these
lengths** over all barcodes.

### How printing works

1. You give the printer a non-empty sequence of colors. Each color is one
   instruction. Instructions cannot contain `?`.
2. The printer repeats the sequence from its start until the output has the
   same length as the barcode. It cuts the output at that length, even in
   the middle of a repeat.
3. Every known color in the barcode must match the printed color at the
   same position. A `?` accepts any color. Different `?` positions do not
   need to match each other.

The printer forgets its instructions after each barcode, so you cannot
reuse them. Even a fully unreadable barcode needs at least one instruction.

### Sample input

```text
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
```

### Walkthrough

| Barcode | Fewest instructions | Example instructions | Printed result |
| --- | ---: | --- | --- |
| `rgbrgbrgbr` | 3 | `rgb` | `rgbrgbrgbr` |
| `?rv` | 2 | `vr` | `vrv` |
| `o??v???y` | 5 | `ovyvo` | `ovyvoovy` |
| `??bg?v??` | 4 | `bvbg` | `bvbgbvbg` |
| `??b?????` | 1 | `b` | `bbbbbbbb` |
| `???` | 1 | `r` (any color) | `rrr` |

Notes on some lines:

- `rgbrgbrgbr`: you could send all 10 colors, but `rgb` repeated and cut
  at length 10 gives the same barcode for only 3 instructions.
- `?rv`: `orv` also matches the two known colors, but costs 3. `vr` costs
  only 2 and prints `vrv`.

**Sample answer:** `3 + 2 + 5 + 4 + 1 + 1 = 16`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/4#part2)
