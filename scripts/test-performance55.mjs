import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {baseProfile,findMob,compute,probabilities,allMobs,state,JOBS,perf55Stats,perf55ProbabilityCache,perf55ProbabilityRaw,aiRoll,aiBounds,mulberry32,hash};')();
function reference(p,m,r,count,n){
 const out=Array(count).fill(0),seed=a.hash('arcane-prob51:'+m.name+':'+p.skill),b=a.aiBounds(p,r);
 if(!(m.hp>0)||!(r.high>0)||!(r.accuracy>0))return out;
 for(let t=0;t<n;t++){const rand=a.mulberry32((seed+Math.imul(t+1,0x9e3779b1))>>>0);let dmg=0;for(let k=0;k<count;k++){dmg+=a.aiRoll(p,r,rand);if(dmg>=m.hp)out[k]++;}}
 return out.map((v,i)=>b.min*(i+1)>=m.hp?1:b.max*(i+1)<m.hp?0:v/n);
}
for(const job of Object.keys(a.JOBS)){const p=a.baseProfile(job);for(const hp of [1,2000,5184,100000]){const m={...a.findMob('Red Drake'),hp},r=a.compute(p,m);assert.deepEqual(a.probabilities(p,m,r,128),reference(p,m,r,6,128));}}
const p=a.baseProfile('assassin'),m=a.findMob('Red Drake'),r=a.compute(p,m);
a.perf55ProbabilityCache.clear();const x=a.probabilities(p,m,r,128),hits=a.perf55Stats.hits;
const expected=x.slice();x[0]=999;assert.deepEqual(a.probabilities(p,m,r,128),expected);assert.equal(a.perf55Stats.hits,hits+1);
const misses=a.perf55Stats.misses;a.probabilities(p,{...m,hp:m.hp+1},r,128);a.probabilities(p,m,r,129);a.probabilities({...p,critOn:true},m,r,128);assert.equal(a.perf55Stats.misses,misses+3);
for(let i=0;i<520;i++)a.probabilities(p,{...m,hp:i+1},r,1);
assert.equal(a.perf55ProbabilityCache.size,512);assert.ok(a.perf55Stats.evictions>0);
const count=a.allMobs().length;a.state.customMobs.push({...m,name:'Test custom',hp:123});assert.equal(a.findMob('TEST CUSTOM').hp,123);assert.equal(a.allMobs().length,count+1);
a.state.customMobs[0].hp=456;assert.equal(a.findMob('Test custom').hp,456);a.allMobs().pop();assert.equal(a.allMobs().length,count+1);
a.state.customMobs=[];assert.equal(a.findMob('Test custom'),undefined);
console.log('Performance regression checks passed');

// Bound the local player UI, excluding optional OCR libraries loaded on demand.
const {gzipSync}=await import('node:zlib');
const shell=['index.html','assets/ux-4.1.css','assets/visual-4.2.css'].map(name=>fs.readFileSync(new URL('../'+name,import.meta.url)));
const bytes=shell.reduce((n,file)=>n+file.length,0),gz=shell.reduce((n,file)=>n+gzipSync(file).length,0);
assert.ok(bytes<=850*1024,'Player shell exceeds 850 KiB raw: '+bytes);
assert.ok(gz<=240*1024,'Player shell exceeds 240 KiB gzip: '+gz);
console.log('15.0 player shell budget passed',bytes,'bytes,',gz,'gzip bytes');
