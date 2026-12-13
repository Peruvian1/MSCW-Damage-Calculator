import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {cc47Compare,cc47Stats,cc47Panel,aiLog,baseProfile,findMob,state,render,aiConfig};')();
const p=a.baseProfile('assassin'),m=a.findMob('Red Drake'),before=JSON.stringify(p);
const x=a.cc47Compare(p,m,'100 200\n0 300\n600\nbad','cast');
assert.equal(x.observed.n,3);
assert.equal(x.observed.mean,400);
assert.equal(x.invalid,1);
assert.equal(x.model.n,8192);
assert.equal(x.bins.reduce((s,b)=>s+b.observed,0),3);
assert.equal(x.bins.reduce((s,b)=>s+b.model,0),8192);
assert.deepEqual(x,a.cc47Compare(p,m,'100 200\n0 300\n600\nbad','cast'));
const hit=a.cc47Compare(p,m,'0\n100\n200\n300','hit');
assert.equal(hit.observed.zero,.25);
assert.equal(hit.observed.median,150);
assert.equal(hit.bounds.max*2,x.bounds.max);
assert.ok(Math.abs(hit.model.mean*2/x.model.mean-1)<.02);
assert.equal(a.cc47Compare(p,m,'bad','hit').observed,null);
assert.equal(a.cc47Compare(p,m,'100','hit').ci,null);
assert.equal(a.aiLog(p,m,'100 200\n0 300\n600','cast').expected,x.model.mean);
assert.equal(JSON.stringify(p),before);
for(const lang of ['en','es']){
 a.state.lang=lang;a.state.tab='combatlog';a.aiConfig();a.state.intel.log='100\n200\n300';a.render();
 assert.ok(a.cc47Panel(p,m,a.state.intel.log,'cast').includes(lang==='en'?'Calibration diagnostics':'Diagnóstico de calibración'));
}
console.log('Combat calibration regression checks passed');
