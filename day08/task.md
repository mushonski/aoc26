# [Day 8](https://adventofcode.com/2026/day/8) - Extract a password

## Part 1

Grow a string from a short seed, then return a specific stretch of the
longer string. The three input lines give:

- `Seed`: the original string.
- `Password start`: the position of the first letter to return. Position 1
  means the first letter of the seed.
- `Password length`: the number of consecutive letters to return, **not**
  the position of the last letter.

### How the string grows

Steps start at 1. At step `n`, take `n` letters starting at position `n`
of the string **as it stands before the step**. Reverse those letters and
append the reversed copy to the end. Do not remove or rearrange the original
letters. Later steps can copy letters that earlier steps added.

Stop when the string includes position `start + length - 1`. If the seed
already contains the whole range, no expansion is needed.

### Worked example

```text
Seed: pale
Password start: 7
Password length: 5
```

| Step | Positions copied | Letters | Append | String after the step |
| ---: | --- | --- | --- | --- |
| 1 | 1 | `p` | `p` | `palep` |
| 2 | 2 through 3 | `al` | `la` | `palepla` |
| 3 | 3 through 5 | `lep` | `pel` | `paleplapel` |
| 4 | 4 through 7 | `epla` | `alpe` | `paleplapelalpe` |

**Result:** `apela`. The third step gives ten letters, but the range ends
at position 11. After step four, read positions 7 through 11 inclusive.

### [AoC sample input](https://adventofcode.com/2026/day/8)

```text
Seed: abcde
Password start: 60
Password length: 8
```

**Sample answer:** `dceacbed`, the letters at positions 60 through 67.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/8#part2)
