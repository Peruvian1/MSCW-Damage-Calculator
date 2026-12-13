import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n').replace(/\nwInitShare\(\);\s*\nrender\(\);\s*$/,'\n');
const setup='const nodes=new Map();const document={documentElement:{},querySelectorAll(){return []},getElementById:k=>{if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},innerHTML:"",textContent:""});return nodes.get(k)},addEventListener(){}};const window={addEventListener(){},scrollTo(){}};const localStorage={getItem(){return null},setItem(){}};';
const a=new Function(setup+js+'\nreturn {pb48Rank,pb48Panel,si49Rank,si49Panel,ux50Recent,uxPrefs,uxHome,baseProfile,findMob,state,render,SKILLS,chSkillAt};')();
const p=a.baseProfile('il','Mage'),m=a.findMob('Red Drake'),profiles={il:p,assassin:a.baseProfile('assassin','Assassin'),bandit:a.baseProfile('bandit','Bandit'),cleric:a.baseProfile('cleric','Cleric')},before=JSON.stringify(profiles);
const c={size:3,sec:1,uptime:85,buff:10,spawn:100},x=a.pb48Rank(profiles,'il',m,c);
assert.equal(x.chosen.length,3);
assert.equal(x.chosen[0].id,'il');
assert.equal(new Set(x.chosen.map(z=>z.id)).size,3);
assert.ok(Math.abs(x.total-x.base*1.1)<1e-8);
assert.equal(x.kills,100);
assert.equal(x.exp,100*m.exp);
assert.equal(a.pb48Rank(profiles,'il',m,{...c,size:1}).chosen.length,1);
assert.equal(a.pb48Rank(profiles,'il',m,{...c,uptime:0}).time,null);
assert.equal(a.pb48Rank(profiles,'il',m,{...c,uptime:0}).exp,null);
assert.equal(JSON.stringify(profiles),before);
const q=a.chSkillAt(p,p.skill,10).q,original=JSON.stringify(q),s=a.si49Rank(q,m,5,1);
assert.equal(s.rows.length,5);
assert.equal(s.rows[0].level,11);
assert.equal(s.rows[4].extra,5);
assert.ok(s.rows.every(z=>z.gain/z.extra===z.perSP));
assert.ok(s.best&&s.best.gain>0);
assert.equal(a.si49Rank(p,m,5,1).rows.length,0);
assert.equal(a.si49Rank(q,m,0,1).rows.length,0);
assert.equal(JSON.stringify(q),original);
a.uxPrefs().recent50=['bad','home','farm','farm'];
assert.deepEqual(a.ux50Recent('party'),['party','farm']);
assert.deepEqual(a.ux50Recent('farm'),['farm','party']);
for(const tab of ['sim','gear','world','progression','skillprogress','combatlog'])a.ux50Recent(tab);
assert.equal(a.ux50Recent().length,6);
for(const lang of ['en','es']){
 a.state.lang=lang;for(const tab of ['party','skillprogress','home']){a.state.tab=tab;a.render();}
 assert.ok(a.uxHome().includes(lang==='en'?'Your next move':'Tu siguiente paso'));
 assert.ok(a.pb48Panel().includes('Party Builder'));
 assert.ok(a.si49Panel().includes(lang==='en'?'Skill investment intelligence':'Inteligencia de inversión SP'));
}
console.log('Party, Skill and Workspace regression tests passed');
