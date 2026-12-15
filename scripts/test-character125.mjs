import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {g125Compare,g125HTML,g125Panel,baseProfile,JOBS,findMob,compute,state};')();
const m=a.findMob('Red Drake');
for(const job of Object.keys(a.JOBS)){
 const p=a.baseProfile(job,'A'),q=a.baseProfile(job,'B'),profiles={a:p,b:q},before=JSON.stringify(profiles);
 const r=a.g125Compare(profiles,['a','b'],m);assert.ok(r,job);assert.equal(r.rows[0].damage,a.compute(p,m).avgEffective);assert.equal(r.delta,0);
 assert.equal(a.g125Compare(profiles,['a','a'],m),null);assert.equal(a.g125Compare(profiles,['a','missing'],m),null);
 assert.equal(JSON.stringify(profiles),before);assert.ok(a.g125HTML(r).includes('Damage')||a.g125HTML(r).includes('damage'));
 q.scanNeedsStar=true;assert.equal(a.g125Compare(profiles,['a','b'],m).rows[1].chances,null);
}
const before=a.state.profiles,cur=a.state.current;a.state.profiles={a:a.baseProfile(Object.keys(a.JOBS)[0],'A'),b:a.baseProfile(Object.keys(a.JOBS)[1],'B')};a.state.current='a';assert.ok(a.g125Panel().includes('data-g125-run'));a.state.profiles=before;a.state.current=cur;
console.log('12.5 saved character comparison regression passed');