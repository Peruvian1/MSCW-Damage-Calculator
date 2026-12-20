import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {g105Decision,g105Home,g105GuideHTML,g105DemoHTML,g105ImportCard,render,state,prof,demo:v=>g105Demo=v};')();
assert.equal(a.g105Decision({count:0}),'upload');
assert.equal(a.g105Decision({count:3}),'read');
assert.equal(a.g105Decision({count:3,busy:true}),'wait');
assert.equal(a.g105Decision({count:3,tone:'error'}),'review');
assert.equal(a.g105Decision({count:3,missing:0}),'confirm');
assert.equal(a.g105Decision({count:3,missing:0,canApply:true}),'apply');
assert.equal(a.g105Decision({count:0,manual:true,missing:2}),'review');
assert.equal(a.g105Decision({count:0,manual:true,missing:0}),'confirm');
const before=JSON.stringify(a.state.profiles);
for(let i=0;i<4;i++){a.demo(i);assert.ok(a.g105DemoHTML().includes('DEMO '+(i+1)+'/4'));}
assert.equal(JSON.stringify(a.state.profiles),before);
for(const lang of ['en','es']){a.state.lang=lang;for(const tab of ['home','scan','sim']){a.state.tab=tab;a.render();}assert.ok(a.g105Home().includes('data-tab="scan"'));assert.ok(a.g105GuideHTML().includes('aria-current="step"'));}
assert.ok(html.includes('<title>Arcane Lab 15.0.0 Beta |'));console.log('Arcane Lab 10.5 guided experience checks passed');
