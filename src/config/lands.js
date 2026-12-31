/* LANDS: the places you can build on, their weather and their scenery.
   To add a land, copy one from { to }, give it a new id, change what you like and run "node build.js". It appears under Company, Sites.
   Do not rename the ids that are already here (meadow, frost, pan, salt): saved games use them. */
const START_LAND='meadow';

const Lands={
meadow:{
  name:'Bare Acre', price:0, stage:0, text:'Mild weather and soft ground. Home.',
  cooling:1, sunshine:1, wind:1,                       /* 1 is normal, 2 is twice as much */
  weather:['clear','clear','clear','cloud','cloud','rain','rain','storm','heat'],   /* write one twice to make it twice as likely */
  sky:{top:'#3f86cf',horizon:'#d9e9ee'},
  soil:'#6a7d3c', groundBrightness:.6,
  grass:{colours:['#5f8a3a','#7da34a','#8fae55'],amount:1},
  hills:{colours:['#6d8c46','#4f6d48','#83877e','#eef1f2'],height:1,snowFrom:.92},   /* from the foot to the peak. snowFrom:2 means no snow */
  trees:{kind:'leaf',count:260},                       /* 'leaf', 'pine' or 'rock' */
  flowers:1, boulders:'#8b8b84',
  houses:['#efe6d2','#d8c3a0','#c9d3cf','#e2d5bd'],
  landmarks:['barn','silo','watertower'], watertower:'#7f9aa3',
  card:{sky:'#8fc3e6',hills:'#6d8c46',ground:'#5f8a3a',shape:'peaks'}},

frost:{
  name:'Frostline', price:90000, stage:3, text:'A frozen shore. Rooms almost cool themselves, but the sun is weak.',
  cooling:4, sunshine:.45, wind:1.2,
  weather:['clear','clear','cloud','snow','snow','snow','storm'],
  sky:{top:'#5b8fc0',horizon:'#e6eef2'},
  soil:'#dfe8ea', groundBrightness:1,
  grass:{colours:['#c9d6da','#e3ecee','#b4c4c9'],amount:.35},
  hills:{colours:['#cfdadd','#aebfc6','#93a5ae','#ffffff'],height:1,snowFrom:.3},
  trees:{kind:'pine',count:240}, boulders:'#8b8b84',
  sea:1, snowfall:1,
  houses:['#a93a2c','#c98a2c','#3d6a8a','#e9e6dc'], landmarks:[],
  card:{sky:'#b9d3e6',hills:'#dfe9ee',ground:'#c3d3da',shape:'peaks',snow:1}},

pan:{
  name:'Redpan', price:350000, stage:4, text:'A red desert. Solar nearly doubles, and heat is the enemy.',
  cooling:.25, sunshine:1.9, wind:.7,
  weather:['clear','clear','clear','heat','heat','cloud'],
  sky:{top:'#4a8fc9',horizon:'#f3dcc0'},
  soil:'#b9693f', groundBrightness:.82,
  grass:{colours:['#b98a4e','#c79a5a','#a87a44'],amount:.22},
  hills:{colours:['#b9643a','#a4522f','#c97c4d','#d99a6a'],height:.6,snowFrom:2},
  trees:{kind:'rock',count:150}, boulders:'#a5593a',
  houses:['#d9a878','#c98f62','#e0bf96','#b97a52'], houseRoofs:'#a4552f',
  landmarks:['watertower'], watertower:'#9d5a3a',
  card:{sky:'#8fc0e0',hills:'#b9643a',ground:'#c98f5a',shape:'tables'}},

salt:{
  name:'Saltmark', price:900000, stage:4, text:'A windy coast. Turbines make more than twice as much.',
  cooling:1.5, sunshine:.9, wind:2.2,
  weather:['clear','cloud','cloud','rain','rain','storm'],
  sky:{top:'#4d8fc4',horizon:'#dfe8ea'},
  soil:'#8c945a', groundBrightness:.6,
  grass:{colours:['#7f9a55','#a3ad6c','#6f8a50'],amount:.8},
  hills:{colours:['#7d8f5a','#6f7f62','#8f958c','#b9bdb6'],height:.3,snowFrom:2},
  trees:{kind:'leaf',count:70}, boulders:'#8b8b84',
  flowers:1, sea:1,
  houses:['#f2f0ea','#dfe6ea','#cfdad6','#f2e9d8'], landmarks:['barn','silo','lighthouse'],
  card:{sky:'#9cc6e0',hills:'#4d8296',ground:'#8c9f62',shape:'sea',lighthouse:1}}};

