import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, watch, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, parseArgs, stripVTControlCharacters, styleText } from 'node:util';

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
// Watch runs happen in a child process that writes to a pipe, so choose colors in the terminal process.
const watchRun = process.env.AOC_WATCH_RUN && JSON.parse(process.env.AOC_WATCH_RUN);
const labels = watchRun?.labels ?? {
  match: styleText('green', '[MATCH]'),
  mismatch: styleText('red', '[MISMATCH]'),
  unchecked: styleText('yellow', '[UNCHECKED]'),
  empty: styleText('magenta', '[CRICKETS]'),
  error: styleText('red', '[ERROR]'),
};
const settingsFile = join(import.meta.dirname, '.aoc-settings.json');
const settings = loadSettings();
let useSample = values.sample || (!values.real && settings.input !== 'real');
let clearScreen = settings.clear ?? true;
let showLogs = settings.logs ?? true;
let rerunLast;
let downloading = false;
// Everything shown below the watch header, so a toggle can redraw the screen.
let screen = '';
// Solutions still running in child processes, shown in a live status line.
const jobs = new Set();
const spinner = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';
let statusShown = false;
let ticker;

function loadSettings() {
  try {
    return JSON.parse(readFileSync(settingsFile, 'utf8'));
  } catch {
    return {};
  }
}

function saveSettings() {
  const saved = { input: useSample ? 'sample' : 'real', clear: clearScreen, logs: showLogs };
  writeFileSync(settingsFile, `${JSON.stringify(saved, null, 2)}\n`);
}

function inputFile() {
  return useSample ? 'sample.txt' : 'input.txt';
}

function header() {
  const key = name => styleText('inverse', ` ${name} `);
  const value = (text, color) => styleText('bold', styleText(color, text));
  const toggle = on => on ? value('on', 'green') : value('off', 'red');
  const bar = styleText('dim', '│');
  const sections = [
    `${styleText('yellow', '★')} ${styleText('bold', 'AoC 2026')} ${styleText('dim', '·')} ${day ? `day ${Number(day)}` : 'all days'}`,
    `${key('S')} input ${value(inputFile(), useSample ? 'yellow' : 'green')}`,
    `${key('C')} clear ${toggle(clearScreen)}`,
    `${key('L')} logs ${toggle(showLogs)}`,
    `${key('Ctrl+C')} quit`,
  ];
  const columns = process.stdout.columns || Infinity;
  let line = sections.join(`  ${bar}  `);
  if (stripVTControlCharacters(line).length > columns) line = sections.join('');
  const width = Math.min(stripVTControlCharacters(line).length, columns);
  return `${line}\n${styleText('dim', '─'.repeat(width))}\n`;
}

function print(text, stream = process.stdout) {
  hideStatus();
  screen += text;
  stream.write(text);
  showStatus();
}

function redraw() {
  console.clear();
  statusShown = false;
  process.stdout.write(header() + screen);
  showStatus();
}

function seconds(ms) {
  return `${(ms / 1000).toFixed(1)}s`;
}

function hideStatus() {
  if (!statusShown) return;
  process.stdout.write('\r\x1b[2K');
  statusShown = false;
}

// Draw a spinner line below the output for runs slower than 300 ms. Terminals only.
function showStatus() {
  const now = performance.now();
  const slow = [...jobs].filter(job => now - job.start >= 300);
  if (!process.stdout.isTTY || statusShown || !slow.length || (screen && !screen.endsWith('\n'))) return;
  const frame = styleText('cyan', spinner[Math.floor(now / 80) % spinner.length]);
  const kill = `${styleText('inverse', ' K ')} kill`;
  let line = `${frame} Running ${slow.map(job => `${job.name} ${styleText('bold', seconds(now - job.start))}`).join(', ')}  ${kill}`;
  if (stripVTControlCharacters(line).length >= (process.stdout.columns || Infinity)) {
    line = `${frame} Running ${slow.length} solutions  ${kill}`;
  }
  process.stdout.write(line);
  statusShown = true;
}

function track(job) {
  jobs.add(job);
  ticker ??= setInterval(() => {
    hideStatus();
    showStatus();
  }, 80);
}

