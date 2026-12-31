/* Reads the files in config/ and turns their words into the short names the game uses inside.
   Anything it does not understand is collected in PROBLEMS, and build.js stops and shows it. */
const PROBLEMS=[];
const translate=(file,table,words,extra,free)=>{const out={};for(const id in table){const o=table[id],r=out[id]={};
  for(const w in o){if(w==='model'&&Array.isArray(o[w])||w==='picture'&&Array.isArray(o[w])||w==='upstairs')continue;const t=words[w];if(!t)PROBLEMS.push(`${file}: "${id}" uses the word "${w}", which the game does not know`);else if(typeof t==='function')t(r,o[w],id);else r[t]=o[w]}
  for(const w of free?['name']:['name','price'])if(o[w]===undefined)PROBLEMS.push(`${file}: "${id}" needs a ${w}`);if(o.price<0||o.price!==undefined&&typeof o.price!=='number')PROBLEMS.push(`${file}: the price of "${id}" must be a number`);
  extra?.(r,o,id)}return out};
const same=(...l)=>Object.fromEntries(l.map(w=>[w,w])),oneOf=(file,list,name)=>(id,v)=>{if(!list.includes(v))PROBLEMS.push(`${file}: "${id}" has ${name} "${v}". Use one of: ${list.join(', ')}`)};
const BASIC={name:'n',price:'cost',stage:'st'},stageOk=(file)=>(r,o,id)=>{if(!(o.stage>=0&&o.stage<=6))PROBLEMS.push(`${file}: "${id}" needs a stage from 0 to 6`)};
const needModel=file=>(r,o,id)=>{stageOk(file)(r,o,id);if(!Array.isArray(o.model))PROBLEMS.push(`${file}: "${id}" needs a model`)};
const FLOOR=translate('structure.js, Floors',Floors,{...BASIC,top:'y',foundation:'base',coolerRooms:'air',text:'d'},needModel('structure.js, Floors'));
const WALL=translate('structure.js, Walls',Walls,{...BASIC,closesRoom:'seal',single:'one',text:'d',walkThrough:(r,v)=>{r.pass=1;r.gap=v},...same('seeThrough','opening','porch','corner','cornerColour')},needModel('structure.js, Walls'));
const ROOF=translate('structure.js, Roofs',Roofs,{...BASIC,solar:'sun',text:'d',...same('shape','edge','extras')},needModel('structure.js, Roofs'));
const LINE=translate('structure.js, Lines',Lines,{...BASIC,text:'d',...same('height','thickness','colour')},needModel('structure.js, Lines'));
const CATS=Groups;
const placeOk=oneOf('equipment.js',['indoors','outdoors','anywhere'],'place'),groupOk=oneOf('equipment.js',Object.keys(Groups),'group');
const ITEM=translate('equipment.js',Equipment,{...BASIC,group:(r,v,id)=>{groupOk(id,v);r.cat=v},size:(r,v,id)=>{if(!Array.isArray(v)||v.length!==3||v.some(n=>!(n>0))||v[0]%1||v[1]%1)PROBLEMS.push(`equipment.js: the size of "${id}" must be [width, depth, height], with whole metres for the first two`);else[r.w,r.d,r.h]=v},
  place:(r,v,id)=>{placeOk(id,v);if(v==='indoors')r.inn=1;if(v==='outdoors')r.out=1},text:'t',onCeiling:'top',onRoof:'deck',snap:'snap',grid:'kw',fuel:'fuel',backup:'back',solar:'sun',windPower:'wind',feeds:'pdu',reach:'r',cools:'cool',uses:'use',needsChiller:'chilled',chills:'chill',
  machine:(r,v,id)=>{const n=['','desk','rack','dense'].indexOf(v);r.mach=typeof v==='number'?v:n;if(!(r.mach>0&&r.mach<4))PROBLEMS.push(`equipment.js: "${id}" has machine "${v}". Use 'desk', 'rack' or 'dense'`)},slots:'max',ports:'port',fireSafety:'fire',camera:'cam',light:'lit',mood:'perk',
  ...same('screen','sign','stairs','lift','column','slim','riser','lamp','rotor','seats','green','collect','servers')},(r,o,id)=>{needModel('equipment.js')(r,o,id);if(r.w===undefined&&!PROBLEMS.length)PROBLEMS.push(`equipment.js: "${id}" needs a size`)});
