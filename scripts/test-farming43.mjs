import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const api=new Function(setup+js+'\nreturn {fa43Aggregate,fa43Panel,state,render,wState};')();
const a=api.fa43Aggregate([
 {map:'Red Drake',minutes:60,kills:60,exp:600,earned:120,spent:180},
 {map:' red drake ',minutes:30,kills:60,exp:600,earned:200,spent:20},
 {map:'Other',minutes:120,kills:30,exp:100,earned:0,spent:100},
 {map:'bad',minutes:0,kills:1,exp:1,earned:1,spent:1},
 {map:'bad',minutes:10,kills:1,exp:1,earned:-1,spent:0}
]);
assert.equal(a.total.count,3);
assert.equal(a.excluded,2);
assert.equal(a.total.hours,3.5);
assert.equal(a.maps.length,2);
assert.equal(a.maps[0].name,'Red Drake');
assert.equal(a.maps[0].expH,800);
assert.equal(a.maps[0].killsH,80);
assert.equal(a.maps[0].netH,80);
assert.equal(a.maps[1].netH,-50);
assert.equal(api.fa43Aggregate([]).total.expH,null);
assert.equal(api.fa43Aggregate(null).maps.length,0);
// Synthetic fixture must belong to the active character and have a valid session date.
const malicious={map:'<img onerror=1>',minutes:60,kills:0,exp:0,earned:0,spent:1,profile:api.state.current,date:'2020-01-01'};
api.wState().sessions=[malicious];
for(const lang of ['en','es']){
 api.state.lang=lang;api.state.tab='records';api.render();
 const panel=api.fa43Panel([malicious]);
 assert.ok(panel.includes('&lt;img'));
 assert.ok(!panel.includes('<img'));
 const otherPanel=api.fa43Panel([{...malicious,profile:'other-fixture'}]);
 assert.ok(!otherPanel.includes('&lt;img'));
 assert.ok(panel.includes(lang==='en'?'Historical farming performance':'Rendimiento histórico de farmeo'));
}
console.log('4.3 farming analytics: 17 checks passed');