function untrack(job) {
  jobs.delete(job);
  if (jobs.size) return;
  clearInterval(ticker);
  ticker = undefined;
  hideStatus();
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
  // Do not leave solutions running after the watcher stops.
  process.on('exit', () => {
    for (const job of jobs) job.child.kill();
  });
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => process.exit(0));
  for (const id of day ? [day] : days) watchDay(id);
  if (process.stdin.isTTY) process.stdin.setRawMode(true);
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', key => {
    if (key === '\x03') process.exit(0);
    const pressed = key.trim().toLowerCase();
    if (pressed === 'k') {
      for (const job of jobs) {
        job.killed = true;
        job.child.kill();
      }
    } else if (pressed === 's' || pressed === 'l') {
      if (pressed === 's') useSample = !useSample;
      else showLogs = !showLogs;
      saveSettings();
      if (!rerunLast || !clearScreen) redraw();
      rerunLast?.();
      if (pressed === 's') startDownloads();
    } else if (pressed === 'c') {
      clearScreen = !clearScreen;
      saveSettings();
      redraw();
    }
  });
  startDownloads();
} else {
  // Watch runs write to a pipe; the watcher clears the terminal for them.
  if (!watchRun && clearScreen) console.clear();
  await runDay(day);
}

function readDayFile(id, name) {
  const path = join(import.meta.dirname, `day${id}`, name);
  return existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n?/g, '\n').replace(/\n$/, '') : '';
}

function solutionError(source, error) {
  if (!(error instanceof Error)) return `${format(error)} (${source})`;
  const frame = error.stack?.split('\n').find(line => line.includes(`/${source}:`));
  if (frame) return `${error}\n${frame}`;

  // A caught import syntax error loses its location. Ask Node for the source and caret only on failure.
  if (error instanceof SyntaxError) {
    const check = spawnSync(process.execPath, ['--check', join(import.meta.dirname, source)], { encoding: 'utf8' });
    if (check.error) return `${error} (${source})\nSyntax check failed: ${check.error.message}`;
    const context = check.stderr.split(/\r?\n/, 3);
    if (/:\d+$/.test(context[0])) return `${error}\n${context.join('\n').trimEnd()}`;
  }
  return `${error} (${source})`;
}

async function runDay(id) {
  const file = inputFile();
  const input = readDayFile(id, file);
  if (!input) {
    const puzzle = `https://adventofcode.com/2026/day/${Number(id)}`;
    console.log(`Paste ${useSample ? 'the example' : 'your input'} into day${id}/${file}: ${useSample ? puzzle : `${puzzle}/input`}`);
    return;
  }

  // Keep the runner's output and stderr visible when muting solution logs, including during import.
  const report = console.log;
  if (watchRun?.logs === false) {
    for (const method of ['log', 'info', 'debug', 'dir', 'table']) console[method] = () => {};
  }
  const results = useSample ? readDayFile(id, 'sample_result.txt').split('\n') : [];
  for (const n of part ? [part] : ['1', '2']) {
    const label = `Day ${id} | ${file} | Part ${n}`;
    const source = `day${id}/part${n}.js`;
    let actual;
    let ms;
    try {
      const { default: solve } = await import(`./${source}`);
      const start = performance.now();
      const answer = await solve(input, input.split('\n'));
      ms = (performance.now() - start).toFixed(3);
      if (answer !== undefined) actual = String(answer);
    } catch (error) {
      console.error(`${labels.error} ${label} | ${solutionError(source, error)}`);
      process.exitCode = 1;
      continue;
    }

    if (actual === undefined) {
      report(`${labels.empty} 🦗 Nothing returned yet... | ${label} (${ms} ms)`);
      continue;
    }

    if (!useSample) {
      report(`${label}: ${actual} (${ms} ms)`);
      continue;
    }

    const line = results[Number(n) - 1];
    const expected = line === 'TODO' ? undefined : line;
    let status = labels.unchecked;
    if (expected) status = actual === expected ? labels.match : labels.mismatch;
    report(`${status} Got: ${actual} | Expected: ${expected || 'not set'} | ${label} (${ms} ms)`);
  }
}

function watchDay(id) {
  const dir = join(import.meta.dirname, `day${id}`);
  const versions = new Map();
  const changed = new Set();
  let job;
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
    if (job) {
      job.child.kill();
      untrack(job);
    }
    startRun();
    const argv = [id, ...(selectedPart ? [selectedPart] : []), useSample ? '--sample' : '--real'];
    const child = spawn(process.execPath, [import.meta.filename, ...argv], {
      env: { ...process.env, AOC_SESSION: '', AOC_WATCH_RUN: JSON.stringify({ labels, logs: showLogs }) },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const current = { child, name: `Day ${id}${selectedPart ? ` part ${selectedPart}` : ''}`, start: performance.now() };
    job = current;
    track(current);
    for (const [stream, target] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) {
      stream.setEncoding('utf8');
      stream.on('data', text => {
        if (job === current) print(text, target);
      });
    }
    child.once('error', error => console.error(`${current.name} could not start: ${error.message}`));
    child.once('close', () => {
      untrack(current);
      if (!current.killed) return;
      const newline = screen && !screen.endsWith('\n') ? '\n' : '';
      print(`${newline}${styleText('red', '[KILLED]')} ${current.name} after ${seconds(performance.now() - current.start)}\n`);
    });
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
