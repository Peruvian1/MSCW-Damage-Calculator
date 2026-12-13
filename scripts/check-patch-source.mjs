// Detect changelog link changes for human review. Does not mutate data.
import assert from 'node:assert/strict';
const SOURCE='https://ms-classic.com/changelog';
const KNOWN='v3-0-0-dec-8';
export function entries(html){
 const re=/href\s*=\s*["'](?:https:\/\/ms-classic\.com)?\/changelog\/(v\d+(?:-\d+){2}-[a-z0-9-]+)\/?["']/gi;
 return [...new Set([...html.matchAll(re)].map(m=>m[1].toLowerCase()))];
}
if(process.argv.includes('--test')){
 assert.deepEqual(entries('<a href="/changelog/v3-0-0-dec-8">current</a><a href="/changelog/v3-1-0-jan-5">new</a>'),['v3-0-0-dec-8','v3-1-0-jan-5']);
 console.log('Source detector fixture passed.');
}else{
 const res=await fetch(SOURCE,{signal:AbortSignal.timeout(15000),headers:{'User-Agent':'ArcaneLab-PatchCheck/1.0'}});
 if(!res.ok)throw Error('Source unavailable: '+res.status);
 const list=entries(await res.text());
 if(!list.length||!list.includes(KNOWN))throw Error('Source layout or baseline changed; review manually.');
 const version=x=>x.match(/^v(\d+)-(\d+)-(\d+)/).slice(1).map(Number);
 const cmp=(a,b)=>{const x=version(a),y=version(b);for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]-y[i];return 0;};
 const candidates=list.filter(x=>cmp(x,KNOWN)>0);
 if(candidates.length){console.log('Potential newer patches (manual verification required):',candidates.map(x=>SOURCE+'/'+x));process.exitCode=2;}else console.log('No newer semantic-version link detected on this source. This is not proof that no patch exists.');
}
