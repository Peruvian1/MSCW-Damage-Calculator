import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {cb54Profile,cb54Compare,cb54Panel,baseProfile,findMob,wSharePayload,state,render,cmBuildPayload};')();
const p=a.baseProfile('il'),m=a.findMob('Red Drake'),original=JSON.stringify(p);
const b=(q,id,visibility='public')=>({id,title:id,visibility,build:JSON.parse(a.wSharePayload(q))});
const rows=[b(p,'baseline'),b({...p,otherM:p.otherM+20},'upgrade'),b({...p,otherM:1e5},'private','private'),{id:'invalid',visibility:'public',build:{format:'arcane-build-1',profile:{job:'il'}}},b(a.baseProfile('assassin'),'assassin'),b(p,'baseline')];
const x=a.cb54Compare(rows,p,m,{});
assert.deepEqual(x.rows.map(z=>z.id),['upgrade','baseline']);
assert.equal(x.skipped,1);
assert.ok(x.rows[0].delta>0);
assert.equal(x.rows[1].delta,0);
assert.equal(a.cb54Compare(rows,p,m,{job:'all'}).rows.length,3);
assert.equal(a.cb54Compare(rows,p,m,{query:'upgrade'}).rows.length,1);
assert.equal(a.cb54Compare(rows,p,m,{min:69}).rows.length,0);
assert.equal(a.cb54Compare(rows,p,m,{min:80,max:60}).rows.length,0);
assert.equal(a.cb54Profile({format:'arcane-build-1',profile:{job:'constructor'}}),null);
assert.equal(a.cb54Profile(b({...p,manualBonus:-20},'negative').build).manualBonus,-20);
assert.equal(a.cb54Profile(a.cmBuildPayload(p,{title:'Test',visibility:'public'},'uid','key').build).job,'il');
assert.equal(JSON.stringify(p),original);
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='cloudbuilds';a.render();assert.ok(a.cb54Panel().includes(lang==='en'?'Community Build Comparison':'Comparador de builds comunitarias'));}
console.log('Community builds regression checks passed');

// Synthetic, isolated PostgREST double. No OAuth, credit, or remote writes.
const sync=new Function(setup+js+`
return {cm145Write,cm145Save,cm145Review,cm145Changes,cmCfg,cmState,cmSetSession,cmLocalKey,cmBuildPayload,prof,state,
  generation:()=>cmGeneration,pending:()=>cm145Pending,notice:()=>cm145Notice,
  start(db){cmClient=db;cmStatus='ready';cmUser={id:'owner'};state.tab='cloudbuilds';cmState().title='My build';}
};`)();
const history=[];
let found=null,reply={data:[{id:'row',updated_at:'2026-12-19T10:00:00Z'}]};
const fake={from(table){
 assert.equal(table,'arcane_builds');
 const step={filters:{},action:'read'};
 const query={
  select(columns){step.columns=columns;if(step.action!=='read'){history.push(step);return Promise.resolve(reply);}return query;},
  update(values){step.action='update';step.values=values;return query;},
  insert(values){step.action='insert';step.values=values;return query;},
  eq(key,value){step.filters[key]=value;return query;},
  maybeSingle(){assert.equal(step.filters.owner_id,'owner');assert.ok(step.filters.client_key);return Promise.resolve({data:found});}
 };return query;
}};
sync.start(fake);
const act=action=>sync.cm145Save(action,fake,sync.cmCfg(),sync.generation());
const raw=JSON.stringify(sync.prof());
assert.equal(await act('save-build'),true);
assert.equal(history.length,1);assert.equal(history[0].action,'insert');
assert.equal(history[0].values.visibility,'private');
const entry={...history[0].values,id:'row',updated_at:'2026-12-19T10:00:00Z'};
found=entry;
assert.equal(await act('save-build'),false);assert.equal(sync.pending(),null);
assert.equal(history.length,1,'identical cloud copy skips writes');
found={...entry,title:'<img onerror=alert(1)>',build:structuredClone(entry.build)};
found.build.profile.int+=10;
assert.equal(await act('save-build'),false);
assert.ok(sync.pending());assert.equal(history.length,1);
assert.ok(sync.cm145Review().includes('&lt;img'));assert.ok(sync.cm145Review().includes('int'));
assert.equal(await act('cancel-sync'),false);assert.equal(sync.pending(),null);
await act('save-build');
sync.cmState().title='Changed after review';
await assert.rejects(act('replace-cloud'),/changed/);
assert.equal(history.length,1);
sync.cmState().title='My build';
await act('save-build');await act('copy-cloud');
assert.equal(Object.keys(sync.state.profiles).length,2);
assert.equal(JSON.stringify(sync.prof()),raw);assert.equal(history.length,1);
await act('save-build');
reply={data:[]};
await assert.rejects(act('replace-cloud'),/changed/);
assert.deepEqual(history.at(-1).filters,{owner_id:'owner',id:'row',client_key:entry.client_key,updated_at:entry.updated_at});
assert.deepEqual(Object.keys(history.at(-1).values).sort(),['build','title','visibility']);
assert.equal(sync.pending(),null);
await act('save-build');reply={data:[{id:'row',updated_at:'2026-12-19T10:02:00Z'}]};
assert.equal(await act('replace-cloud'),true);
assert.ok(sync.notice().includes('10:02:00Z'));
found=null;reply={error:{code:'23505'}};
await assert.rejects(act('save-build'),/changed/);
found=entry;found.title='Cloud changed';await act('save-build');assert.ok(sync.pending());
sync.cmSetSession(null);assert.equal(sync.pending(),null);assert.equal(sync.notice(),'');
assert.equal(JSON.stringify(sync.prof()),raw);
console.log('14.5 simulated account conflicts, concurrency and isolation passed');
