import fs from 'node:fs';
const path=new URL('../index.html',import.meta.url);
const data=JSON.parse(fs.readFileSync(new URL('../data/patch-3.1.0.json',import.meta.url),'utf8'));
const marker=/\/\* BEGIN GENERATED PATCH DATA \*\/[\s\S]*?\/\* END GENERATED PATCH DATA \*\//;
const html=fs.readFileSync(path,'utf8');
if(!marker.test(html))throw Error('Patch data marker not found');
const block='/* BEGIN GENERATED PATCH DATA */\nconst PATCH_DATA='+JSON.stringify(data).replaceAll('<','\\u003c')+';\n/* END GENERATED PATCH DATA */';
const out=html.replace(marker,()=>block);
if(process.argv.includes('--check')){if(out!==html)throw Error('Embedded data out of sync');}else fs.writeFileSync(path,out);
