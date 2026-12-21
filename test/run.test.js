import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

function workspace(t, forceColor = '0') {
  const cwd = mkdtempSync(join(tmpdir(), 'aoc-run-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const name of ['run.js', 'inputs.js', 'package.json']) {
    copyFileSync(new URL(`../${name}`, import.meta.url), join(cwd, name));
  }
  const day = join(cwd, 'day07');
  mkdirSync(day);
  const write = (name, text) => writeFileSync(join(day, name), text);
  write('sample.txt', '10,20\n');
  write('input.txt', 'real\n');
  const env = { ...process.env, FORCE_COLOR: forceColor, AOC_SESSION: '' };
  const run = (...args) => execFileSync(process.execPath, ['run.js', '7', ...args], { cwd, env, encoding: 'utf8' });
  return { write, run, cwd, env };
}

// Run the watcher, then call stop() before the workspace is removed; Windows locks watched folders.
function watcher(cwd, env, ...args) {
  const child = spawn(process.execPath, ['run.js', '7', ...args], { cwd, env });
  const exited = new Promise(resolve => child.once('exit', resolve));
  const watch = {
    output: '',
    press: key => child.stdin.write(key),
    async waitFor(pattern) {
      const deadline = Date.now() + 5000;
      while (!pattern.test(watch.output)) {
        if (Date.now() > deadline) assert.fail(`Timed out waiting for ${pattern}. Output:\n${watch.output}`);
        await new Promise(resolve => setTimeout(resolve, 20));
      }
    },
    async stop() {
      child.kill();
      await exited;
    },
  };
  for (const stream of [child.stdout, child.stderr]) {
    stream.setEncoding('utf8').on('data', text => { watch.output += text; });
  }
  return watch;
}

test('sample output leads with a green match or red mismatch and accepts zero', t => {
  const { write, run } = workspace(t, '1');
  write('part1.js', 'export default input => input;');
  write('part2.js', 'export default () => 0;');
  write('sample_result.txt', '10,20\r\n1\r\n');
  const [first, second] = run('-s').split(/\r?\n/);
  assert.match(first, /^\x1b\[32m\[MATCH\]\x1b\[39m Got: 10,20 \| Expected: 10,20 /);
  assert.match(second, /^\x1b\[31m\[MISMATCH\]\x1b\[39m Got: 0 \| Expected: 1 /);
});

test('missing and placeholder answers show yellow unchecked instead of a mismatch', t => {
  const { write, run } = workspace(t, '1');
  write('part2.js', 'export default () => 0;');
  for (const results of ['10,20\n', '10,20\r\nTODO\r\n']) {
    write('sample_result.txt', results);
    assert.match(run('2', '-s'), /^\x1b\[33m\[UNCHECKED\]\x1b\[39m Got: 0 \| Expected: not set /);
  }
});

test('an unfinished part shows magenta crickets in both modes without hiding the other part', t => {
  const { write, run } = workspace(t, '1');
  write('part1.js', 'export default function solve() {}');
  write('part2.js', 'export default input => input;');
  write('sample_result.txt', 'unused\n10,20\n');
  const crickets = file => new RegExp(`^\\x1b\\[35m\\[CRICKETS\\]\\x1b\\[39m .* \\| Day 07 \\| ${file} \\| Part 1 `);
  assert.match(run('1', '-s'), crickets('sample.txt'));
  assert.match(run('1', '-r'), crickets('input.txt'));
  const [first, second] = run('-s').split(/\r?\n/);
  assert.match(first, crickets('sample.txt'));
  assert.match(second, /\[MATCH\].* Got: 10,20 \| Expected: 10,20 /);
});

test('a syntax error shows the source location and fails the run without skipping the other part', t => {
  const { write, cwd, env } = workspace(t);
  write('part1.js', 'export default () => {\n  const value = ;\n};');
  write('part2.js', 'export default input => input;');
  write('sample_result.txt', 'unused\n10,20\n');
  const { status, stdout, stderr } = spawnSync(process.execPath, ['run.js', '7', '-s'], { cwd, env, encoding: 'utf8' });
  assert.equal(status, 1);
  assert.match(stderr, /\[ERROR\] Day 07 \| sample\.txt \| Part 1 \| SyntaxError:/);
  assert.match(stderr, /part1\.js:2\b/);
  assert.doesNotMatch(stderr, /node:internal|Node\.js v/);
  assert.match(stdout, /\[MATCH\] Got: 10,20 .*Part 2/);
});

test('a watcher reports rejected solutions even with logs off and recovers on save', async t => {
  const { write, cwd, env } = workspace(t);
  writeFileSync(join(cwd, '.aoc-settings.json'), JSON.stringify({ logs: false }));
  write('part1.js', 'export default async () => { throw new Error("bad input"); };');
  const watch = watcher(cwd, env, '1', '-rw');
  try {
    await watch.waitFor(/\[ERROR\] Day 07 \| input\.txt \| Part 1 \| Error: bad input\s+at .*part1\.js:1:\d+/);
    assert.doesNotMatch(watch.output, /node:internal|Node\.js v/);
    watch.output = '';
    write('part1.js', 'export default input => input;');
    await watch.waitFor(/Day 07 \| input\.txt \| Part 1: real /);
  } finally {
    await watch.stop();
  }
});

test('watch mode toggles input and clearing from one header and remembers both', async t => {
  const { write, run, cwd, env } = workspace(t);
  write('part1.js', 'export default input => input;');
  write('sample_result.txt', '10,20\nTODO\n');
  assert.match(run('1'), /^\[MATCH\] Got: 10,20 .*sample\.txt/);
  const watch = watcher(cwd, env, '1', '-w');
  try {
    await watch.waitFor(/S  input sample\.txt .*C  clear on .*\n─+\n\[MATCH\] Got: 10,20 /);
    watch.output = '';
    watch.press('c');
    await watch.waitFor(/C  clear off .*\n─+\n\[MATCH\] Got: 10,20 /);
    watch.output = '';
    write('part1.js', 'export default input => input; ');
    await watch.waitFor(/── .+ ──\n\[MATCH\] Got: 10,20 /);
    assert.doesNotMatch(watch.output, /AoC 2026/);
    watch.output = '';
    watch.press('s');
    await watch.waitFor(/S  input input\.txt .*C  clear off [\s\S]*Day 07 \| input\.txt \| Part 1: real /);
  } finally {
    await watch.stop();
  }

  assert.deepEqual(JSON.parse(readFileSync(join(cwd, '.aoc-settings.json'), 'utf8')), { input: 'real', clear: false, logs: true });
  assert.match(run('1'), /^Day 07 \| input\.txt \| Part 1: real /);
});

test('L reruns with solution logs toggled and remembers the choice only for watchers', async t => {
  const { write, run, cwd, env } = workspace(t);
  const solution = `
    console.log('loading part');
    export default input => {
      console.log('solving', input);
      return input;
    };
  `;
  write('part1.js', solution);
  write('sample_result.txt', '10,20\n');
  const watch = watcher(cwd, env, '1', '-sw');
  try {
    await watch.waitFor(/L  logs on .*\n─+\nloading part\nsolving 10,20\n\[MATCH\]/);
    watch.output = '';
    watch.press('l');
    await watch.waitFor(/L  logs off .*\n─+\n\[MATCH\] Got: 10,20 /);
    assert.doesNotMatch(watch.output, /loading part|solving/);
  } finally {
    await watch.stop();
  }

  assert.match(run('1'), /^loading part\nsolving 10,20\n\[MATCH\]/);
  write('part1.js', `console.error('solution error');\n${solution}`);
  const restarted = watcher(cwd, env, '1', '-sw');
  try {
    await restarted.waitFor(/L  logs off [\s\S]*\[MATCH\]/);
    await restarted.waitFor(/solution error/);
    assert.doesNotMatch(restarted.output, /loading part|solving/);
    restarted.output = '';
    restarted.press('L');
    await restarted.waitFor(/L  logs on [\s\S]*solving 10,20[\s\S]*\[MATCH\]/);
  } finally {
    await restarted.stop();
  }
});

test('K kills a solution that is still running', async t => {
  const { write, cwd, env } = workspace(t);
  write('part1.js', 'export default () => { while (true); };');
  const watch = watcher(cwd, env, '1', '-sw');
  try {
    await watch.waitFor(/AoC 2026/);
    watch.press('k');
    await watch.waitFor(/\[KILLED\] Day 07 part 1 after \d+\.\ds/);
  } finally {
    await watch.stop();
  }
});