/* sun, wind and cooling multiply what the land gives. clouds goes from 0 to 1. rain is 0, 1 or 2 (heavy). lasts is in seconds */
const Weather={
clear:{name:'Clear', sun:1, wind:1, cooling:1, clouds:.1},
cloud:{name:'Cloudy', sun:.6, wind:1.15, cooling:1.1, clouds:.55},
rain:{name:'Rain', sun:.35, wind:1.3, cooling:1.3, clouds:.85, rain:1},
storm:{name:'Storm', sun:.15, wind:1.9, cooling:1.4, clouds:1, rain:2, lasts:[45,70], fromStage:2, powerCut:1, message:'A storm is coming in. Turbines will love it, the grid will not'},
heat:{name:'Heatwave', sun:1.15, wind:.6, cooling:.55, clouds:0, message:'A heatwave. Rooms are harder to cool'},
snow:{name:'Snow', sun:.4, wind:1.1, cooling:1.5, clouds:.8}};

/* The village round your land. at is [x,z] in metres from the middle. Your land reaches 40 m each way, and the road runs along z=60 */
const Houses=[
{at:[-30,78], turn:.1, size:[9,7], height:5.4},
{at:[-54,74], turn:-.25, size:[8,6.5], height:3.2},
{at:[24,79], turn:-.08, size:[10,7], height:5.4},
{at:[48,75], turn:.2, size:[8,7], height:3.2},
{at:[74,80], turn:-.3, size:[9,7], height:5.4},
{at:[-84,79], turn:.2, size:[9,7], height:3.2},
{at:[-70,20], turn:1.45, size:[9,7], height:5.4},
{at:[72,-8], turn:-1.5, size:[9,7], height:3.2}];
const HOUSE_DOORS=['#2f5d62','#8a3a2a','#c08a2c','#33476a'],HOUSE_ROOFS='#7b6a62';

/* Things that stand in some lands. A land lists the ones it wants. In a model, 'land' takes the colour the land gives under the same name */
const Landmarks={
barn:{at:[-78,48], barn:{turn:1.2,size:[15,10],height:5,colour:'#9c3b2c'}},
silo:{at:[-66,40], model:[
  ['steel',tube(1.9,1.9,8.5,0,-1),tube(.3,1.95,1.5,0,7.5),...repeat(5,i=>ring(1.92,.05,0,1+i*1.5,0,Math.PI/2))]]},
lighthouse:{at:[56,-46], model:[
  ['white',tube(1.7,2.6,11,0,-1,0,'',24),tube(1.2,1.2,1.8,0,11,0,'',16)],
  ['#b3402c',tube(2.2,2.42,2.2,0,2.4,0,'',24),tube(1.86,2.04,2.2,0,7,0,'',24),tube(.1,1.5,1.2,0,12.8,0,'',16)],
  ['lamp',tube(.7,.7,1.2,0,11.3)]]},
watertower:{at:[66,36], model:[
  ['steel',...[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]].map(([x,z])=>box(.16,9,.16,x,-1,z)),...repeat(3,i=>box(3.3,.08,.08,0,1.5+i*2.6,1.6)),...repeat(3,i=>box(.08,.08,3.3,1.6,1.5+i*2.6))],
  ['land',tube(2.5,2.5,3.2,0,8),tube(.2,2.7,1.3,0,11.2)]]}};
