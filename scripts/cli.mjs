import {readFile} from 'node:fs/promises';
const {rows,tokens}=JSON.parse(await readFile(new URL('../lib/catalog.json',import.meta.url),'utf8'));
const [command='list',...rest]=process.argv.slice(2);
if (command==='list' || command==='search') { const q=rest.join(' ').toLowerCase(); for (const x of rows.filter(x=>JSON.stringify([x.id,x.cat,x.category,x.title,x.tags,x.summary,x.zh]).toLowerCase().includes(q))) console.log(`${x.id}\t${x.zh?.title || x.title}\t${x.zh?.summary || x.summary}`); }
else if(command==='get') { const x=rows.find(x=>x.id===rest[0]); if (!x) { console.error('未找到组件'); process.exitCode=1; } else console.log(x.code); }
else if(command==='tokens') { process.stdout.write(tokens); }
else { console.error('用法：node <CLI绝对路径> list | search 关键词 | get 编号 | tokens'); process.exitCode=1; }
