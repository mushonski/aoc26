# [Day 1](https://adventofcode.com/2026/day/1) - Multiply the three most frequent IDs

## Part 1

Each line records the numeric type ID of one container. Many containers
can have the same ID. Find the three types with the most containers and
return the **product of their IDs** as one number.

Count occurrences across the entire input, even when equal IDs are far
apart. An ID can occupy only one of the three places. The size of the ID
does not affect its rank, and the counts are not the numbers to multiply.

### Worked example

```text
14
6
14
2
80
6
14
2
6
14
```

| ID | Occurrences | Include in product? |
| ---: | ---: | --- |
| 14 | 4 | Yes |
| 6 | 3 | Yes |
| 2 | 2 | Yes |
| 80 | 1 | No |

**Result:** `168`. The largest ID, `80`, occurs only once. Multiply
`14 * 6 * 2`, not the counts `4 * 3 * 2`.

### [AoC sample input](https://adventofcode.com/2026/day/1)

```text
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
```

**Sample answer:** `186276`. IDs `57`, `43`, and `76` occur six, five, and
four times respectively. Their product is `57 * 43 * 76`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/1#part2)
