import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

function workspace(t, forceColor = '0') {
  const cwd = mkdtempSync(join(tmpdir(), 'aoc-run-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const name of ['run.js', 'package.json']) {
    copyFileSync(new URL(`../${name}`, import.meta.url), join(cwd, name));
  }
  const day = join(cwd, 'day07');
  mkdirSync(day);
  const write = (name, text) => writeFileSync(join(day, name), text);
  write('sample.txt', '10,20\n');
  write('input.txt', 'real\n');
  const env = { ...process.env, FORCE_COLOR: forceColor };
  const run = (...args) => execFileSync(process.execPath, ['run.js', '7', ...args], { cwd, env, encoding: 'utf8' });
  return { write, run };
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

test('an unfinished part stays silent in both modes without hiding the other part', t => {
  const { write, run } = workspace(t);
  write('part1.js', 'export default function solve() {}');
  write('part2.js', 'export default input => input;');
  write('sample_result.txt', 'unused\n10,20\n');
  assert.equal(run('1', '-s'), '');
  assert.equal(run('1'), '');
  assert.match(run(), /^Day 07 \| input.txt \| Part 2: real /);
  assert.match(run('-s'), /^\[MATCH\] Got: 10,20 \| Expected: 10,20 /);
});