const PWORDS={board:{socket:'sock',memorySlots:'ram',cardSlots:'gpu',fits:(r,v,id)=>{r.c=['','desk','rack','dense'].indexOf(v);if(r.c<1)PROBLEMS.push(`computers.js: "${id}" fits "${v}". Use 'desk', 'rack' or 'dense'`)}},cpu:{socket:'sock',speed:'p',watts:'w'},ram:{gigabytes:'gb'},gpu:{compute:'c',watts:'w',needsSpeed:'p',needsGigabytes:'gb',light:'light',server:'server'},disk:{speed:'s'},psu:{watts:'w'},cool:{removes:'w'},case:{airflow:'air',powerUse:'eco'},paste:{heatFlow:'k'},net:{bonus:'g'}};
const PART={};for(const k in Parts)if(!PWORDS[k])PROBLEMS.push(`computers.js: there is no part of a computer called "${k}"`);else PART[k]={n:Parts[k].name,o:translate('computers.js, '+k,Parts[k].options,{...BASIC,...PWORDS[k],look:'look'},stageOk('computers.js, '+k))};
for(const k in PWORDS)if(!Parts[k])PROBLEMS.push(`computers.js: "${k}" is missing`);
/* ---- lands and weather ---- */
const list=(file,table,words)=>{const o={};table.forEach((v,i)=>o[i]=v);return Object.values(translate(file,o,words,null,1))};
const drop=()=>{},SKY=translate('lands.js, Weather',Weather,{name:'n',sun:'sun',wind:'wind',cooling:'cool',clouds:'cov',rain:'wet',...same('lasts','fromStage','powerCut','message')},null,1);
const SITE=translate('lands.js, Lands',Lands,{...BASIC,cooling:'cool',sunshine:'sun',wind:'wind',text:'d',...Object.fromEntries(['weather','sky','soil','groundBrightness','grass','hills','trees','flowers','boulders','sea','snowfall','houses','houseRoofs','landmarks','card','watertower',...Object.keys(Landmarks)].map(w=>[w,drop]))},(r,o,id)=>{stageOk('lands.js')(r,o,id);
  for(const w of o.weather||[])if(!Weather[w])PROBLEMS.push(`lands.js: "${id}" has weather "${w}", which is not in the Weather list`);for(const w of o.landmarks||[])if(!Landmarks[w])PROBLEMS.push(`lands.js: "${id}" has landmark "${w}", which is not in the Landmarks list`);
  if(!['leaf','pine','rock'].includes(o.trees?.kind))PROBLEMS.push(`lands.js: the trees of "${id}" must be 'leaf', 'pine' or 'rock'`);if(!(o.weather?.length>1))PROBLEMS.push(`lands.js: "${id}" needs at least two kinds of weather`);if(o.hills?.colours?.length!==4||o.grass?.colours?.length!==3||!(o.houses?.length)||!o.sky||!o.card||!o.soil)PROBLEMS.push(`lands.js: "${id}" needs sky, soil, card, 3 grass colours, 4 hill colours and house colours`)});
