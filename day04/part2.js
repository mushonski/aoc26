/**
 * https://adventofcode.com/2026/day/4#part2
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
  return checkAllLengths(lines.join(""));
}


const checkAllLengths = (line) => {
  for (let i = 1; i <= line.length; i++) {
    if (check(line, "?".repeat(i).split(""))) {
      return i;
    }
  }

  return 0;
};

const check = (line, sub) => {
  // console.log(line, sub);
  const chars = line.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === "?") continue;
    if (chars[i] !== sub[i % sub.length]) {
      if (sub[i % sub.length] === "?") {
        sub[i % sub.length] = chars[i];
      }
      else {
        return false;
      }
    };
  }
  console.log(sub);
  return true;
};
