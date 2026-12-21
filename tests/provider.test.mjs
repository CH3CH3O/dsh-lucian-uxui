import test from 'node:test';
import assert from 'node:assert/strict';
import { apply } from '../lib/index.js';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

test('plugin exposes its bundled skill with a usable resource base', async () => {
  let provider;
  const dispose = () => {};
  assert.equal(apply({skills: {registerProvider(factory) { provider = factory(); return dispose; }}}), dispose);
  const result = await provider.list();
  assert.equal(result.complete, true);
  assert.equal(result.candidates.length, 1);
  const [candidate] = result.candidates;
  assert.equal(candidate.name, 'lucian-uxui');
  assert.equal(candidate.resourceBase.path, fileURLToPath(new URL('../skills/lucian-uxui/', import.meta.url)).replace(/[\\/]$/, ''));
  assert.equal(resolve(candidate.resourceBase.path, '../../scripts/cli.mjs'), fileURLToPath(new URL('../scripts/cli.mjs', import.meta.url)));
  assert.match((await provider.get(candidate)).content, /name: lucian-uxui/);
  assert.equal(await provider.get({...candidate, locator: 'other'}), undefined);
});
