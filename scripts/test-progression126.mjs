import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const a=new Function("const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:\"\",textContent:\"\"});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};"+js+'\nreturn {g126Plan,g126HTML,baseProfile,JOBS,findMob,g142Preview,g142Panel,compute};')();
const now=Date.parse('2026-12-15T12:00:00Z'),m=a.findMob('Red Drake');for(const job of Object.keys(a.JOBS)){const p=a.baseProfile(job,'Test'),rows=[{profile:'a',date:'2026-12-15',minutes:60,exp:1000,earned:100,spent:300},{profile:'b',date:'2026-12-15',minutes:60,exp:999999,earned:0,spent:0}],before=JSON.stringify([p,rows]);const x=a.g126Plan(p,m,rows,'a',100,2000,now);assert.equal(x.hours,2);assert.equal(x.projected,-300);assert.equal(x.activity.count,1);assert.equal(a.g126Plan(p,m,[],'a',0,2000,now).hours,null);assert.equal(a.g126Plan(p,m,rows,'a',-1,2000,now),null);assert.equal(JSON.stringify([p,rows]),before);assert.ok(a.g126HTML(x).includes('data-tab'));}
console.log('12.6 progression regression passed');
// Preview point allocations for a synthetic character without changing saved stats.
for(const job of Object.keys(a.JOBS)){
 const p=a.baseProfile(job),raw=JSON.stringify(p);
 const preview=a.g142Preview(p,m,3,2,0);
 assert.equal(preview.current.damage,a.compute(p,m).avgEffective);
 assert.equal(preview.ap,5);assert.ok(preview.after.one<=preview.after.two);
 assert.equal(a.g142Preview(p,m,0,0,1),null,'skill already at maximum');
 assert.equal(JSON.stringify(p),raw);
}
const mage={...a.baseProfile('il'),skillLevel:28,skillPower:777};
const inc=a.g142Preview(mage,m,1,1,2);
assert.equal(inc.after.level,30);assert.equal(mage.skillPower,777);
assert.deepEqual(a.g142Preview(mage,m,0,0,0).after,inc.current);
for(const args of [[-1,0,0],[0,1.1,0],[500,1,0],[0,0,3],[NaN,0,0]])assert.equal(a.g142Preview(mage,m,...args),null);
assert.equal(a.g142Preview({...a.baseProfile('bandit'),skill:'stab',skillLevel:2},m,1,0,1),null);
assert.equal(a.g142Preview({...mage,scanNeedsStar:true},m,1,0,0),null);
console.log('14.2 AP and SP previews passed');
