import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root = new URL('../',import.meta.url);
test('catalog, translations and licenses are complete',async()=>{
 const {rows}=JSON.parse(await readFile(new URL('lib/catalog.json',root),'utf8'));
 assert.equal(rows.length,480); assert.equal(new Set(rows.map(x=>x.id)).size,480);
 for (const x of rows) {assert.match(x.zh.title,/[\u3400-\u9fff]/);assert.match(x.zh.summary,/[\u3400-\u9fff]/);assert.match(x.code,/MIT License/);}
});
test('interactive preview keeps sandbox and data warning',async()=>{
 const s=await readFile(new URL('src/client.js',root),'utf8');
 assert.match(s,/sandbox:\s*'allow-scripts'/);assert.doesNotMatch(s,/allow-same-origin|allow-top-navigation|allow-popups/);assert.match(s,/script-src 'unsafe-inline';/);assert.match(s,/form-action 'none'/);assert.match(s,/模拟数据/);assert.match(s,/chrome|CSS|dsw-alias-bg-layer-1/);
});
test('component samples and generated catalog stay in sync',async()=>{
 const {rows}=JSON.parse(await readFile(new URL('lib/catalog.json',root),'utf8'));
 for (const id of ['025','191','236','244','285','408','428','434']) {
  const code=await readFile(new URL(`vendor/lucian-uxui-prompt-8749838ddc0987a0f7356ba9e2968fe419e7e06a/api/v1/en/e/${id}.txt`,root),'utf8');
  assert.equal(rows.find(row=>row.id===id).code,code);
  assert.doesNotMatch(code,/[\w.+-]+@(?!example\.com\b)[\w.-]+\.[a-z]{2,}/i);
  assert.match(code,/example\.com/);
 }
});
