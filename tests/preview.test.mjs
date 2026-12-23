import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const rootDir = fileURLToPath(root);
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

test('browser runs interactive components inside an isolated preview', { timeout: 45000 }, async () => {
 const data = JSON.parse(await readFile(new URL('lib/catalog.json', root), 'utf8'));
 const client = await readFile(new URL('src/client.js', root), 'utf8');
 const fixture = { id: '999', cat: 'buttons', category: 'Buttons', title: 'Security probe', tags: '', summary: '', zh: { title: '安全测试', summary: '测试' }, code: '<style>@import url(https://blocked.invalid/import.css); .probe{background-image:url(https://blocked.invalid/bg)}</style><div class=probe>VISIBLE PROBE</div><img src=/network.png><script>window.inlineRan=true</script><script src=/remote.js></script><script>parent.pwned=1</script><img src=https://blocked.invalid/image onerror=parent.pwned=2><a href=https://blocked.invalid/link target=_top>link</a><form action=https://blocked.invalid/form><button>submit</button></form><iframe src=https://blocked.invalid/frame></iframe><meta http-equiv=refresh content=0;url=https://blocked.invalid/refresh>' };
 data.rows.push(fixture);
 const shim = [
  'let states=[],cursor=0,refs=[],refCursor=0;',
  'const mockReact={',
  "useState(v){const i=cursor++;if(!(i in states))states[i]=v;return [states[i],x=>{states[i]=typeof x==='function'?x(states[i]):x;render()}]},",
  'useRef(v){const i=refCursor++;if(!(i in refs))refs[i]={current:v};return refs[i]},',
  "createElement(tag,props,...children){if(typeof tag==='function')return tag(props||{});const svg=/^(svg|path|circle|rect|line)$/.test(tag);const n=svg?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag);for(const [k,v] of Object.entries(props||{})){if(k==='key'||k==='ref'||v==null)continue;if(k==='hidden'){n.hidden=!!v;continue}if(k==='style'&&typeof v==='object'){for(const [sk,sv] of Object.entries(v)){if(sk.startsWith('--'))n.style.setProperty(sk,String(sv));else n.style[sk]=sv}continue}if(k.startsWith('on')){const e=k==='onBlur'?'focusout':k==='onFocus'?'focusin':k.slice(2).toLowerCase();n.addEventListener(e,v);continue}if(k==='className'){if(svg)n.setAttribute('class',v);else n.className=v;continue}if(k==='srcDoc'){n.srcdoc=v;continue}if(k==='value'){n.value=v;continue}if(k.startsWith('aria-')||k.startsWith('data-')){n.setAttribute(k,String(v));continue}if(v===false)continue;let a=k;if(svg)a=k==='viewBox'?'viewBox':k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());n.setAttribute(a,v)}for(const c of children.flat(Infinity)){if(c==null||c===false)continue;n.append(c instanceof Node?c:document.createTextNode(c))}return n}",
  '};',
  "let mountedPanel;function render(){cursor=0;refCursor=0;document.querySelector('#root').replaceChildren(mountedPanel())}",
  "Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>{window.copied=x}}});",
  'const DATA=' + JSON.stringify(data) + ';',
  'const module={exports:{}};const require=()=>mockReact;' + client + " module.exports.apply({inject:(deps,fn)=>fn({slots:{inject:(n,f)=>f(),register:(spec,component)=>{if(spec.name==='main')mountedPanel=component;return ()=>{}}}})});render();"
 ].join(String.fromCharCode(10));
 const html = '<!doctype html><meta charset=utf-8><style>html,body,#root{height:100%;margin:0}</style><div id=root></div><script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + Buffer.from(shim).toString('base64') + '"),c=>c.charCodeAt(0))))</script>';
 let networkHits = 0;
 let scriptHits = 0;
 const server = createServer((req, res) => {
  if (req.url === '/remote.js') { scriptHits++; res.writeHead(200, {'content-type': 'application/javascript'}); res.end('window.remoteRan=true'); return; }
  if (req.url === '/network.png') { networkHits++; res.writeHead(204); res.end(); return; }
  res.writeHead(200, {'content-type': 'text/html; charset=utf-8'});
  res.end(html);
 }).listen(0, '127.0.0.1');
 await once(server, 'listening');
 const profile = await mkdtemp(join(rootDir, 'browser-profile-'));
 const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--disable-extensions', '--disable-background-networking', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', 'about:blank'], {stdio: ['ignore', 'ignore', 'pipe']});
 let ws;
 try {
  const endpoint = await new Promise((resolve, reject) => {
   let out = '';
   proc.stderr.on('data', c => { out += c; const m = out.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) resolve(m[1]); });
   proc.once('exit', () => reject(new Error('Chrome exited before DevTools was ready')));
  });
  const port = new URL(endpoint).port;
  const targets = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await once(ws, 'open');
  let id = 0;
  const pending = new Map();
  const requests = [];
  const errors = [];
  ws.addEventListener('message', event => {
   const m = JSON.parse(event.data);
   if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
   if (m.id) {
    const p = pending.get(m.id);
    if (p) { pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); }
   } else if (m.method === 'Fetch.requestPaused') {
    const url = m.params.request.url;
    requests.push(url);
    const local = url.startsWith('http://127.0.0.1:' + server.address().port + '/') || url === 'about:blank';
    send(local ? 'Fetch.continueRequest' : 'Fetch.failRequest', local ? {requestId: m.params.requestId} : {requestId: m.params.requestId, errorReason: 'BlockedByClient'}).catch(() => {});
   }
  });
  function send(method, params = {}, sessionId) {
   const n = ++id;
   return new Promise((resolve, reject) => { pending.set(n, {resolve, reject}); ws.send(JSON.stringify({id: n, method, params, sessionId})); });
  }
  const evaluate = async expression => {
   const r = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
   if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
   return r.result.value;
  };
  await send('Emulation.setDeviceMetricsOverride', {width: 1000, height: 700, deviceScaleFactor: 1, mobile: false});
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Fetch.enable', {patterns: [{urlPattern: '*'}]});
  await send('Page.bringToFront');
  await send('Page.navigate', {url: 'http://127.0.0.1:' + server.address().port + '/'});
  for (let i = 0; i < 100 && !await evaluate('!!document.querySelector("iframe")'); i++) await sleep(50);
  assert.equal(await evaluate('document.querySelector("iframe")?.getAttribute("sandbox")'), 'allow-scripts', errors.join(' '));
  const real = await evaluate("(()=>{const f=document.querySelector('iframe');return {src:f.srcdoc, visible:!!f.getBoundingClientRect().width}})()");
  assert.ok(real.visible);
  assert.match(real.src, /Liquid glass button/);
  assert.match(real.src, /<button/i);

  const initial = await evaluate("(()=>{const search=document.querySelector('.lux-search');return {title:document.querySelector('h1')?.textContent,count:document.querySelector('.lux-count')?.textContent,items:document.querySelectorAll('.lux-item').length,searchWidth:search.getBoundingClientRect().width,accordion:!!document.querySelector('.lux-cat-btn')}})()");
  assert.equal(initial.title, 'Lucian 组件库');
  assert.match(initial.count, /481/);
  assert.ok(initial.items > 0);
  assert.ok(initial.accordion);

  const layoutExpr = "(()=>{const main=document.querySelector('.lux'),list=document.querySelector('.lux-list'),preview=document.querySelector('.lux-preview'),frame=document.querySelector('iframe');const measure=()=>{const p=preview.getBoundingClientRect();return {listScrollTop:list.scrollTop,previewScrollTop:preview.scrollTop,mainScrollTop:main.scrollTop,mainScrollHeight:main.scrollHeight,mainClientHeight:main.clientHeight,listScrollable:list.scrollHeight>list.clientHeight,previewTop:p.top,previewBottom:p.bottom,frameTop:frame.getBoundingClientRect().top}};const before=measure();list.scrollTop=list.scrollHeight;const after=measure();return {before,after,overflowY:getComputedStyle(list).overflowY,previewOverflowY:getComputedStyle(preview).overflowY};})()";
  const layout = await evaluate(layoutExpr);
  assert.ok(layout.before.listScrollable);
  assert.equal(layout.overflowY, 'auto');
  assert.equal(layout.previewOverflowY, 'auto');
  assert.ok(layout.after.listScrollTop > 0);
  assert.equal(layout.after.mainScrollTop, 0);
  assert.ok(layout.after.mainScrollHeight <= layout.after.mainClientHeight + 1);
  assert.ok(Math.abs(layout.after.frameTop - layout.before.frameTop) < 1);
  assert.ok(layout.after.frameTop >= layout.before.previewTop && layout.after.frameTop < layout.before.previewBottom);
  assert.equal(layout.after.previewScrollTop, layout.before.previewScrollTop);
  await evaluate("document.querySelector('.lux-list').scrollTop=0");

  let actualFrame;
  for (let i = 0; i < 100; i++) {
   actualFrame = (await send('Target.getTargets')).targetInfos.find(t => t.type === 'iframe' && t.url === 'about:srcdoc');
   if (actualFrame) break;
   await sleep(50);
  }
  assert.ok(actualFrame);
  const actualSession = (await send('Target.attachToTarget', {targetId: actualFrame.targetId, flatten: true})).sessionId;
  const actual = await send('Runtime.evaluate', {expression: "(()=>{let b=document.querySelector('button');return {exists:!!b, width:b?.getBoundingClientRect().width, text:b?.textContent}})()", returnByValue: true}, actualSession);
  assert.ok(actual.result.value.exists);
  assert.ok(actual.result.value.width > 0);
  await send('Runtime.evaluate', {expression: "document.querySelector('.u001-btn').click()"}, actualSession);
  const state = await send('Runtime.evaluate', {expression: "document.querySelector('.u001').dataset.state", returnByValue: true}, actualSession);
  assert.equal(state.result.value, 'load');

  await evaluate("document.querySelector('.lux-search input').focus()");
  await sleep(60);
  assert.equal(await evaluate("!!document.querySelector('.lux-search-pop')"), true);
  await sleep(550);
  const openWidth = await evaluate("document.querySelector('.lux-search').getBoundingClientRect().width");
  assert.ok(openWidth > initial.searchWidth + 20);
  const setQuery = async value => evaluate("(()=>{const i=document.querySelector('.lux-search input');i.value=" + JSON.stringify(value) + ";i.dispatchEvent(new Event('change',{bubbles:true}))})()");
  await setQuery('005');
  await sleep(50);
  assert.equal(await evaluate("document.querySelector('.lux-item[data-id=\"005\"]')?.getAttribute('data-id')"), '005');
  await evaluate("document.querySelector('.lux-item[data-id=\"005\"]').click()");
  await sleep(50);
  assert.match(await evaluate("document.querySelector('.lux-preview h2').textContent"), /纸飞机/);
  let inputFrame;
  for (let i = 0; i < 100; i++) {
   const iframes = (await send('Target.getTargets')).targetInfos.filter(t => t.type === 'iframe' && t.url === 'about:srcdoc');
   for (const t of iframes) {
    const session = (await send('Target.attachToTarget', {targetId: t.targetId, flatten: true})).sessionId;
    const v = await send('Runtime.evaluate', {expression: "!!document.querySelector('.u005-in')", returnByValue: true}, session);
    if (v.result.value) { inputFrame = session; break; }
   }
   if (inputFrame) break;
   await sleep(50);
  }
  assert.ok(inputFrame);
  const input = await send('Runtime.evaluate', {expression: "(()=>{let i=document.querySelector('.u005-in');i.value='模拟消息';i.dispatchEvent(new Event('input',{bubbles:true}));return i.value})()", returnByValue: true}, inputFrame);
  assert.equal(input.result.value, '模拟消息');

  await evaluate("document.querySelector('.lux-search-clear').click()");
  await sleep(50);
  assert.match(await evaluate("document.querySelector('.lux-count').textContent"), /481/);
  assert.equal(await evaluate("document.querySelector('.lux-search input').value"), '');
  await evaluate("document.querySelector('.lux-search input').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
  await sleep(40);
  assert.equal(await evaluate("!!document.querySelector('.lux-search-pop')"), false);

  await evaluate("document.querySelector('.lux-cat-btn').click()");
  await sleep(50);
  assert.ok(await evaluate("document.querySelectorAll('.lux-cat-opt').length > 5"));
  await evaluate("document.querySelector('.lux-cat-btn').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}))");
  await sleep(30);
  await evaluate("document.querySelector('.lux-cat-btn').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
  await sleep(50);
  assert.notEqual(await evaluate("document.querySelector('.lux-cat-val').textContent"), '全部分类');
  assert.equal(await evaluate("!!document.querySelector('.lux-cat-pop')"), false);
  const filteredCount = await evaluate("document.querySelectorAll('.lux-item').length");
  assert.ok(filteredCount > 0 && filteredCount < 481);
  await evaluate("document.querySelector('.lux-cat-btn').click()");
  await sleep(50);
  await evaluate("document.querySelector('.lux-cat-btn').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}))");
  await evaluate("document.querySelector('.lux-cat-btn').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
  await sleep(50);
  assert.equal(await evaluate("document.querySelector('.lux-cat-val').textContent"), '全部分类');
  assert.match(await evaluate("document.querySelector('.lux-count').textContent"), /481/);

  await evaluate("document.querySelector('.lux-search input').focus()");
  await sleep(30);
  await setQuery('液态');
  await sleep(50);
  assert.equal(await evaluate("document.querySelector('.lux-sug mark')?.textContent"), '液态');
  await setQuery('999');
  await sleep(50);
  assert.match(await evaluate("document.querySelector('.lux-sug')?.textContent || ''"), /安全测试/);
  await evaluate("document.querySelector('.lux-search input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
  await sleep(60);
  assert.match(await evaluate("document.querySelector('.lux-preview h2').textContent"), /安全测试/);
  assert.equal(await evaluate("!!document.querySelector('.lux-search-pop')"), false);

  let probeSession;
  for (let i = 0; i < 100; i++) {
   const iframes = (await send('Target.getTargets')).targetInfos.filter(t => t.type === 'iframe' && t.url === 'about:srcdoc');
   for (const t of iframes) {
    const session = (await send('Target.attachToTarget', {targetId: t.targetId, flatten: true})).sessionId;
    const v = await send('Runtime.evaluate', {expression: "document.body.innerText.includes('VISIBLE PROBE')", returnByValue: true}, session);
    if (v.result.value) { probeSession = session; break; }
   }
   if (probeSession) break;
   await sleep(50);
  }
  assert.ok(probeSession);
  const scriptCheck = await send('Runtime.evaluate', {expression: "({inlineRan:window.inlineRan,remoteRan:!!window.remoteRan})", returnByValue: true}, probeSession);
  assert.deepEqual(scriptCheck.result.value, {inlineRan: true, remoteRan: false});
  assert.equal(scriptHits, 0);
  const isolated = await send('Runtime.evaluate', {expression: "(()=>{let parentBlocked=false,storageBlocked=false;try{parent.document.body}catch(e){parentBlocked=e.name==='SecurityError'}try{localStorage.length}catch(e){storageBlocked=e.name==='SecurityError'}return {parentBlocked,storageBlocked,popup:window.open('about:blank')}})()", returnByValue: true}, probeSession);
  assert.equal(isolated.result.value.parentBlocked, true);
  assert.equal(isolated.result.value.storageBlocked, true);
  assert.equal(isolated.result.value.popup, null);
  const hostUrl = await evaluate('location.href');
  await send('Runtime.evaluate', {expression: "document.querySelector('a').click();document.querySelector('form').requestSubmit()"}, probeSession);
  assert.equal(await evaluate('location.href'), hostUrl);
  assert.equal(await evaluate('window.pwned || 0'), 0);
  for (let i = 0; i < 100 && !networkHits; i++) await sleep(50);
  assert.ok(networkHits > 0);

  const copiedState = await evaluate("(async()=>{document.querySelector('.lux-copy').click();await new Promise(r=>setTimeout(r,60));return {copied:window.copied,cls:document.querySelector('.lux-copy').className,label:document.querySelector('.lux-copy').textContent,toast:document.querySelector('.lux-toast')?.textContent||'',ok:!!document.querySelector('.lux-toast.is-ok')}})()");
  assert.equal(copiedState.copied, fixture.code);
  assert.match(copiedState.cls, /is-copied/);
  assert.match(copiedState.label, /已复制/);
  assert.match(copiedState.toast, /已复制源码/);
  assert.equal(copiedState.ok, true);

  await evaluate("document.querySelector('#lux-tab-source').click()");
  await sleep(50);
  const sourceState = await evaluate("(()=>({sourceHidden:document.querySelector('#lux-view-source').hidden,previewHidden:document.querySelector('#lux-view-preview').hidden,code:document.querySelector('#lux-view-source textarea').value,seg:document.querySelector('.lux-seg').style.getPropertyValue('--seg')}))()");
  assert.equal(sourceState.sourceHidden, false);
  assert.equal(sourceState.previewHidden, true);
  assert.equal(sourceState.code, fixture.code);
  assert.equal(sourceState.seg, '1');
  await evaluate("document.querySelector('#lux-tab-preview').click()");
  await sleep(50);
  assert.equal(await evaluate("document.querySelector('#lux-view-preview').hidden"), false); } finally {
  if (ws) ws.close();
  proc.kill();
  await once(proc, 'exit').catch(() => {});
  server.close();
  await rm(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
 }
});
