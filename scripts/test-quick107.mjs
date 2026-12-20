import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {g107Preview,g107PreviewHTML,g107Options,renderForm,prof,target,state,baseProfile,JOBS,compute};')();
for(const job of Object.keys(a.JOBS)){const p=a.baseProfile(job,'Test');const before=JSON.stringify(p);for(const kind of ['stat','attack']){const r=a.g107Preview(p,a.target(),kind,10);assert.ok(r);assert.equal(r.base,a.compute(p,a.target()).avgEffective);assert.equal(r.next,a.compute({...p,[r.key]:p[r.key]+10},a.target()).avgEffective);assert.equal(JSON.stringify(p),before);} }
for(const n of [0,-1,101,1.5,NaN,Infinity])assert.equal(a.g107Preview(a.prof(),a.target(),'stat',n),null);
assert.equal(a.g107Preview(a.prof(),a.target(),'unknown',10),null);
for(const lang of ['en','es']){a.state.lang=lang;const f=a.renderForm();for(const id of ['monsterSearch','select-skill','profileSelect','g107-details','g107-results','g107-preview'])assert.equal(f.split('id="'+id+'"').length,2);assert.ok(a.g107PreviewHTML(a.prof(),a.target(),'attack',10).includes('g107-bars'));}
assert.ok(html.includes('<title>Arcane Lab 15.0.0 Beta |'));console.log('10.7 quick simulator and all-class previews passed');
