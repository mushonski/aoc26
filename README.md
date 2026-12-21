# Advent of Code 2026

Solve [all 12 days](https://adventofcode.com/2026) in JavaScript with Node.js 22 or newer. No dependencies or build step.

## Start with a sample

1. Open [the workspace](./aoc-2026.code-workspace) in VS Code and read [Day 2](./day02/task.md).
2. The [Day 2 sample](./day02/sample.txt) is ready to run: `brro` should give [13](./day02/sample_result.txt). No sign-in or download is needed.
3. Run `node run 2 1 -sw` and edit [part1.js](./day02/part1.js). Return your answer and save to rerun. Press **S** in the terminal to switch inputs, **C** to toggle screen clearing, **L** to toggle solution logs, **K** to kill a slow run, or **Ctrl+C** to stop.

Both parts use `export default function main(input, lines)`, so you can copy Part 1 into Part 2 without renaming the function. The runner passes `input` as text and `lines` as a fresh array. It normalizes line endings and removes one final newline, preserving spaces and blank lines. Returning `undefined` prints a magenta `[CRICKETS]` line; `0` counts as an answer.

## Tasks and sample inputs

| Days 1-6 | Days 7-12 |
| --- | --- |
| [01. Multiply the most frequent IDs](./day01/task.md) | [07. Locate SHOVEL](./day07/task.md) |
| [02. Measure waypoint travel](./day02/task.md) | [08. Extract a password](./day08/task.md) |
| [03. Count squares](./day03/task.md) | [09. Repair circuit traces](./day09/task.md) |
| [04. Find repeating barcodes](./day04/task.md) | [10. Move robots to shelters](./day10/task.md) |
| [05. Sum reachable numbers](./day05/task.md) | [11. Run an accumulator](./day11/task.md) |
| [06. Find the center light](./day06/task.md) | [12. Cross an expanded map](./day12/task.md) |

Each day ships with the **Worked example** from its task description in `sample.txt` and its expected answer in `sample_result.txt`. Run `node run 7 -s` to check Day 7 or `node run -sw` to watch all days offline.

To try a different example, such as the one linked under **AoC sample input**, change `sample.txt` and line 1 of `sample_result.txt` together. Preserve blank lines in the input. Line 2 of the result file is for Part 2; replace `TODO` when you know its answer.

Sample checks show green `[MATCH]`, red `[MISMATCH]`, or yellow `[UNCHECKED]` for a missing, blank, or `TODO` answer. Real inputs are timed but not checked.

## Run and debug

| Command or shortcut | Action |
| --- | --- |
| `node run 7` / `node run 7 2` | Run Day 7 once, both parts or only Part 2. Add `-s` or `-r` to force the sample or real input. |
| `node run 7 -w` | Run and watch Day 7. |
| `node run -sw` | Watch all days with samples, offline. |
| `npm start` or **Ctrl+Shift+B** | Watch all days. |
| **F5** / **Ctrl+F5** | Debug or run both parts of the active file's day. |
| `npm test` | Check the runner and downloader offline. |

Runs use the sample until you press **S** in a watcher to switch to your real input. The watch header shows the input file, screen clearing, and solution logs. Press **C** to turn clearing on or off. With clearing off, each save adds a timestamp line and the new results below the old ones.

Press **L** to turn solution console logs on or off and rerun the last solution. Logs start on. Answers, timings, warnings, and errors stay visible. All three settings are saved in `.aoc-settings.json`, but only input and clearing apply to single runs.

If a solution fails to load or run, `[ERROR]` shows the day, part, and error location when available. The other part still runs if selected. A single run exits with code 1 after a failure. Watch mode stays active and retries when you save the fix.

Saving a solution reruns that part. A watcher runs each solution in a separate process and stops the old run when you save again. If a run takes longer than 0.3 seconds, a status line shows how long it has been running. Press **K** to kill all running solutions. Saving the active input or sample results reruns the selected parts. To edit a Markdown preview, right-click its tab and choose **Reopen Editor With... > Text Editor**.

## Personal inputs

Paste your input into the day's `input.txt`. For automatic downloads, [sign in](https://adventofcode.com/2026/auth/login), copy [.env.example](./.env.example) to `.env` if needed, and set `AOC_SESSION` without the `session=` prefix. An environment variable takes priority.

A watcher using your real input downloads missing or empty inputs for released days (05:00 UTC), selected day first, [three minutes apart](https://www.reddit.com/r/adventofcode/wiki/faqs/automation/). This starts when the watcher starts or when you first press **S** to switch to real input. Restart to resume after a failure. Single runs never start downloads.

Git ignores `.env`, `.aoc-settings.json`, and `input.txt`.
