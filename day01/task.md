# [Day 1](https://adventofcode.com/2026/day/1) - Multiply the three most frequent IDs

## Part 1

Your input is a list of container IDs, one number per line. Each container
holds one type of item, and the number is the ID of that type. Many
containers can have the same ID.

Find the **three IDs that appear most often** in the list. Multiply those
three IDs together and return the product.

### Rules

- Count how many times each ID appears in the whole input. Equal IDs do not
  need to be next to each other.
- Rank IDs by their count, from most to least common. Take the top three.
- Multiply the **IDs**, not the counts.
- Each ID can take only one of the three places.
- The value of an ID does not affect its rank. Only its count matters.

### Sample input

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

### Walkthrough

Count each ID:

| ID | Count |
| ---: | ---: |
| `57` | 6 |
| `43` | 5 |
| `76` | 4 |
| `78` | 3 |
| `45` | 2 |
| `55` | 1 |

The three most common IDs are `57`, `43`, and `76`.

**Sample answer:** `57 * 43 * 76 = 186276`.

## Part 2

[Locked until Part 1 is solved.](https://adventofcode.com/2026/day/1#part2)
