import { existsSync, readdirSync, readFileSync, statSync, watch, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, parseArgs, stripVTControlCharacters, styleText } from 'node:util';
import { Worker, workerData } from 'node:worker_threads';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    watch: { type: 'boolean', short: 'w' },
    sample: { type: 'boolean', short: 's' },
    real: { type: 'boolean', short: 'r' },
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
  empty: styleText('magenta', '[CRICKETS]'),
};
const settingsFile = join(import.meta.dirname, '.aoc-settings.json');
const settings = loadSettings();
let useSample = values.sample || (!values.real && settings.input !== 'real');
let clearScreen = settings.clear ?? true;
let rerunLast;
let downloading = false;
// Everything shown below the watch header, so a toggle can redraw the screen.
let screen = '';

function loadSettings() {
  try {
    return JSON.parse(readFileSync(settingsFile, 'utf8'));
  } catch {
    return {};
  }
}

function saveSettings() {
  const saved = { input: useSample ? 'sample' : 'real', clear: clearScreen };
  writeFileSync(settingsFile, `${JSON.stringify(saved, null, 2)}\n`);
}

function inputFile() {
  return useSample ? 'sample.txt' : 'input.txt';
}

function header() {
  const key = name => styleText('inverse', ` ${name} `);
  const value = (text, color) => styleText('bold', styleText(color, text));
  const bar = styleText('dim', '│');
  const line = [
    `${styleText('yellow', '★')} ${styleText('bold', 'AoC 2026')} ${styleText('dim', '·')} ${day ? `day ${Number(day)}` : 'all days'}`,
    `${key('S')} input ${value(inputFile(), useSample ? 'yellow' : 'green')}`,
    `${key('C')} clear ${clearScreen ? value('on', 'green') : value('off', 'red')}`,
    `${key('Ctrl+C')} quit`,
  ].join(`  ${bar}  `);
  const width = Math.min(stripVTControlCharacters(line).length, process.stdout.columns || Infinity);
  return `${line}\n${styleText('dim', '─'.repeat(width))}\n`;
}

function print(text, stream = process.stdout) {
  screen += text;
  stream.write(text);
}

function redraw() {
  console.clear();
  process.stdout.write(header() + screen);
}

function startRun() {
  if (clearScreen) {
    screen = '';
    redraw();
  } else if (screen) {
    print(`${styleText('dim', `── ${new Date().toLocaleTimeString()} ──`)}\n`);
  }
}

function startDownloads() {
  if (downloading || useSample) return;
  downloading = true;
  const queue = day ? [day, ...days.filter(id => id !== day)] : days;
  import('./inputs.js')
    .then(({ syncInputs }) => syncInputs(import.meta.dirname, queue))
    .catch(error => {
      console.error(`Input sync stopped: ${error.message} Watching continues. Restart to resume downloads.`);
    });
}

if ((day ? !days.includes(day) : !values.watch) || (values.sample && values.real) ||
    (part !== undefined && !['1', '2'].includes(part)) || extra.length) {
  console.error('Usage: node run <day 1-12> [1|2] [--sample|--real] [--watch]  or  node run --watch [--sample|--real]');
  process.exit(1);
}

if (values.watch) {
  // Keep watcher messages on screen when a toggle redraws it.
  console.log = (...args) => print(`${format(...args)}\n`);
  console.error = (...args) => print(`${format(...args)}\n`, process.stderr);
  if (clearScreen) console.clear();
  process.stdout.write(header());
  for (const id of day ? [day] : days) watchDay(id);
  if (process.stdin.isTTY) process.stdin.setRawMode(true);
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', key => {
    if (key === '\x03') process.exit(0);
    const pressed = key.trim().toLowerCase();
    if (pressed === 's') {
      useSample = !useSample;
      saveSettings();
      if (!rerunLast || !clearScreen) redraw();
      rerunLast?.();
      startDownloads();
    } else if (pressed === 'c') {
      clearScreen = !clearScreen;
      saveSettings();
      redraw();
    }
  });
  startDownloads();
} else {
  // Watch workers write to a pipe; the watcher clears the terminal for them.
  if (!workerData && clearScreen) console.clear();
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
    const ms = (performance.now() - start).toFixed(3);
    const label = `Day ${id} | ${file} | Part ${n}`;
    if (answer === undefined) {
      console.log(`${labels.empty} 🦗 Nothing returned yet... | ${label} (${ms} ms)`);
      continue;
    }

    const actual = String(answer);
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
    startRun();
    const argv = [id, ...(selectedPart ? [selectedPart] : []), useSample ? '--sample' : '--real'];
    const current = new Worker(import.meta.filename, {
      argv, workerData: labels, env: { ...process.env, AOC_SESSION: '' }, stdout: true, stderr: true,
    });
    for (const [stream, target] of [[current.stdout, process.stdout], [current.stderr, process.stderr]]) {
      stream.setEncoding('utf8');
      stream.on('data', text => {
        if (worker === current) print(text, target);
      });
    }
    current.once('error', console.error);
    worker = current;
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
