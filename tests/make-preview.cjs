const fs = require('fs');
const data = JSON.parse(fs.readFileSync('lib/catalog.json', 'utf8'));
const client = fs.readFileSync('src/client.js', 'utf8');
const shim = [
 'let states=[],cursor=0,refs=[],refCursor=0;',
 'const mockReact={',
 "useState(v){const i=cursor++;if(!(i in states))states[i]=v;return [states[i],x=>{states[i]=typeof x==='function'?x(states[i]):x;render()}]},",
 'useRef(v){const i=refCursor++;if(!(i in refs))refs[i]={current:v};return refs[i]},',
 "createElement(tag,props,...children){if(typeof tag==='function')return tag(props||{});const svg=/^(svg|path|circle|rect|line)$/.test(tag);const n=svg?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag);for(const [k,v] of Object.entries(props||{})){if(k==='key'||k==='ref'||v==null)continue;if(k==='hidden'){n.hidden=!!v;continue}if(k==='style'&&typeof v==='object'){for(const [sk,sv] of Object.entries(v)){if(sk.startsWith('--'))n.style.setProperty(sk,String(sv));else n.style[sk]=sv}continue}if(k.startsWith('on')){const e=k==='onBlur'?'focusout':k==='onFocus'?'focusin':k.slice(2).toLowerCase();n.addEventListener(e,v);continue}if(k==='className'){if(svg)n.setAttribute('class',v);else n.className=v;continue}if(k==='srcDoc'){n.srcdoc=v;continue}if(k==='value'){n.value=v;continue}if(k.startsWith('aria-')||k.startsWith('data-')){n.setAttribute(k,String(v));continue}if(v===false)continue;let a=k;if(svg)a=k==='viewBox'?'viewBox':k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());n.setAttribute(a,v)}for(const c of children.flat(Infinity)){if(c==null||c===false)continue;n.append(c instanceof Node?c:document.createTextNode(c))}return n}",
 '};',
 "let mountedPanel;function render(){cursor=0;refCursor=0;document.querySelector('#root').replaceChildren(mountedPanel())}",
 'Object.defineProperty(navigator,"clipboard",{value:{writeText:async x=>{window.copied=x}}});',
 'const DATA=' + JSON.stringify(data) + ';',
 'const module={exports:{}};const require=()=>mockReact;' + client + " module.exports.apply({inject:(deps,fn)=>fn({slots:{inject:(n,f)=>f(),register:(spec,component)=>{if(spec.name==='main')mountedPanel=component;return ()=>{}}}})});render();"
].join(String.fromCharCode(10));
const html = '<!doctype html><html lang="zh"><meta charset="utf-8"><title>Lucian 组件库预览</title><style>html,body,#root{height:100%;margin:0}</style><div id="root"></div><script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + Buffer.from(shim).toString('base64') + '"), c=>c.charCodeAt(0))))</script></html>';
fs.writeFileSync('tests/preview.html', html);
console.log('preview bytes', Buffer.byteLength(html));
