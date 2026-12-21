/**
 * https://adventofcode.com/2026/day/3
 * @param {string} input
 * @param {string[]} lines
 */
export default function main(input, lines) {
    lines = lines.map(line => line.split(''));
    console.log(lines)
    let result = 0;
    for (let y = 0; y < lines.length; y++) {
        const line = lines[y];
        for (let x = 0; x < line.length; x++) {
            const char = line[x];
            if (char !== "#") {
                continue;
            }

            for (let x2 = x + 1; x2 < line.length; x2++) {
                if (lines[y]?.[x2] !== "#" || lines[y+x2-x]?.[x] !== "#" || lines[y+(x2-x)]?.[x2] !== "#") {
                    continue;
                }
                result++;
                console.log(`Square found at y: ${y}, x: ${x}, x2: ${x2}`);
            }
        }
    }

    return result;
}
