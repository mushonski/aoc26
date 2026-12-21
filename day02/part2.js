const colorMap = {
  r: 6,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const colors = Object.keys(colorMap);

/**
 * https://adventofcode.com/2026/day/2
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
  let position = 0;
  const sortedInput = input.split('').sort((l,r) => {
    return colorMap[r] - colorMap[l];
  });
  console.log(sortedInput)

  for (const step of sortedInput) {
    const distance = colorMap[step] - (position % colors.length);
    const stepsToMove = distance > 0 ? distance : distance + colors.length;
    position += stepsToMove;
    console.log(`Step: ${step}, Steps to move: ${stepsToMove}, Position: ${position}`)
  }

  return position;
}
