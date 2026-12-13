// Supabase Edge Function: read-only Discord interactions, fail closed.
const json=(data,status=200)=>Response.json(data,{status});
const reply=(content)=>json({type:4,data:{content:String(content).slice(0,1900),flags:64,allowed_mentions:{parse:[]}}});
const hex=(s)=>typeof s==='string'&&/^(?:[0-9a-f]{2})+$/i.test(s)?Uint8Array.from(s.match(/../g),x=>parseInt(x,16)):null;
async function verify(req,body){
 const key=hex(Deno.env.get('DISCORD_PUBLIC_KEY')),sig=hex(req.headers.get('x-signature-ed25519')),ts=req.headers.get('x-signature-timestamp');
 if(key?.length!==32||sig?.length!==64||!ts||!/^\d{10}$/.test(ts)||Math.abs(Date.now()/1000-Number(ts))>300)return false;
 try{const pub=await crypto.subtle.importKey('raw',key,{name:'Ed25519'},false,['verify']);return await crypto.subtle.verify('Ed25519',pub,sig,new TextEncoder().encode(ts+body));}catch{return false;}
}
async function rest(table,params){
 const url=Deno.env.get('SUPABASE_URL'),key=Deno.env.get('SUPABASE_ANON_KEY');
 if(!url||!key)throw Error('Missing read-only API config');
 const u=new URL('/rest/v1/'+table,url);for(const [k,v] of Object.entries(params))u.searchParams.set(k,v);
 const response=await fetch(u,{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(1800)});
 if(!response.ok)throw Error('Public API unavailable');return await response.json();
}
function fmt(v){const x=Number(v);return Number.isFinite(x)?x.toLocaleString('en-US'):'—';}
Deno.serve(async(req)=>{
 if(req.method!=='POST')return new Response('Method not allowed',{status:405});
 const len=Number(req.headers.get('content-length')||0);if(len>65536)return new Response('Too large',{status:413});
 const body=await req.text();if(body.length>65536)return new Response('Too large',{status:413});
 if(!await verify(req,body))return new Response('Invalid signature',{status:401});
 let x;try{x=JSON.parse(body);}catch{return json({error:'Invalid JSON'},400);}
 if(x.type===1)return json({type:1});
 if(x.type!==2||x.data?.name!=='arcane')return reply('Unknown command.');
 const sub=x.data.options?.[0],args=Object.fromEntries((sub?.options||[]).map(x=>[x.name,x.value]));
 const site='https://peruvian1.github.io/MSCW-Damage-Calculator/';
 try{
  if(sub?.name==='help')return reply('Arcane Lab: '+site+'\n/arcane stats — live public counts\n/arcane price world item — approved price observations');
  if(sub?.name==='stats'){const [a]=await rest('arcane_activity',{select:'*',limit:'1'});if(!a)return reply('No activity data available.');return reply('Arcane Lab | Public players: '+fmt(a.public_players)+' | Builds: '+fmt(a.public_builds)+' | Open listings: '+fmt(a.open_listings)+' | Approved reports: '+fmt(a.approved_reports)+'\n'+site);}
  if(sub?.name==='price'){const world=String(args.world||'').trim().slice(0,60),item=String(args.item||'').trim().slice(0,160);if(!world||!item)return reply('Enter exact world and item.');const rows=await rest('arcane_reports',{select:'value',status:'eq.approved',kind:'eq.price',world:'eq.'+world,subject:'eq.'+item,order:'created_at.desc',limit:'100'});const prices=rows.map(r=>Number(r.value)).filter(n=>Number.isFinite(n)&&n>0).sort((a,b)=>a-b);if(!prices.length)return reply('No approved observations for this world and item.');const i=Math.floor(prices.length/2),median=prices.length%2?prices[i]:(prices[i-1]+prices[i])/2;return reply('Approved observations: '+prices.length+' | Median: '+fmt(median)+' mesos | Range: '+fmt(prices[0])+'–'+fmt(prices[prices.length-1])+' mesos.\nReported prices, not confirmed sales. '+site);}
  return reply('Use /arcane help.');
 }catch{return reply('Public data temporarily unavailable. '+site);}
});
