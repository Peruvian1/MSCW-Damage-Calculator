import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {ck62Aggregate,ck62Panel,state,render,setRows:r=>{cmReports=r}};')();
const base={status:'approved',world:'Windia',kind:'drop',subject:'Test item',target:'Red Drake',alias:'Test',evidence:'https://example.invalid/test',note:'<script>test</script>'};
const rows=[{...base,id:'1',value:2,sample_size:100},{...base,id:'2',value:'3',sample_size:200},{...base,id:'3',kind:'damage',subject:'Cold Beam',value:1800,sample_size:100},{...base,id:'4',kind:'damage',subject:'Cold Beam',value:2200,sample_size:10},{...base,id:'5',status:'pending',value:10,sample_size:10},{...base,id:'6',kind:'price',value:100,sample_size:1},{...base,id:'7',world:'Zenith',value:0,sample_size:100},{...base,id:'8',kind:'farming',subject:'I/L',target:'Dangerous Valley II',value:120000,sample_size:30},{...base,id:'9',value:101,sample_size:100},{...base,id:'1',value:99,sample_size:100},{...base,id:'10',value:null,sample_size:100}];
const before=JSON.stringify(rows),x=a.ck62Aggregate(rows),drop=x.groups.find(g=>g.kind==='drop'&&g.world==='Windia'),damage=x.groups.find(g=>g.kind==='damage');
assert.equal(x.eligible,6);assert.equal(x.invalid,3);assert.equal(x.groups.length,4);
assert.equal(drop.sample,300);assert.equal(drop.total,5);assert.equal(drop.estimate,5/300);assert.equal(damage.estimate,2000);assert.equal(damage.sample,110);
assert.equal(a.ck62Aggregate(rows,{kind:'drop',world:'Zenith'}).groups[0].estimate,0);
assert.equal(a.ck62Aggregate(rows,{query:'cold beam',min:50}).groups[0].estimate,1800);
assert.equal(a.ck62Aggregate(rows,{kind:'farming'}).groups[0].estimate,120000);
assert.equal(JSON.stringify(rows),before);
a.setRows(rows);for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='communityreports';a.render();const panel=a.ck62Panel();assert.equal((panel.match(/class="ck62-group"/g)||[]).length,4);assert.ok(!panel.includes('<script>test</script>'));assert.ok(panel.includes('https://example.invalid/test'));}
console.log('Community Knowledge regression checks passed');
