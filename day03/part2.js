/**
 * https://adventofcode.com/2026/day/3#part2
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
  lines = lines.map((line) => line.split(""));
//   console.log(lines);
  let result = 0;
  for (let y = 0; y < lines.length; y++) {
    const line = lines[y];
    for (let x = 0; x < line.length; x++) {
      const char = line[x];
      if (char !== "#") {
        continue;
      }

      for (let y2 = y; y2 < lines.length; y2++) {
        for (let x2 = x + 1; x2 < line.length; x2++) {
          const p1 = [y2, x2];
          const p2 = [y + (x2 - x), x - (y2 - y)];
          const p3 = [y + (x2 - x) + (y2 - y), x + (x2 - x) - (y2 - y)];
          if (
            lines[p1[0]]?.[p1[1]] !== "#" ||
            lines[p2[0]]?.[p2[1]] !== "#" ||
            lines[p3[0]]?.[p3[1]] !== "#"
          ) {
            continue;
          }

          result++;
        //   console.log(
        //     `Square found at (y,x)-(${y},${x}) to (y2,x2)-(${y2},${x2})`,
        //   );
        }
      }
    }
  }

  return result;
}
