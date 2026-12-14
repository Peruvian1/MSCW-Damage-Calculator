import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {sc53Dist,sc53Rank,sc53Panel,sc53State,state,render};')();
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10, x+' != '+y);
const groups=[{success:.3,destroy:.35,gain:5},{success:.6,destroy:0,gain:2},{success:1,destroy:0,gain:1}];
const x=a.sc53Dist(groups,[2,0,0],5);
near(x.destroyed,1-.65**2);near(x.survival,.65**2);near(x.prob,.65**2-.35**2);near(x.conditional,x.prob/x.survival);
near(a.sc53Dist(groups,[0,7,0],10).prob,.419904);
near(a.sc53Dist(groups,[0,0,7],7).prob,1);
assert.equal(a.sc53Dist(groups,[0,0,7],8).prob,0);
const lost=a.sc53Dist([{success:0,destroy:1,gain:5},...groups.slice(1)],[1,0,0],0);
assert.equal(lost.destroyed,1);assert.equal(lost.prob,0);assert.equal(lost.mean,null);assert.equal(lost.conditional,null);
const r=a.sc53Rank({slots:10,goal:10,p0:30,d0:35,risk:0});
assert.equal(r.strategies.length,66);assert.equal(r.eligible.length,11);
assert.ok(r.eligible.every(z=>z.destroyed===0));
for(const z of r.strategies){near(z.survival+z.destroyed,1);assert.ok(z.prob<=z.survival+1e-12);}
assert.throws(()=>a.sc53Rank({p0:80,d0:30}));
assert.equal(a.sc53Rank({slots:7,p0:0,d0:100,p1:0,d1:100,p2:0,d2:100,risk:0}).best,null);
assert.deepEqual(a.sc53Rank({}).best.counts,[0,7,0]);
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='scrolls';a.render();assert.ok(a.sc53Panel().includes(lang==='en'?'Advanced scroll simulator':'Simulador avanzado de scrolls'));}
console.log('Advanced scroll simulator regression checks passed');
