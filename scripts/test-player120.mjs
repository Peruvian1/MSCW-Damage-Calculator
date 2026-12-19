import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {g150Maps,g150OpenMap,g150MapLinks,g150Chance,wState,wCfg,g130Rank,g130Focus,g124Rank,g124Panel,g123Scenario,g123Rank,g123Panel,g122Activity,g122Dashboard,g120Goal,g120Progress,g120Advice,g120Comparison,g120Home,g120QuickNav,g120MissingHTML,g120Store,g120ActiveGoal,prof,target,state,render,compute,baseProfile,JOBS,activeGearFields,findMob,scanValues,sc81Missing};')();
const today='2026-12-14',goal=a.g120Goal('p','net',1000,'2026-12-10',today);
assert.ok(goal);assert.equal(a.g120Goal('p','net',0,today,today),null);assert.equal(a.g120Goal('p','net',1000,'2026-02-30',today),null);assert.equal(a.g120Goal('p','net',1000,'2026-12-15',today),null);assert.equal(a.g120Goal('p','minutes',1000001,today,today),null);assert.equal(a.g120Goal('p','exp','',today,today),null);
const rows=[{profile:'p',date:'2026-12-10',minutes:30,earned:800,spent:300,exp:1200},{profile:'p',date:'2026-12-14',minutes:60,earned:500,spent:100,exp:1800},{profile:'other',date:today,minutes:60,earned:100000,spent:0,exp:50000},{profile:'p',date:'2026-12-09',minutes:60,earned:100000,spent:0,exp:50000},{profile:'p',date:'2026-12-15',minutes:60,earned:100000,spent:0,exp:50000},{profile:'p',date:today,minutes:-1,earned:999999,spent:0,exp:999999}];
assert.deepEqual(a.g120Progress(goal,rows,today),{total:900,count:2,pct:90,remaining:100,complete:false});
assert.equal(a.g120Progress(a.g120Goal('p','exp',2000,'2026-12-10',today),rows,today).complete,true);
assert.equal(a.g120Progress(a.g120Goal('p','minutes',120,'2026-12-10',today),rows,today).total,90);
assert.equal(a.g120Progress(goal,[{profile:'p',date:today,minutes:1,earned:0,spent:500}],today).pct,-50);
const m=a.findMob('Red Drake');
for(const job of Object.keys(a.JOBS)){const p=a.baseProfile(job,'Test'),field=a.activeGearFields(p)[0][0],q={...p,[field]:p[field]+5},prior=JSON.stringify(p),r=a.compute(p,m);const comp=a.g120Comparison(p,q,m,'p','Test gear',1000,1000);assert.ok(comp,job);assert.equal(comp.base,r.avgEffective);assert.equal(comp.proposed,a.compute(q,m).avgEffective);assert.equal(comp.fields[0].key,field);assert.equal(JSON.stringify(p),prior);assert.equal(a.g120Comparison(p,p,m,'p','same',0,1000),null);assert.equal(a.g120Comparison(p,q,m,'p','bad price',-1,1000),null);assert.equal(a.g120Advice({...p,scanNeedsStar:true},m,r,[1,1]).key,'verify');assert.equal(a.g120Advice({...p,scanNeedsStar:false},m,{avgEffective:100},[.99,1]).key,'measure');assert.equal(a.g120Advice({...p,scanNeedsStar:false},m,{avgEffective:100},[.1,.99]).key,'upgrade');assert.equal(a.g120Advice({...p,scanNeedsStar:false},m,{avgEffective:100},[.1,.2]).key,'target');assert.equal(a.g120Advice({...p,scanNeedsStar:false},{...m,custom:true},{avgEffective:100},[1,1]).key,'validate');}
assert.ok(a.g120MissingHTML().includes('data-g120-field="int"'));
a.scanValues.int='400';assert.ok(!a.g120MissingHTML().includes('data-g120-field="int"'));
for(const lang of ['en','es']){a.state.lang=lang;for(const tab of ['home','scan','sim','gear','records']){a.state.tab=tab;a.render();}assert.ok(a.g120QuickNav().includes('aria-current="page"'));}
assert.ok(html.includes('15.0.0 Beta'));console.log('12.0 player experience regression passed');

const now=Date.parse('2026-12-14T12:00:00Z');
const activity=a.g122Activity([
 {profile:'p',date:'2026-12-08',minutes:30,exp:300,earned:100,spent:200},
 {profile:'p',date:'2026-12-14',minutes:90,exp:2100,earned:1000,spent:200},
 {profile:'p',date:'2026-12-07',minutes:60,exp:99999,earned:99999,spent:0},
 {profile:'p',date:'2026-12-15',minutes:60,exp:99999,earned:99999,spent:0},
 {profile:'other',date:'2026-12-14',minutes:60,exp:99999,earned:99999,spent:0},
 {profile:'p',date:'2026-12-14',minutes:0,exp:99999,earned:99999,spent:0},
 {profile:'p',date:'2026-12-14',minutes:60,exp:1,earned:1,spent:-1}
],'p',now);
assert.deepEqual(activity,{minutes:120,exp:2400,net:700,count:2,expHour:1200,netHour:350});
assert.equal(a.g122Activity([], 'p',now),null);
assert.equal(a.g122Activity([{profile:'p',date:'2026-12-14',minutes:60,exp:0,earned:0,spent:100}], 'p',now).netHour,-100);
assert.ok(a.g122Dashboard(a.prof(),a.target(),a.compute(a.prof(),a.target())).includes('g122-dashboard'));
console.log('12.2 dashboard activity regression passed');

