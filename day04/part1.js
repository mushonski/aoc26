/**
 * https://adventofcode.com/2026/day/4
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
  //   lines.map(l => { console.log(check(l, "vr")); });
  lines = lines.map((text) => ({ text, set: toChars(text) }));
  let result = 0;
  for (const line of lines) {
    console.log(line)
    const value = checkAllPerms(line);
    result += value;
    // console.log(value);
  }

  return result;
  //   console.log(permutations(lines[0].set, 2, []));
  //   console.log(lines);
}

const toChars = (line) => {
  return new Set(line.replaceAll("?", ""));
};

const toPermutations = (chars, n) => {
  if (n === 1) return Array.from(chars);

  const result = [];
  const prev = toPermutations(chars, n - 1);
  for (const item of chars) {
    for (const r of prev) {
      result.push(`${item}${r}`);
    }
  }

  return result;
};

const checkAllPerms = (line) => {
  if (line.set.size === 0) {
      return 1;
    }

    for (let i = 1; i <= line.text.length; i++) {
      const permutations = toPermutations(line.set, i);
      console.log(permutations);
      for (const perm of permutations) {
        if (check(line.text, perm)) 
            {
                console.log(line.text, perm, i)
                return i;
            }
      }
    }

  return 0;
};

const check = (line, sub) => {
  const chars = line.split("");
  const subChars = sub.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === "?") continue;
    if (chars[i] !== subChars[i % subChars.length]) return false;
  }
  return true;
};
