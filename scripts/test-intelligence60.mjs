import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {in60Context,in60Analyze,in60Panel,sa58Analyze,sa58State,fi59State,pp46State,wState,baseProfile,findMob,allMobs,WORLD_DATA,aiOpts,state,render};')();
const maps=a.WORLD_DATA.maps;
const x={...a.in60Context(),p:a.baseProfile('il'),m:a.findMob('Red Drake'),c:{ap:5,sp:5,budget:100000,min:30},items:[{slot:'Gloves',name:'Test upgrade',stat:'otherM',delta:10,cost:100000}],opts:a.aiOpts({}),mapRaw:"Dangerous Valley II; Red Drake; 10; 10; 2; 0.7; 100\nWild Kargo's Area; Wild Kargo; 12; 10; 1; 0.7; 100",routeRaw:"70, 1000000",metric:'exp',mp:24,restore:300,price:100,hist:[{map:"Dangerous Valley II",minutes:30,kills:300,exp:60000,earned:30000,spent:20000}]};
const before=JSON.stringify(x),adv=a.sa58Analyze(x.p,x.m,x.items,x.c,x.opts,x.mobs,maps),y=a.in60Analyze(x,adv,maps);
assert.equal(y.action.kind,'gear');assert.equal(y.guaranteed,3);assert.equal(y.bestMap.map,"Wild Kargo's Area");assert.equal(y.route.rows.length,1);assert.ok(y.route.total>0);assert.equal(y.history.total.expH,120000);
assert.equal(y.mapError,'');assert.equal(y.routeError,'');assert.equal(JSON.stringify(x),before);
const net=a.in60Analyze({...x,metric:'net'},adv,maps);assert.equal(net.bestMap.map,'Dangerous Valley II');
const no=a.in60Analyze({...x,mapRaw:'',routeRaw:'',hist:[]},adv,maps);assert.equal(no.bestMap,null);assert.equal(no.route,null);assert.equal(no.history.total.count,0);assert.ok(no.shortlist);
const invalid=a.in60Analyze({...x,mapRaw:'invalid',routeRaw:'invalid'},adv,maps);assert.ok(invalid.mapError);assert.ok(invalid.routeError);assert.equal(invalid.action.kind,'gear');
let key=a.in60Context().fullKey;a.fi59State().raw=x.mapRaw;assert.notEqual(a.in60Context().fullKey,key);
key=a.in60Context().fullKey;a.pp46State().raw=x.routeRaw;assert.notEqual(a.in60Context().fullKey,key);
key=a.in60Context().fullKey;a.wState().sessions.push(x.hist[0]);assert.notEqual(a.in60Context().fullKey,key);
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='home';a.render();assert.ok(a.in60Panel().includes(lang==='en'?'Intelligence Center':'Centro de inteligencia'));}
console.log('Intelligence Center regression checks passed');
