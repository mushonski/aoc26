import { existsSync, readdirSync, readFileSync, statSync, watch } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, styleText } from 'node:util';
import { Worker, workerData } from 'node:worker_threads';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    watch: { type: 'boolean', short: 'w' },
    sample: { type: 'boolean', short: 's' },
  },
});

const [dayArg, part, ...extra] = positionals;
const days = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const day = dayArg?.replace(/^day/, '').padStart(2, '0');
// Watch workers write to a pipe, so choose colors in the terminal process.
const labels = workerData ?? {
  match: styleText('green', '[MATCH]'),
  mismatch: styleText('red', '[MISMATCH]'),
  unchecked: styleText('yellow', '[UNCHECKED]'),
};
let useSample = Boolean(values.sample);
let rerunLast;

function inputFile() {
  return useSample ? 'sample.txt' : 'input.txt';
}

if ((day ? !days.includes(day) : !values.watch) ||
    (part !== undefined && !['1', '2'].includes(part)) || extra.length) {
  console.error('Usage: node run <day 1-12> [1|2] [--sample] [--watch]  or  node run --watch [--sample]');
  process.exit(1);
}

if (values.watch) {
  for (const id of day ? [day] : days) watchDay(id);
  console.log(`Watching ${day ? `day${day}` : 'all days'} (${inputFile()}). Press S to switch sample/real. Ctrl+C stops.`);
  if (process.stdin.isTTY) process.stdin.setRawMode(true);
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', key => {
    if (key === '\x03') process.exit(0);
    if (key.trim().toLowerCase() !== 's') return;
    useSample = !useSample;
    console.log(`Using ${inputFile()}.`);
    rerunLast?.();
  });

  if (!useSample) {
    const { syncInputs } = await import('./inputs.js');
    const queue = day ? [day, ...days.filter(id => id !== day)] : days;
    syncInputs(import.meta.dirname, queue).catch(error => {
      console.error(`Input sync stopped: ${error.message} Watching continues. Restart to resume downloads.`);
    });
  }
} else {
  await runDay(day);
}

function readDayFile(id, name) {
  const path = join(import.meta.dirname, `day${id}`, name);
  return existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n?/g, '\n').replace(/\n$/, '') : '';
}

async function runDay(id) {
  const file = inputFile();
  const input = readDayFile(id, file);
  if (!input) {
    const puzzle = `https://adventofcode.com/2026/day/${Number(id)}`;
    console.log(`Paste ${useSample ? 'the example' : 'your input'} into day${id}/${file}: ${useSample ? puzzle : `${puzzle}/input`}`);
    return;
  }

  const results = useSample ? readDayFile(id, 'sample_result.txt').split('\n') : [];
  for (const n of part ? [part] : ['1', '2']) {
    const { default: solve } = await import(`./day${id}/part${n}.js`);
    const start = performance.now();
    const answer = await solve(input, input.split('\n'));
    if (answer === undefined) continue;

    const ms = (performance.now() - start).toFixed(3);
    const actual = String(answer);
    const label = `Day ${id} | ${file} | Part ${n}`;
    if (!useSample) {
      console.log(`${label}: ${actual} (${ms} ms)`);
      continue;
    }

    const line = results[Number(n) - 1];
    const expected = line === 'TODO' ? undefined : line;
    let status = labels.unchecked;
    if (expected) status = actual === expected ? labels.match : labels.mismatch;
    console.log(`${status} Got: ${actual} | Expected: ${expected || 'not set'} | ${label} (${ms} ms)`);
  }
}

function watchDay(id) {
  const dir = join(import.meta.dirname, `day${id}`);
  const versions = new Map();
  const changed = new Set();
  let worker;
  let timer;

  // Windows can report reads as changes. Compare the file after the save settles.
  function wasWritten(name) {
    const stat = statSync(join(dir, name), { bigint: true, throwIfNoEntry: false });
    const version = stat && `${stat.ino}:${stat.mtimeNs}:${stat.size}`;
    const previous = versions.get(name);
    versions.set(name, version);
    return version !== previous;
  }

  function run(selectedPart) {
    rerunLast = () => run(selectedPart);
    worker?.terminate();
    const argv = [id];
    if (selectedPart) argv.push(selectedPart);
    if (useSample) argv.push('--sample');
    worker = new Worker(import.meta.filename, { argv, workerData: labels, env: { ...process.env, AOC_SESSION: '' } });
    worker.once('error', console.error);
  }

  for (const name of readdirSync(dir)) wasWritten(name);
  watch(dir, (_, name) => {
    if (name !== inputFile() && !(useSample && name === 'sample_result.txt') && !name?.endsWith('.js')) return;
    changed.add(name);
    clearTimeout(timer);
    timer = setTimeout(() => {
      const saved = [...changed].filter(wasWritten);
      changed.clear();
      if (!saved.length) return;
      const savedPart = saved.length === 1 ? /^part([12])\.js$/.exec(saved[0])?.[1] : undefined;
      if (part && savedPart && savedPart !== part) return;
      run(part ?? savedPart);
    }, 20);
  });

  if (day) run(part);
}
