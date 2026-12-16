import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {avCrop,avThreshold,avNormalizeOCR,avNumberLines,avDamage,avFarming,avItem,avCompare,avSnapshot,avWorkspace,avState,avMiniText,sc81Parse,prof,target,state,render};')();
const p=a.prof(),m=a.target();
assert.deepEqual(a.avCrop(1920,1080,10,20,30,40),{x:192,y:216,w:576,h:432});
assert.equal(a.avCrop(1920,1080,90,0,20,100),null);assert.equal(a.avCrop(1920,1080,'',0,50,50),null);
const pixels=new Uint8ClampedArray([0,0,0,255,0,0,0,255,255,255,255,255]);a.avThreshold(pixels,3,1);assert.deepEqual([...pixels],[255,255,255,255,255,255,255,255,0,0,0,255]);
assert.equal(a.sc81Parse(a.avNormalizeOCR('M A T K: +95 （83＋12）'),'weapon').values.weaponMagic,'95');
assert.deepEqual(a.avNumberLines('2400\n2500\n0'),[2400,2500,0]);assert.equal(a.avNumberLines('2400\nnoise'),null);assert.equal(a.avNumberLines('-1'),null);
assert.equal(a.avDamage(p,m,'2400\n2500\n0','hit').n,3);assert.equal(a.avDamage(p,m,'999999999','hit'),null);
const start={profile:'p',map:'Red Drake',at:1000,level:68,exp:1000,mesos:5000},end={...start,at:3601000,exp:1500,mesos:4500};assert.deepEqual(a.avFarming(start,end),{hours:1,exp:500,net:-500,expH:500,netH:-500});assert.equal(a.avFarming(start,{...end,level:69}),null);assert.equal(a.avFarming(start,{...end,profile:'other'}),null);
const item=a.avItem(p,'Weapon','Cromi',null,95);const before=JSON.stringify(p);assert.ok(a.avCompare(p,m,item).damage>0);assert.equal(JSON.stringify(p),before);assert.equal(a.avCompare(p,m,a.avItem(p,'Hat','Hat',0,3)),null);assert.equal(a.avItem(p,'Gloves','Gloves',null,null),null);
assert.ok(a.avSnapshot(p,m,'p',1000).build);assert.ok(a.avMiniText(p,m).includes(p.name));
for(const lang of ['en','es']){a.state.lang=lang;a.state.tab='scan';a.render();assert.ok(a.avWorkspace().includes('av-video'));}
assert.ok(/(?:9\.0|(?:10\.[0567]|12\.0|13\.0))\.0 Beta/.test(html));console.log('Arcane Vision 9.0 local regression checks passed');