for(const job of Object.keys(a.JOBS)){
 const p=a.baseProfile(job,'Gear experiments'),m=a.findMob('Red Drake'),before=JSON.stringify(p),rank=a.g123Rank(p,m);
 assert.ok(rank.length>0,job);assert.ok(rank.every((x,i)=>!i||rank[i-1].delta>=x.delta));
 for(const [k] of a.activeGearFields(p)){const x=a.g123Scenario(p,m,k,5);assert.ok(x,job+' '+k);assert.equal(x.next,a.compute({...p,[k]:Number(p[k])+5},m).avgEffective);assert.equal(x.to,x.from+5);}
 assert.equal(a.g123Scenario(p,m,'unknown',5),null);assert.equal(a.g123Scenario(p,m,rank[0].key,-5),null);assert.equal(JSON.stringify(p),before);
 assert.ok(a.g123Panel(p,m).includes('data-g123-step="5"'));
}
console.log('12.3 quick gear experiments regression passed');

for(const job of Object.keys(a.JOBS)){
 const p=a.baseProfile(job,'Budget'),m=a.findMob('Red Drake'),key=a.activeGearFields(p)[0][0],value=Number(p[key]),before=JSON.stringify(p);
 const offers=[{key,value:value+5,cost:1000},{key,value:value+5,cost:2000},{key,value:value+10,cost:4000}];
 const r=a.g124Rank(p,m,offers,2000);assert.ok(r,job);assert.equal(r.rows[0].index,1);assert.equal(r.rows[2].affordable,false);assert.equal(r.rows[0].damage,a.compute({...p,[key]:value+5},m).avgEffective);
 assert.equal(a.g124Rank(p,m,[{key,value:value+1,cost:''}],2000),null);assert.equal(a.g124Rank(p,m,offers,''),null);assert.equal(a.g124Rank(p,m,[{key:'invalid',value:1,cost:1}],1),null);
 assert.equal(JSON.stringify(p),before);assert.ok(a.g124Panel(p).includes('g124-budget'));
}
console.log('12.4 independent budget shortlist regression passed');

const g130Rows=[{m:{name:'A',exp:100},casts:1,killChance:.8},{m:{name:'B',exp:90},casts:1,killChance:1},{m:{name:'C',exp:300},casts:2,killChance:.9}];
assert.equal(a.g130Rank(g130Rows,1)[0].m.name,'B');assert.equal(a.g130Rank(g130Rows,2)[0].score,135);assert.equal(a.g130Rank(g130Rows,3).length,0);assert.equal(g130Rows[0].score,undefined);assert.ok(a.g130Focus(a.prof(),a.target(),a.compute(a.prof(),a.target())).includes('g130-ranks'));console.log('13.0 focused farming regression passed');

// 15.0 Synthetic, local-only samples. The map sessions belong to the current character.
const w15=a.wState(),p15=a.prof(),m15=a.findMob('Lupin');
p15.targetName=m15.name;p15.targetOverride=null;a.state.tab='home';
const kept15=JSON.stringify(p15),map15='Sleepy Dungeon III';
assert.deepEqual(a.g150Maps('Lupin').map(x=>x.name),[map15,'Sleepy Dungeon V']);
assert.equal(a.g150Maps('Invalid fixture').length,0);
assert.equal(a.g150MapLinks(m15).includes('EXP/h'),false);
const row15={map:map15,date:'2020-01-01',minutes:30,exp:40,kills:2,earned:0,spent:0};
w15.sessions=[{...row15,profile:'other',exp:9000},{...row15,profile:a.state.current}];
assert.ok(a.g150MapLinks(m15).includes('80 EXP/h · 30 min'));
assert.ok(!a.g150MapLinks({name:'Invalid fixture'}).includes('data-g150-map'));
assert.ok(!a.g150Chance('Unknown',undefined).includes('%'));
assert.ok(a.g150Chance('Known',.25).includes('width:25%'));
Object.assign(w15,{map:'Dangerous Valley II',mob:'Red Drake',zoneTop:8});
w15.zones[map15+'|Lupin']={zoneTop:3,players:2};
assert.equal(a.g150OpenMap('Dangerous Valley II'),false);
assert.equal(a.state.tab,'home');
assert.ok(a.g150OpenMap(map15));
assert.equal(a.state.tab,'world');
assert.equal(a.wCfg().map,map15);assert.equal(a.wCfg().mob,'Lupin');
assert.equal(a.wCfg().zoneTop,3);assert.equal(w15.zones['Dangerous Valley II|Red Drake'].zoneTop,8);
assert.equal(JSON.stringify(p15),kept15);
assert.equal(a.g150OpenMap(map15),false);
console.log('15.0 catalog links, profile isolation and saved zone restoration passed');
