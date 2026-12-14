import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {sa58Analyze,sa58Panel,sa58Key,baseProfile,findMob,aiOpts,allMobs,WORLD_DATA,chSkillAt,state,render};')();
const p=a.baseProfile('il'),m=a.findMob('Red Drake'),opts=a.aiOpts({}),items=[{slot:'Gloves',name:'Test upgrade',stat:'otherM',delta:10,cost:100000},{slot:'Weapon',name:'Too expensive',stat:'otherM',delta:100,cost:1e7}];
const before=JSON.stringify([p,items]);const c={ap:5,sp:5,budget:100000,min:30};
const x=a.sa58Analyze(p,m,items,c,opts,a.allMobs(),a.WORLD_DATA.maps);
assert.equal(x.rows[0].kind,'gear');assert.equal(x.rows[0].detail.cost,100000);assert.equal(x.rows[1].kind,'ap');assert.equal(x.rows[1].detail.ap,5);
assert.equal(x.rows.some(y=>y.kind==='sp'),false);
assert.equal(x.farm.length,3);assert.ok(x.farm.every((y,i)=>y.exp>0&&(!i||y.exp<=x.farm[i-1].exp)));
assert.equal(JSON.stringify([p,items]),before);
assert.equal(a.sa58Analyze(p,m,items,{ap:0,sp:0,budget:0,min:200},opts,[],[]).rows.length,0);
const q=a.chSkillAt(p,p.skill,10).q;assert.equal(a.sa58Analyze(q,m,[],{ap:0,sp:5,budget:0},opts,[],[]).rows[0].detail.sp,5);
assert.notEqual(a.sa58Key(p,m,items,c,opts,[]),a.sa58Key(p,m,items,{...c,ap:6},opts,[]));
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='home';a.render();assert.ok(a.sa58Panel().includes(lang==='en'?'Smart Build Advisor':'Asesor inteligente de builds'));}
console.log('Smart Build Advisor regression checks passed');
