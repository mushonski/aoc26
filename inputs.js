import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { parseEnv } from 'node:util';

const requestInterval = 3 * 60 * 1000;

function hasInput(path) {
  return statSync(path, { throwIfNoEntry: false })?.size > 0;
}

export async function syncInputs(root, days) {
  const pending = days
    .filter(id => Date.now() >= Date.UTC(2026, 11, Number(id), 5))
    .map(id => ({ id, path: join(root, `day${id}`, 'input.txt') }))
    .filter(({ path }) => !hasInput(path));
  if (!pending.length) return;

  const envFile = join(root, '.env');
  const local = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')) : {};
  const session = process.env.AOC_SESSION || local.AOC_SESSION;
  if (!session) {
    console.log('Input downloads off. Set AOC_SESSION in .env or your environment, or paste inputs manually.');
    return;
  }
  if (!/^[\w.-]+$/.test(session)) {
    throw new Error('Set AOC_SESSION to the session value only, without "session=" or other cookies.');
  }

  const stamp = join(root, '.last-input-request');
  console.log(`Inputs: ${pending.length} missing. Downloading one at a time, three minutes apart.`);

  for (const { id, path } of pending) {
    // Keep the request interval even when the watcher is restarted.
    const last = statSync(stamp, { throwIfNoEntry: false })?.mtimeMs ?? 0;
    const delay = last + requestInterval - Date.now();
    if (delay > 0) await wait(Math.ceil(delay));
    if (hasInput(path)) continue;

    console.log(`Day ${id}: downloading input...`);
    writeFileSync(stamp, '');
    const response = await fetch(`https://adventofcode.com/2026/day/${Number(id)}/input`, {
      headers: {
        Cookie: `session=${session}`,
        'User-Agent': 'aoc-2026-workspace/1.0 (personal input sync)',
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(15_000),
    });
    if (response.status !== 200) {
      const hint = [302, 400, 401, 403].includes(response.status) ? ' Check AOC_SESSION.' : '';
      throw new Error(`Day ${id} returned HTTP ${response.status}.${hint}`);
    }

    const text = await response.text();
    if (!/^text\/plain\b/i.test(response.headers.get('content-type')) ||
        !text.trim() || /^\s*(?:<!doctype html|<html|Puzzle inputs differ by user|Please log in)/i.test(text)) {
      throw new Error(`Day ${id} did not return puzzle input. Check AOC_SESSION.`);
    }

    // A manual save may have filled the file while the request was in flight.
    if (hasInput(path)) continue;
    writeFileSync(path, text, { flag: 'a', mode: 0o600 });
    console.log(`Day ${id}: input saved.`);
  }
}
