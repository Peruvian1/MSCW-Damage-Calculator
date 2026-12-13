// Node 20+. Registers only the Arcane command in the selected test guild.
const {DISCORD_BOT_TOKEN,DISCORD_APPLICATION_ID,DISCORD_GUILD_ID}=process.env;
if(!DISCORD_BOT_TOKEN||!/^\d{17,22}$/.test(DISCORD_APPLICATION_ID||'')||!/^\d{17,22}$/.test(DISCORD_GUILD_ID||''))throw Error('Set DISCORD_BOT_TOKEN, DISCORD_APPLICATION_ID, DISCORD_GUILD_ID locally.');
const cmd={name:'arcane',description:'Arcane Lab community queries',type:1,options:[
 {type:1,name:'help',description:'Open Arcane Lab and list commands'},
 {type:1,name:'stats',description:'Public community counts'},
 {type:1,name:'price',description:'Approved reported price observations',options:[{type:3,name:'world',description:'Exact world',required:true,max_length:60},{type:3,name:'item',description:'Exact item',required:true,max_length:160}]}
]};
const r=await fetch('https://discord.com/api/v10/applications/'+DISCORD_APPLICATION_ID+'/guilds/'+DISCORD_GUILD_ID+'/commands',{method:'POST',headers:{Authorization:'Bot '+DISCORD_BOT_TOKEN,'Content-Type':'application/json'},body:JSON.stringify(cmd)});
if(!r.ok)throw Error('Discord registration failed (HTTP '+r.status+').');
console.log('Registered /arcane in selected guild.');
