import { readFile, writeFile, mkdir } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const upstream = new URL('vendor/lucian-uxui-prompt-8749838ddc0987a0f7356ba9e2968fe419e7e06a/',root);
const rows = (await readFile(new URL('api/v1/en/catalog.tsv',upstream),'utf8')).trim().split('\n').slice(2).map(line => { const [id,cat,category,title,tags,shape,hash,summary] = line.split('\t'); return {id,cat,category,title,tags,shape,hash,summary}; });
const translations={};
for(const name of ['001-160','161-320','321-480']) {
 const part=JSON.parse(await readFile(new URL(`translations/${name}.json`,root),'utf8'));
 for(const [id,value] of Object.entries(part)) { if(translations[id]) throw Error(`Duplicate translation: ${id}`); translations[id]=value; }
}
for(const row of rows) if(!translations[row.id]?.title || !translations[row.id]?.summary) throw Error(`Missing translation: ${row.id}`);
if(Object.keys(translations).length!==rows.length) throw Error('Translation count mismatch');
const tokens=await readFile(new URL('api/v1/en/tokens.css',upstream),'utf8');
for (const row of rows) { row.zh=translations[row.id] || null; row.code=await readFile(new URL(`api/v1/en/e/${row.id}.txt`,upstream),'utf8'); }
await mkdir(new URL('lib/',root),{recursive:true});
await writeFile(new URL('lib/catalog.json',root),JSON.stringify({tokens,rows}));
const client=await readFile(new URL('src/client.js',root),'utf8');
await writeFile(new URL('lib/client.js',root),'window.__ModuleLoader__.load({id: \"dsh-lucian-uxui\", factory(require) { var module = {exports:{}}; var exports=module.exports; const DATA='+JSON.stringify({tokens,rows})+';\n'+client+'\nreturn module.exports; }});');
await writeFile(new URL('lib/index.js',root),await readFile(new URL('src/index.js',root)));
console.log(`Built ${rows.length} components; translated ${rows.filter(x=>x.zh).length}`);