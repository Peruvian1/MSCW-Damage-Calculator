import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {vd61Preview,vd61Panel,vd61Copy,vd61Prefs,baseProfile,findMob,prof,state,wState,render};')();
const p=a.baseProfile('il'),m=a.findMob('Red Drake'),items=[{slot:'Weapon',name:'Test wand',stat:'otherM',delta:10,cost:100000},{slot:'Gloves',name:'Test gloves',stat:'glovesM',delta:6,cost:50000}];
const old=JSON.stringify(p),x=a.vd61Preview(p,m,items),y=a.vd61Preview(p,m,items,['Weapon']);
assert.equal(x.cost,150000);assert.equal(y.cost,50000);assert.ok(x.projected>y.projected&&y.projected>x.damage);assert.equal(x.q.otherM,p.otherM+10);assert.equal(y.q.otherM,p.otherM);
assert.equal(a.vd61Preview(p,m,items,['Weapon','Gloves']).delta,0);
const invalid=a.vd61Preview(p,m,[...items,items[0],{...items[0],slot:'bad'},{...items[0],stat:'bad'}]);
assert.equal(invalid.skipped,3);assert.equal(invalid.cost,x.cost);
assert.equal(JSON.stringify(p),old);
const current=a.prof(),prior=JSON.stringify(current);a.wState().items=items.map(z=>({...z,job:current.job,profile:a.state.current}));a.vd61Prefs().excluded=['Weapon'];
assert.equal(a.vd61Copy(),true);assert.equal(a.state.tab,'gear');assert.equal(a.state.gearDraft.otherM,current.otherM);assert.equal(a.state.gearDraft.glovesM,current.glovesM+6);assert.equal(a.state.gearPrice,'50000');assert.equal(JSON.stringify(current),prior);
a.vd61Prefs().excluded=['Weapon','Gloves'];assert.equal(a.vd61Copy(),false);
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='inventory';a.render();assert.equal((a.vd61Panel(p,m,items).match(/data-vd61-edit=/g)||[]).length,12);}
console.log('Visual Build Designer regression checks passed');
