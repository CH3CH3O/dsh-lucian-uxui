import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {tmpdir} from 'node:os';

const skillDir = fileURLToPath(new URL('../skills/lucian-uxui/', import.meta.url));
const cli = resolve(skillDir, '../../scripts/cli.mjs');
const run = (...args) => execFileSync(process.execPath, [cli, ...args], {cwd: tmpdir(), encoding: 'utf8'});

test('skill CLI works from an unrelated working directory', async () => {
  const {rows} = JSON.parse(await readFile(new URL('../lib/catalog.json', import.meta.url), 'utf8'));
  assert.match(run('search', '001'), /^001	/m);
  assert.equal(run('get', '001'), rows.find(row => row.id === '001').code + '\n');
  assert.notEqual(spawnSync(process.execPath, [cli, 'get', 'missing'], {cwd: tmpdir()}).status, 0);
});

test('tokens output preserves the complete licensed upstream CSS', async () => {
  const upstream = await readFile(new URL('../vendor/lucian-uxui-prompt-8749838ddc0987a0f7356ba9e2968fe419e7e06a/api/v1/en/tokens.css', import.meta.url), 'utf8');
  const output = run('tokens');
  assert.equal(output, upstream);
  assert.match(output, /MIT License/);
  assert.match(output, /prefers-color-scheme:dark/);
  assert.match(output, /\.ux/);
});
