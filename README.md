# Advent of Code 2026

[12 days](https://adventofcode.com/2026), plain JavaScript, Node.js 22 or newer. No installs or build step.

## Start solving

1. Open [aoc-2026.code-workspace](./aoc-2026.code-workspace) in VS Code. Markdown files open in preview. To edit one, right-click its tab and choose **Reopen Editor With... > Text Editor**.
2. Set up downloads below, or paste your [Day 1 input](https://adventofcode.com/2026/day/1/input) into `day01/input.txt`.
3. Press **Ctrl+Shift+B** once, or run `npm start` in this folder.
4. Edit [part1.js](./day01/part1.js) or [part2.js](./day01/part2.js) and return your answer. The link at the top opens the puzzle.

Save a solution to run just that part. Save the active input to run both. **Press S in the watch terminal** to switch between sample and real input and immediately repeat the last run. **Ctrl+C** stops the watcher.

Each function gets `input` as a string and `lines` as a fresh array. The runner converts line endings to `\n` and removes one final newline. It keeps spaces and blank lines. A function that returns `undefined` prints no result. A returned `0` still counts.

## Sample checks

Each day includes `task.md` and `sample_result.txt`. Sample inputs stay local. After cloning, open the puzzle link in `task.md` and paste the matching example into `sample.txt` in that day's folder.

Line 1 of `sample_result.txt` holds the Part 1 answer. Replace `TODO` on line 2 with the Part 2 answer when you know it. Saving the results file in sample mode reruns the check.

Sample output starts with a green `[MATCH]` or a red `[MISMATCH]`, then shows your answer and the expected answer. A missing line, blank line, or `TODO` shows a yellow `[UNCHECKED]`. Real inputs are not compared.

## Automatic inputs

Sign in to [Advent of Code](https://adventofcode.com/2026/auth/login). If you don't have a local `.env` file, copy [.env.example](./.env.example) to `.env` beside `run.js`. Set `AOC_SESSION` there or in your environment, without the `session=` prefix. An environment variable takes priority. Restart the watcher after changing it.

Keep the value private. Git ignores `.env` and personal `input.txt` files. Leave `sample.txt` out of public commits as well, in line with [Advent of Code's sharing guidelines](https://adventofcode.com/2026/about#faq_copying).

On startup, the watcher checks released days (05:00 UTC) and downloads only missing or zero-byte inputs. It starts watching immediately and [spaces requests](https://www.reddit.com/r/adventofcode/wiki/faqs/automation/) three minutes apart. To get a specific day first, start with `node run 7 -w` instead of `npm start`.

If a download fails, local runs keep working. Restart to resume. Single runs and watchers started with `-s` never download anything. Pressing **S** only switches local files.

## Commands

| Command | Action |
| --- | --- |
| `node run 3` | Run both parts of Day 3 once. |
| `node run 3 2` | Run only Part 2. |
| `node run 3 -w` | Run Day 3 now and watch that day. |
| `node run 3 1 -sw` | Watch Part 1 with `day03/sample.txt`. |
| `node run -sw` | Watch all days using their sample files. |
| `npm test` | Check the runner and downloader offline. |

With a file in a day folder active, use **F5** to debug both parts or **Ctrl+F5** to run once without debugging.
