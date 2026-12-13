import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {probabilities,probabilityFirstThree,aiChance,ciChanceN,compute,aiBounds,baseProfile,findMob,aiRoll,mulberry32,JOBS,getRecommendedMonsters,aiExpected};')();
const m=a.findMob('Red Drake');
for(const job of Object.keys(a.JOBS)){
 const p=a.baseProfile(job),r=a.compute(p,m),target={...m,hp:Math.max(1,Math.floor((r.low+r.high)*r.hits/2))},n=512;
 const full=a.probabilities(p,target,r,n);
 assert.deepEqual(full.slice(0,3),a.probabilityFirstThree(p,target,r,n));
 assert.equal(full[0],a.aiChance(p,target,r,n));
 assert.equal(full[1],a.ciChanceN(p,target,2,n));
 assert.ok(full.every((v,i)=>v>=0&&v<=1&&(!i||v>=full[i-1])));
 for(const crit of [0,50,100]){
  const q={...p,critOn:true,critRate:crit,critBonus:100},rr=a.compute(q,m),b=a.aiBounds(q,rr),rng=a.mulberry32(7);
  for(let j=0;j<256;j++){const d=a.aiRoll(q,rr,rng);assert.ok(d>=b.min&&d<=b.max,job);}
 }
}
const p=a.baseProfile('il'),r=a.compute(p,m),q={...p,otherM:1e6},big={...m,hp:100000},rr=a.compute(q,big);
assert.deepEqual(a.probabilities(q,big,rr,128),[0,1,1,1,1,1]);
assert.equal(a.aiExpected(q,big).casts,2);
const crit={...p,critOn:true,critRate:100,critBonus:100},cr=a.compute(crit,m);
assert.ok(a.aiBounds(crit,cr).min>a.aiBounds(p,r).min);
const inv={...m,tags:['invincible']};assert.deepEqual(a.probabilities(p,inv,a.compute(p,inv)),Array(6).fill(0));
const miss={...r,accuracy:0};assert.deepEqual(a.probabilities(p,m,miss),Array(6).fill(0));
assert.ok(a.getRecommendedMonsters({...p,recThreshold:0,skillPower:0}).length===0);
console.log('Formula consistency checks passed');