const CLIMATE={},THEME={};for(const k in Lands){const o=Lands[k];CLIMATE[k]=o.weather;THEME[k]={g:o.grass?.colours,grass:o.grass?.amount,soil:o.soil,bright:o.groundBrightness??.6,top:o.sky?.top,hor:o.sky?.horizon,hill:o.hills?.colours,high:o.hills?.height??1,snow:o.hills?.snowFrom??2,tree:o.trees?.kind,n:o.trees?.count,sea:o.sea,flakes:o.snowfall,flowers:o.flowers,rocks:o.boulders||'#8b8b84'}}
if(!Lands[START_LAND])PROBLEMS.push(`lands.js: START_LAND is "${START_LAND}", which is not a land`);
/* ---- people ---- */
const STAFF=translate('people.js, Staff',Staff,{...BASIC,wage:'wage',most:'max',text:'d',...same('drone','shirt','trousers','picture','helmet','vest','coat','jobs','repairs')},(r,o,id)=>{stageOk('people.js, Staff')(r,o,id);if(!o.drone&&!o.jobs?.length)PROBLEMS.push(`people.js: "${id}" needs jobs`);for(const j of o.jobs||[]){if(!j.name||!j.doing||!(j.patrol||j.at?.length))PROBLEMS.push(`people.js: a job of "${id}" needs name, doing, and at (or patrol:1)`);if(!['check','fix','type','write','look','drink'].includes(j.move))PROBLEMS.push(`people.js: the job "${j.name}" of "${id}" has move "${j.move}". Use check, fix, type, write, look or drink`);for(const k of j.at||[])if(!Equipment[k])PROBLEMS.push(`people.js: the job "${j.name}" of "${id}" is at "${k}", which is not in equipment.js`)}});
const TRAIT=translate('people.js, Characters',Characters,{name:'n',text:'d'},null,1),NAMES=FirstNames,LAST=LastNames;
/* ---- company ---- */
const SIZE=list('company.js, ModelSizes',ModelSizes,{name:'n',needs:'min',work:'work',earns:'inc',uses:'use',dataPrice:'data'}),SKILL=Skills,DATA=list('company.js, DataKinds',DataKinds,{name:'n',quality:'q',price:'m',text:'d'}),TEST=list('company.js, Testing',Testing,{name:'n',work:'w',risk:'risk'});
const MOOD=translate('company.js, Personalities',Personalities,{name:'n',text:'d',says:drop},null,1),LINES=Object.fromEntries(Object.entries(Personalities).map(([k,o])=>[k,o.says]));
const RARE=Rarity,words=(t,a)=>n=>t.replace('{n}',Math.round(a*n*10)/10);
const CARDS=translate('company.js, Ideas',Ideas,{name:'n',rarity:(r,v,id)=>{r.r=Rarity.indexOf(v);if(r.r<0)PROBLEMS.push(`company.js: "${id}" has rarity "${v}"`)},amount:'amount',text:(r,v,id)=>{r.d=words(v,Ideas[id].amount)}},null,1);
const BRANCH=Branches,TECH=translate('company.js, Research',Research,{name:'n',price:'c',levels:'max',amount:'amount',needs:(r,v,id)=>{r.r=v;if(!Research[v])PROBLEMS.push(`company.js: "${id}" needs "${v}", which is not in Research`)},branch:(r,v,id)=>{r.b=Branches.indexOf(v);if(r.b<0)PROBLEMS.push(`company.js: "${id}" has branch "${v}"`)},text:(r,v,id)=>{r.d=v.replace('{n}',Research[id].amount)}});
const MILE=ServerMilestones,ORG=Customers,RIV=list('company.js, Rivals',Rivals,{name:'n',model:'m',skills:'s',strength:'p',text:'d'});
/* ---- the game ---- */
const PAINT=Paint,STAGES=Stages.map(s=>s.name),BONUS=Stages.slice(0,-1).map(s=>s.reward);
const JOINED={power:'tp',data:'td',water:'tw'};
const sitesHave=f=>Object.values(S.sites).some(l=>l.items.some(f)),RULES={own:v=>[].concat(v).every(k=>anyCnt(k)>0),room:v=>area()>=v,foundation:v=>base()>=v||area()>=v,walls:v=>Object.keys(L().wall).length>=v||area()>0,roof:v=>Object.keys(L().roof).length>=v||area()>0,
  doorAndRoom:v=>area()>=v&&Object.values(S.sites).some(l=>Object.values(l.wall).some(w=>WALL[w[0]].pass)),fitted:v=>sitesHave(i=>i.k===v&&i.n),working:v=>sitesHave(i=>i.k===v&&i.c>0),joined:v=>sitesHave(i=>i[JOINED[v]]),running:()=>C.T>0,compute:(v,d)=>(d.ever?S.peak:C.T)>=v,
  model:v=>S.best>ModelSizes.findIndex(m=>m.name===v),customers:v=>S.signed>=v,hired:v=>!!S.staff[v],people:v=>people().length>=v,sites:v=>Object.keys(S.sites).length>=v,lead:v=>Object.keys(SKILL).filter(leads).length>=v};
const goalDone=d=>()=>Object.keys(d).every(w=>w==='ever'||RULES[w](d[w],d));
const STEPS=Stages.slice(0,-1).map(s=>(s.goals||[]).map(g=>[g.text,goalDone(g.done)])),SHOWS={};
Stages.forEach((s,i)=>{if(i===Stages.length-1)return;if(!s.goals?.length)PROBLEMS.push(`game.js: the stage "${s.name}" needs goals`);for(const g of s.goals||[]){SHOWS[g.text]=g.show||[];for(const w in g.done){const v=g.done[w],bad=t=>PROBLEMS.push(`game.js: the goal "${g.text}" ${t}`);if(w!=='ever'&&!RULES[w])bad(`uses the rule "${w}", which the game does not know`);if(['own','fitted','working'].includes(w))for(const k of [].concat(v))if(!Equipment[k])bad(`needs "${k}", which is not in equipment.js`);if(w==='model'&&!ModelSizes.some(m=>m.name===v))bad(`needs the model "${v}", which is not in company.js`);if(w==='hired'&&!Staff[v])bad(`needs "${v}", who is not in people.js`);if(w==='joined'&&!JOINED[v])bad(`uses "${v}". Use 'power', 'data' or 'water'`)}
  for(const [t,k] of g.show||[]){const T={item:Equipment,wall:Walls,floor:Floors,roof:Roofs,line:Lines}[t];if(T&&!T[k])PROBLEMS.push(`game.js: the goal "${g.text}" points to "${k}", which does not exist`)}}});

/* ---- the look ---- */
const FAVS=Favourites.map(t=>t.split(' '));for(const [t,k] of FAVS)if(!({floor:Floors,wall:Walls,roof:Roofs,line:Lines,item:Equipment}[t]||{})[k])PROBLEMS.push(`look.js: Favourites has "${t} ${k}", which does not exist`);
for(const k in {...Look.colours,...Look.pins})if(!/^#[0-9a-f]{6}$/i.test(Look.colours[k]||Look.pins[k]))PROBLEMS.push(`look.js: the colour "${k}" must look like '#0d2347'`);
