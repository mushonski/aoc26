import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { syncInputs } from '../inputs.js';

function workspace(t) {
  const root = mkdtempSync(join(tmpdir(), 'aoc-2026-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const day of ['day01', 'day02', 'day03']) mkdirSync(join(root, day));
  writeFileSync(join(root, '.env'), 'AOC_SESSION=test-only');
  t.mock.method(Date, 'now', () => Date.UTC(2026, 11, 3, 4, 59));
  return root;
}

test('only downloads missing, unlocked days and reuses the result on restart', async t => {
  const root = workspace(t);
  const first = join(root, 'day01', 'input.txt');
  const second = join(root, 'day02', 'input.txt');
  writeFileSync(first, 'manual');
  writeFileSync(second, '');
  const request = t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url, 'https://adventofcode.com/2026/day/2/input');
    return new Response('  row one\n\nrow two  \n');
  });

  await syncInputs(root, ['01', '02', '03']);
  await syncInputs(root, ['01', '02', '03']);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(readFileSync(first, 'utf8'), 'manual');
  assert.equal(readFileSync(second, 'utf8'), '  row one\n\nrow two  \n');
  assert.equal(existsSync(join(root, 'day03', 'input.txt')), false);
});

test('a login page stops the queue without saving a bogus input', async t => {
  const root = workspace(t);
  const request = t.mock.method(globalThis, 'fetch', async () =>
    new Response('<html>Sign in</html>', { headers: { 'Content-Type': 'text/html' } }));
  await assert.rejects(syncInputs(root, ['01', '02']), /AOC_SESSION/);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(existsSync(join(root, 'day01', 'input.txt')), false);
});

test('keeps an input saved manually during a download', async t => {
  const root = workspace(t);
  const path = join(root, 'day01', 'input.txt');
  t.mock.method(globalThis, 'fetch', async () => {
    writeFileSync(path, 'my edit');
    return new Response('download');
  });
  await syncInputs(root, ['01']);
  assert.equal(readFileSync(path, 'utf8'), 'my edit');
});
