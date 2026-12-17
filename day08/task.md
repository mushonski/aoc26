# [Day 8](https://adventofcode.com/2026/day/8) - Extract a password

## Part 1

Your input has three lines:

- `Seed`: a short string of letters.
- `Password start`: the position of the first password letter. Position 1
  is the first letter of the seed.
- `Password length`: how many letters the password has. It is **not** the
  position of the last letter.

Grow the seed into a much longer string, then return the letters from
`start` to `start + length - 1`.

### How the string grows

The string grows in **steps**, starting with step 1. Each step uses the
string from the previous step (step 1 uses the seed).

At step `N`, take the `N` letters that start at the `N`th letter of the
string. Reverse them and append them to the end.

- Step 1 copies 1 letter starting at letter 1.
- Step 2 copies 2 letters starting at letter 2.
- Step 3 copies 3 letters starting at letter 3, and so on.

Use the string as it is **before** the step. Do not remove or move the
original letters. Later steps can copy letters that earlier steps added.

Stop once the string is long enough to contain the whole password. If the
seed is already long enough, do not grow it.

### Sample input

```text
Seed: abcde
Password start: 60
Password length: 8
```

### Walkthrough

In each diagram, `^` marks the copied letters and `v` marks where they land
(reversed) at the end.

```text
Step 1:
abcde
^    v
abcdea

Step 2:
abcdea
 ^^   vv
abcdeacb

Step 3:
abcdeacb
  ^^^   vvv
abcdeacbedc

Step 4:
abcdeacbedc
   ^^^^    vvvv
abcdeacbedccaed
```

All steps for this example:

| Step | Copied | Appended | Length after |
| ---: | --- | --- | ---: |
| 1 | `a` | `a` | 6 |
| 2 | `bc` | `cb` | 8 |
| 3 | `cde` | `edc` | 11 |
| 4 | `deac` | `caed` | 15 |
| 5 | `eacbe` | `ebcae` | 20 |
| 6 | `acbedc` | `cdebca` | 26 |
| 7 | `cbedcca` | `accdebc` | 33 |
| 8 | `bedccaed` | `deaccdeb` | 41 |
| 9 | `edccaedeb` | `bedeaccde` | 50 |
| 10 | `dccaedebca` | `acbedeaccd` | 60 |
| 11 | `ccaedebcaec` | `ceacbedeacc` | 71 |

The password needs letters 60 to 67. After step 10 the string has only 60
letters, so step 11 is needed. The final string is:

```text
abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc
                                                           ^^^^^^^^
```

**Sample answer:** `dceacbed`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/8#part2)
