/**
 * https://adventofcode.com/2026/day/1#part2
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
    const occurences = lines.reduce((m, line) => {
    m[line] = m[line] ? m[line] + 1 : 1;
    return m;
  }, {});
  const result = Object.entries(occurences)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [key, _]) => product * key, 1);
  return result;
}
