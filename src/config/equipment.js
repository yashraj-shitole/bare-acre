/* EQUIPMENT: everything you can place inside a room or in the yard.
   Copy an entry, give it a new id, change what you like and run "node build.js". See HOW-TO-CHANGE-THE-GAME.md for every word used here.
   size is [width, depth, height] in metres. place is 'indoors', 'outdoors' or 'anywhere'. Power is in kW. */

const Groups={build:'Structure', high:'Upper floors', power:'Power', cool:'Cooling', compute:'Computers', net:'Network', util:'Trays and pipes', safe:'Safety', decor:'Interior', yard:'Yard'};

const trunk=tube(.09,.17,2.4,0,0,0,'',9), crown=leaves([[0,3.1,0,1.05],[.75,2.65,.25,.75],[-.68,2.75,-.3,.72],[.1,2.5,-.75,.66],[-.2,2.55,.72,.66],[.2,3.75,.1,.62]],26,.42);

const Equipment={
/* ---------- Power ---------- */
meter:{
  name:'Grid connection', group:'power', price:300, stage:0, size:[1,1,1.5], place:'anywhere',
  grid:8,
  text:'Brings 8 kW from the street.',
  model:[
    ['concrete',box(.8,.14,.6)],
    ['steel',rounded(.6,1.2,.4,.04,0,.14)],
    ['white',tube(.13,.13,.05,0,1.05,.21,'z')],
    ['black',box(.02,.1,.01,.02,1.05,.24)],
    ['orange',box(.36,.2,.01,0,.5,.205)],
    ['led',box(.05,.05,.02,.2,1.2,.2)]]},

board:{
  name:'Power board', group:'power', price:180, stage:0, size:[1,1,1.6], place:'indoors',
  feeds:12, reach:14,
  text:'Feeds machines within 14 m, up to 12 kW.',
  model:[
    ['steel',rounded(.74,1.5,.34,.03,0,.05,-.25)],
    ['dark',box(.6,.9,.02,0,.45,-.07)],
    ['white',...repeat(12,i=>box(.07,.13,.04,-.2+(i%4)*.13,.55+(i/4|0)*.25,-.05))],
    ['orange',box(.3,.14,.02,0,1.38,-.075)],
    ['led',box(.05,.05,.02,.25,1.42,-.07)]]},

gen:{
  name:'Generator', group:'power', price:1400, stage:1, size:[2,1,1.3], place:'outdoors',
  grid:20, fuel:.4, backup:20, onRoof:1,
  text:'20 kW, and runs in a power cut. Fuel costs money.',
  model:[
    ['paint',rounded(1.86,1,.84,.06,0,.2)],
    ['black',box(1.7,.2,.7),...repeat(7,i=>box(.55,.03,.02,-.5,.45+i*.09,.43)),...repeat(7,i=>box(.03,.7,.02,.3+i*.08,.35,.43))],
    ['steel',tube(.05,.05,.4,.6,1.15,-.2)],
    ['led',box(.08,.05,.02,-.1,1,.43)]]},

solar:{
  name:'Solar panel', group:'power', price:1100, stage:1, size:[2,2,1.4], place:'outdoors',
  solar:6, onRoof:1,
  text:'Up to 6 kW in full sun, free to run.',
  model:[
    ['pv',tilted(.42,.85,box(1.9,.05,1.86))],
    ['steel',tilted(.42,.85,box(1.96,.04,1.92,0,-.03,0)),box(.06,.5,.06,-.7,0,.7),box(.06,.5,.06,.7,0,.7),box(.06,1.18,.06,-.7,0,-.7),box(.06,1.18,.06,.7,0,-.7)],
    ['concrete',box(.3,.1,1.8,-.7),box(.3,.1,1.8,.7)]]},

trafo:{
  name:'Transformer', group:'power', price:6000, stage:2, size:[2,2,1.9], place:'outdoors',
  grid:150,
  text:'Brings 150 kW from the grid.',
  model:[
    ['concrete',box(1.9,.14,1.9)],
    ['paint',rounded(1.2,1.2,.9,.05,0,.14)],
    ['steel',...repeat(9,i=>box(.03,.95,.3,-.48+i*.12,.25,.6)),...repeat(9,i=>box(.03,.95,.3,-.48+i*.12,.25,-.6))],
    ['white',...repeat(3,i=>tube(.05,.09,.42,-.35+i*.35,1.34,0))],
    ['copper',...repeat(3,i=>tube(.03,.03,.12,-.35+i*.35,1.74,0))],
    ['led',box(.06,.06,.02,.4,1.15,.46)]]},

cab:{
  name:'Distribution cabinet', group:'power', price:2200, stage:2, size:[1,1,2], place:'indoors',
  feeds:200, reach:18,
  text:'Feeds machines within 18 m, up to 200 kW.',
  model:[
    ['paint',rounded(.88,1.95,.7,.03)],
    ['dark',box(.012,1.7,.01,0,.12,.36),box(.5,.35,.012,0,1.4,.355)],
    ['steel',box(.04,.2,.05,.07,.95,.37)],
    ['orange',box(.16,.14,.012,-.25,.95,.356)],
    ['led',...repeat(4,i=>box(.05,.05,.02,-.15+i*.1,1.55,.362))]]},

ups:{
  name:'Battery bank', group:'power', price:3500, stage:3, size:[2,1,2], place:'indoors',
  backup:250,
  text:'Carries 250 kW through a power cut.',
  model:[
    ['dark',rounded(1.88,1.95,.8,.03)],
    ['steel',...repeat(3,i=>box(.56,1.7,.02,-.62+i*.62,.12,.405))],
    ['black',...repeat(18,i=>box(.44,.05,.02,-.62+(i%3)*.62,.3+(i/3|0)*.13,.42))],
    ['led',...repeat(3,i=>box(.3,.07,.02,-.62+i*.62,1.5,.42))]]},

wind:{
  name:'Wind turbine', group:'power', price:42000, stage:3, size:[2,2,4], place:'outdoors',
  windPower:160, rotor:1,
  text:'Around 160 kW, depending on the wind.',
  model:[
    ['concrete',tube(.95,.95,.2)],
    ['white',tube(.1,.3,11,0,.2),rounded(.5,.5,1.3,.12,0,11,-.1)]]},

sub:{
  name:'Substation', group:'power', price:60000, stage:4, size:[4,3,3], place:'outdoors',
  grid:4000,
  text:'4,000 kW straight from the high-voltage line.',
  model:[
    ['gravel',box(4,.06,3)],
    ['concrete',box(2,.2,1.5,-.8,0,.3)],
    ['paint',rounded(1.6,1.6,1.1,.05,-.8,.2,.3)],
    ['steel',...repeat(10,i=>box(.04,1.3,.4,-1.45+i*.145,.35,1)),box(.1,3,.1,.8,0,-1.2),box(.1,3,.1,1.8,0,-1.2),box(1.2,.1,.1,1.3,2.9,-1.2),box(.1,3,.1,.8,0,.6),box(.1,3,.1,1.8,0,.6),box(1.2,.1,.1,1.3,2.9,.6)],
    ['white',...repeat(3,i=>tube(.07,.12,.7,-1.3+i*.5,1.8,.3)),...repeat(3,i=>tube(.05,.08,.5,.95+i*.35,2.4,-1.2))],
    ['copper',...repeat(3,i=>box(.025,.025,1.8,.95+i*.35,2.4,-.3))],
    ['led',box(.08,.08,.02,-.4,1.5,.86)]]},

bus:{
  name:'Busway feeder', group:'power', price:26000, stage:4, size:[1,1,2.1], place:'indoors',
  feeds:3000, reach:36,
  text:'Feeds machines within 36 m, up to 3,000 kW.',
  model:[
    ['paint',rounded(.9,2,.8,.03)],
    ['copper',box(.1,1.5,.03,-.2,.25,.4),box(.1,1.5,.03,0,.25,.4),box(.1,1.5,.03,.2,.25,.4)],
    ['glass',box(.7,1.65,.02,0,.18,.43)],
    ['led',box(.6,.05,.02,0,1.9,.41)]]},

/* ---------- Cooling ---------- */
fan:{
  name:'Floor fan', group:'cool', price:120, stage:0, size:[1,1,1.2], place:'indoors',
  cools:3, uses:.1,
  text:'Moves 3 kW of heat out of the room.',
  model:[
    ['dark',tube(.26,.3,.05),tube(.03,.03,.6,0,.05)],
    ...fan(.36,0,.82,.02)]},

ac:{
  name:'Air conditioner', group:'cool', price:900, stage:1, size:[1,1,1.9], place:'indoors',
  cools:22, uses:3,
  text:'Removes 22 kW of heat. Uses 3 kW.',
  model:[
    ['white',rounded(.86,1.85,.62,.05)],
    ['black',...repeat(9,i=>box(.68,.03,.012,0,1.2+i*.055,.32)),...repeat(6,i=>box(.68,.02,.012,0,.2+i*.06,.32))],
    ['led',box(.2,.06,.02,.22,1.02,.315)]]},

crah:{
  name:'Air handler', group:'cool', price:9500, stage:3, size:[2,1,2.1], place:'indoors',
  cools:260, uses:9, needsChiller:1,
  text:'Removes 260 kW, if chillers outside can supply it.',
  model:[
    ['white',rounded(1.92,2.05,.8,.04)],
    ...fan(.36,-.48,.62,.4),
    ...fan(.36,.48,.62,.4),
    ['black',...repeat(8,i=>box(1.6,.035,.012,0,1.3+i*.07,.405))],
    ['led',box(.3,.08,.02,.7,1.9,.405)]]},

chill:{
  name:'Chiller', group:'cool', price:30000, stage:3, size:[3,2,2.2], place:'outdoors',
  chills:650, uses:60, onRoof:1,
  text:'Cold water for 650 kW of air handling.',
  model:[
    ['concrete',box(2.95,.12,1.95)],
    ['paint',rounded(2.8,1.7,1.7,.05,0,.2)],
    ['black',...repeat(14,i=>box(.03,1.3,.012,-1.2+i*.185,.4,.856)),...repeat(3,i=>tube(.38,.38,.12,-.9+i*.9,1.9,0))],
    ['steel',...repeat(3,i=>ring(.38,.025,-.9+i*.9,2.03,0,Math.PI/2)),...repeat(3,i=>ring(.2,.012,-.9+i*.9,2.03,0,Math.PI/2)),tube(.07,.07,.9,-1.2,.2,-.95),tube(.07,.07,.9,-1,.2,-.95)],
    ['led',box(.2,.08,.02,1.2,1.65,.87)]]},

tower:{
  name:'Cooling tower', group:'cool', price:190000, stage:4, size:[4,4,4.4], place:'outdoors',
  chills:6000, uses:180,
  text:'Cold water for 6,000 kW of air handling.',
  model:[
    ['concrete',box(3.9,.3,3.9)],
    ['paint',...repeat(9,i=>box(3.4,.1,3.4,0,.9+i*.17)),box(3.6,1.3,3.6,0,2.5)],
    ['steel',box(.12,2.4,.12,-1.7,.2,-1.7),box(.12,2.4,.12,1.7,.2,-1.7),box(.12,2.4,.12,-1.7,.2,1.7),box(.12,2.4,.12,1.7,.2,1.7),ring(1.25,.05,0,4.42,0,Math.PI/2),ring(.7,.02,0,4.4,0,Math.PI/2)],
    ['white',tube(1.3,1.45,.6,0,3.8)],
    ['black',tube(1.2,1.2,.05,0,4.34)]]},

/* ---------- Computers ---------- */
pc:{
  name:'Desk computer', group:'compute', price:120, stage:0, size:[2,1,1.4], place:'indoors',
  machine:'desk', slots:1,
  text:'A desk, a screen and one machine you put together.',
  model:[
    ['wood',rounded(1.8,.05,.8,.03,0,.72)],
    ['steel',box(.05,.72,.6,-.8),box(.05,.72,.6,.8),box(.18,.02,.16,-.25,.77,-.1),box(.04,.2,.03,-.25,.78,-.14)],
    ['black',rounded(.62,.38,.03,.012,-.25,.93,-.1),box(.44,.02,.15,-.25,.77,.22),box(.07,.025,.1,.1,.77,.22),rounded(.22,.46,.46,.02,.55,.77,-.05)],
    ['pcs',flat(.58,.34,-.25,1.12,-.08)],
    ['glass',box(.006,.4,.4,.665,.8,-.05)],
    ['led',box(.012,.34,.012,.44,.83,.19)],
    ['white',tube(.04,.034,.1,-.68,.77,.12),box(.2,.008,.28,.28,.77,.15,.25),box(.15,.09,.008,-.05,1.34,-.075)],
    ['orange',box(.06,.012,.06,.36,.78,-.2),tube(.01,.01,.14,-.62,.79,-.16)],
    ['copper',ring(.026,.007,-.72,.82,.12)],
    ['steel',box(.02,.4,.02,.56,.77,-.29),tube(.012,.012,.34,-.74,.77,-.24),box(.2,.03,.09,-.66,1.1,-.2)],
    ['fabric',rounded(.46,.08,.44,.05,-.2,.42,.62),rounded(.44,.5,.07,.03,-.2,.56,.86)],
    ['dark',tube(.03,.03,.38,-.2,.04,.62),box(.5,.03,.06,-.2,.03,.62),box(.06,.03,.5,-.2,.03,.62)]]},

rack:{
  name:'Server rack', group:'compute', price:650, stage:2, size:[1,1,2.05], place:'indoors',
  machine:'rack', slots:8, servers:{step:.232,height:1},
  text:'Holds up to 8 servers with the same parts.',
  model:[
    ['dark',box(.05,2,.9,-.42),box(.05,2,.9,.42),box(.84,.05,.9,0,1.98),box(.84,.08,.9),box(.8,1.95,.03,0,.05,-.43)],
    ['steel',box(.02,1.85,.02,-.385,.1,.44),box(.02,1.85,.02,.385,.1,.44)],
    ['led',box(.7,.02,.015,0,2,.452)],
    ['black',...repeat(4,i=>tube(.045,.045,.05,i%2?.34:-.34,0,i>1?.36:-.36,'x',8)),box(.05,1.7,.05,-.345,.14,-.38),box(.5,.04,.3,0,2.02,-.2),...repeat(14,i=>box(.012,.05,.7,-.448,.2+i*.12)),...repeat(14,i=>box(.012,.05,.7,.448,.2+i*.12))],
    ['orange',box(.12,.05,.01,-.3,1.94,.455)]]},

dense:{
  name:'Dense rack', group:'compute', price:5200, stage:4, size:[1,1,2.05], place:'indoors',
  machine:'dense', slots:16, servers:{step:.115,height:.5},
  text:'Holds up to 16 servers. Needs serious cooling.',
  model:[
    ['white',box(.06,2,.94,-.43),box(.06,2,.94,.43),box(.86,.05,.94,0,1.98),box(.86,.08,.94),box(.8,1.95,.03,0,.05,-.45)],
    ['copper',tube(.025,.025,1.8,-.36,.1,.47),tube(.025,.025,1.8,.36,.1,.47)],
    ['led',box(.76,.03,.015,0,1.995,.473)]]},

/* ---------- Network ---------- */
router:{
  name:'Router', group:'net', price:90, stage:0, size:[1,1,1], place:'indoors',
  ports:4,
  text:'Connects 4 machines.',
  model:[
    ['wood',box(.6,.6,.4)],
    ['black',rounded(.42,.07,.26,.02,0,.62)],
    ['steel',tube(.008,.008,.28,-.16,.66,-.08,'',6),tube(.008,.008,.28,.16,.66,-.08,'',6)],
    ['led',...repeat(4,i=>box(.025,.02,.01,-.09+i*.06,.65,.135))]]},

swit:{
  name:'Network cabinet', group:'net', price:1500, stage:2, size:[1,1,2], place:'indoors',
  ports:32,
  text:'Connects 32 machines.',
  model:[
    ['dark',rounded(.84,1.98,.8,.03)],
    ['steel',...repeat(6,i=>box(.72,.13,.02,0,.35+i*.26,.405))],
    ['black',...repeat(48,i=>box(.055,.05,.012,-.3+(i%8)*.085,.39+(i/8|0)*.26,.418))],
    ['led',...repeat(24,i=>box(.018,.014,.012,-.3+(i%8)*.085,.455+(i/8|0)*.52,.42))]]},

fibre:{
  name:'Fibre core', group:'net', price:24000, stage:4, size:[1,1,2.05], place:'indoors',
  ports:500,
  text:'Connects 500 machines.',
  model:[
    ['paint',rounded(.88,2.02,.86,.03)],
    ['black',box(.72,1.7,.012,0,.15,.436)],
    ['led',...repeat(60,i=>box(.02,.03,.012,-.3+(i%10)*.066,.3+(i/10|0)*.26,.446))]]},

/* ---------- Upper floors ---------- */
stair:{
  name:'Staircase', group:'high', price:600, stage:1, size:[2,4,3.2], place:'indoors',
  snap:1, stairs:1,
  text:'Climbs to the next floor and opens the ceiling above it.',
  model:[
    ['wood',...repeat(18,i=>box(1.62,.05,.27,0,(i+1)*.1778-.05,1.9-(i+.5)*.2083))],
    ['steel',...[-.86,.86].map(x=>profile([[2,0],[2,.2],[-1.78,3.35],[-1.95,3.35],[-1.95,3.02],[1.62,0]],.05,x)),...[-.9,.9].flatMap(x=>[profile([[1.92,1.05],[1.92,1.1],[-1.9,4.36],[-1.9,4.31]],.045,x),...repeat(7,i=>box(.022,.94,.022,x,.17+i*.52,1.78-i*.61))])],
    ['lamp',...repeat(9,i=>box(1.3,.012,.012,0,(i*2+1)*.1778-.062,1.9-(i*2)*.2083-.02))]]},

lift:{
  name:'Lift', group:'high', price:4500, stage:2, size:[2,2,3], place:'indoors',
  snap:1, uses:1.5, lift:1, lamp:{height:2.6},
  text:'Put one on each floor, directly above each other, and ride.',
  model:[
    ['steel',...[-.94,.94].flatMap(x=>[-.94,.94].map(z=>box(.09,3.16,.09,x,0,z))),box(1.9,.16,.12,0,2.42,.94),box(1.96,.08,1.96,0,3.08),box(.9,2.38,.035,-.44,.04,.9),box(.9,2.38,.035,.44,.04,.9),box(1.8,.05,.05,0,.95,-.84)],
    ['dark',box(1.9,.06,1.9),box(.012,2.38,.045,0,.04,.9),box(.2,.4,.03,.78,1.05,1),box(.62,.2,.03,0,2.4,1)],
    ['glass',box(.03,3,1.8,-.94,.06),box(.03,3,1.8,.94,.06)],
    ['white',box(1.8,3,.05,0,.06,-.92)],
    ['lamp',box(1.1,.03,1.1,0,3.03),box(.05,.05,.02,.78,1.29,1.015),box(.05,.05,.02,.78,1.16,1.015)],
    ['led',box(.3,.08,.02,0,2.46,1.015)]]},

pillar:{
  name:'Steel column', group:'high', price:140, stage:1, size:[1,1,3.2], place:'anywhere',
  column:1, slim:.3,
  text:'Holds up floors for 4 m around it, indoors or out.',
  model:[
    ['paint',box(.24,STOREY-.06,.05,0,.03,-.1),box(.24,STOREY-.06,.05,0,.03,.1),box(.05,STOREY-.06,.2,0,.03)],
    ['steel',box(.44,.04,.44),box(.5,.05,.5,0,STOREY-.05),...[-.16,.16].flatMap(x=>[-.16,.16].map(z=>tube(.018,.018,.03,x,.04,z,'',8)))]]},

riser:{
  name:'Service riser', group:'high', price:900, stage:2, size:[1,1,3.2], place:'indoors',
  riser:1,
  text:'Carries trays and pipes up to the next floor.',
  model:[
    ['paint',rounded(.62,3.18,.5,.03)],
    ['dark',box(.5,1.3,.012,0,1.1,.252),box(.7,.08,.58),box(.7,.08,.58,0,3.1)],
    ['steel',...repeat(3,i=>box(.44,.02,.02,0,1.3+i*.4,.262))],
    ['orange',...repeat(4,i=>tube(.022,.022,1.24,-.18+i*.05,1.13,.262,'',8))],
    ['copper',tube(.05,.05,1.24,.12,1.13,.262,'',12)]]},

/* ---------- Safety ---------- */
fire:{
  name:'Fire system', group:'safe', price:2600, stage:2, size:[1,1,1.8], place:'indoors',
  fireSafety:1,
  text:'Gas bottles that halve breakdowns.',
  model:[
    ['steel',box(.8,.05,.35,0,1.2,-.2)],
    ['orange',...repeat(3,i=>tube(.12,.12,1.35,-.28+i*.28,.05,-.05))],
    ['black',...repeat(3,i=>tube(.05,.09,.12,-.28+i*.28,1.4,-.05))],
    ['copper',tube(.02,.02,.7,0,1.6,-.05,'x')]]},

cam:{
  name:'Camera pole', group:'safe', price:700, stage:2, size:[1,1,3.4], place:'anywhere',
  camera:1,
  text:'Customers trust a site that is watched.',
  model:[
    ['steel',tube(.045,.06,3.2),box(.5,.04,.04,.2,3.15)],
    ['white',rounded(.16,.14,.34,.03,.42,2.96,.05)],
    ['black',tube(.05,.05,.03,.42,3.03,.23,'z')],
    ['led',box(.02,.02,.01,.46,3.08,.225)]]},

/* ---------- Interior ---------- */
light:{
  name:'Ceiling light', group:'decor', price:40, stage:0, size:[1,1,.1], place:'indoors',
  light:1, onCeiling:1, lamp:{height:2.85}, collect:'ceiling lights',
  text:'Hangs from the roof and lights the room.',
  model:[
    ['white',box(.95,.05,.32,0,0)],
    ['lamp',box(.88,.015,.25,0,-.012)]]},

/* ---------- Yard ---------- */
post:{
  name:'Yard light', group:'yard', price:160, stage:0, size:[1,1,4], place:'outdoors',
  light:1, onRoof:1, lamp:{height:3.6,forward:.6,nightOnly:1},
  text:'Lights the yard at night.',
  model:[
    ['dark',tube(.05,.08,3.9),box(.9,.05,.08,.35,3.85)],
    ['lamp',box(.42,.03,.16,.6,3.82)]]},

/* ---------- Interior ---------- */
screen:{
  name:'Big screen', group:'decor', price:800, stage:1, size:[2,1,2.1], place:'anywhere',
  screen:1,
  text:'Your AI appears here and tells you how it feels.',
  model:[
    ['black',rounded(1.96,1.5,.12,.03,0,.55)],
    ['dark',box(1.2,.05,.7),box(.12,.6,.1,-.5),box(.12,.6,.1,.5)],
    ['board',flat(1.84,1.38,0,1.3,.075)]]},

/* ---------- Yard ---------- */
sign:{
  name:'Company sign', group:'yard', price:250, stage:0, size:[3,1,2.2], place:'anywhere',
  sign:1,
  text:'Shows the company name you choose.',
  model:[
    ['wood',box(.12,2.15,.12,-1.42),box(.12,2.15,.12,1.42)],
    ['white',box(2.74,.96,.06,0,1.12)],
    ['sign',flat(2.7,.9,0,1.6,.036),flat(2.7,.9,0,1.6,-.036,Math.PI)]]},

/* ---------- Interior ---------- */
desk:{
  name:'Office desk', group:'decor', price:140, stage:0, size:[2,1,1.1], place:'anywhere',
  seats:1,
  text:'Each person you hire needs one.',
  model:[
    ['wood',rounded(1.8,.05,.8,.03,0,.72),box(.4,.6,.6,.6,.1)],
    ['steel',box(.05,.72,.6,-.8),...repeat(3,i=>box(.12,.015,.02,.6,.22+i*.19,.31))],
    ['white',box(.21,.03,.3,-.3,.77,.05,.2),box(.21,.012,.3,.05,.77,.1,-.1)],
    ['dark',tube(.07,.07,.02,-.65,.77,-.2),tube(.012,.012,.3,-.65,.78,-.2)],
    ['paint',tube(.05,.12,.12,-.65,1.03,-.2)]]},

sofa:{
  name:'Sofa', group:'decor', price:220, stage:0, size:[2,1,.8], place:'anywhere',
  mood:8,
  text:'For the long nights. Lifts the team’s mood.',
  model:[
    ['paint',rounded(1.9,.3,.86,.08,0,.12),rounded(1.9,.5,.22,.08,0,.32,-.33),rounded(.2,.45,.86,.08,-.85,.15),rounded(.2,.45,.86,.08,.85,.15),rounded(.76,.13,.62,.06,-.38,.4,.08),rounded(.76,.13,.62,.06,.38,.4,.08)],
    ['wood',...repeat(4,i=>tube(.03,.02,.13,i%2?.8:-.8,0,i>1?.3:-.3))]]},

plant:{
  name:'Potted plant', group:'decor', price:45, stage:0, size:[1,1,1.3], place:'anywhere',
  mood:3, green:1, collect:'potted plants',
  text:'It improves the room, and the mood.',
  model:[
    ['white',tube(.24,.17,.42)],
    ['bark',tube(.02,.025,.4,0,.4,0)],
    ['cards',leaves([[0,.85,0,.26],[.12,1.02,.06,.17],[-.1,1.05,-.05,.17]],22,.12)]]},

coffee:{
  name:'Coffee corner', group:'decor', price:260, stage:0, size:[2,1,1.5], place:'indoors',
  mood:12,
  text:'The real reason anything gets built.',
  model:[
    ['wood',rounded(1.9,.86,.62,.03,0,0,-.12),box(1.9,.04,.3,0,1.35,-.32)],
    ['white',box(1.94,.05,.68,0,.86,-.12),...repeat(5,i=>tube(.035,.028,.08,.1+i*.13,1.39,-.32)),...repeat(3,i=>tube(.035,.028,.08,.25+i*.12,.91,.05))],
    ['steel',rounded(.42,.4,.4,.03,-.55,.91,-.15)],
    ['black',box(.34,.12,.02,-.55,1.13,.055),box(.3,.02,.18,-.55,.93,.1),tube(.02,.02,.09,-.55,1.06,.1)],
    ['led',box(.05,.025,.01,-.42,1.19,.07)],
    ['copper',tube(.06,.07,.16,.75,.91,-.2)],
    ['orange',box(.14,.2,.1,-.1,.91,-.25)]]},

shelf:{
  name:'Parts shelf', group:'decor', price:180, stage:0, size:[2,1,2], place:'indoors',
  text:'Spares, boxes and one missing screwdriver.',
  model:[
    ['steel',...[-.92,.92].flatMap(x=>[-.3,.3].map(z=>box(.05,1.95,.05,x,0,z))),...repeat(4,i=>box(1.88,.03,.66,0,.12+i*.58))],
    ['wood',box(.5,.34,.5,-.55,.15),box(.42,.28,.42,.1,.73),box(.5,.36,.5,.55,1.31),box(.4,.22,.4,-.6,1.89,0)],
    ['orange',box(.34,.24,.44,.55,.15),box(.3,.2,.4,-.6,1.31)],
    ['dark',box(.6,.12,.44,-.5,.73),box(.6,.1,.42,-.5,.86),rounded(.24,.3,.4,.02,.66,.73)],
    ['white',box(.36,.3,.4,.05,.15),box(.3,.18,.4,0,1.31)]]},

bench:{
  name:'Workbench', group:'decor', price:240, stage:0, size:[2,1,1.9], place:'indoors',
  text:'Tools on the wall, a vice and a good lamp.',
  model:[
    ['wood',box(1.9,.07,.74,0,.84),box(1.7,.04,.6,0,.25)],
    ['steel',...[-.85,.85].flatMap(x=>[-.3,.3].map(z=>box(.06,.84,.06,x,0,z))),rounded(.2,.16,.24,.02,.65,.91,.22),box(.22,.05,.05,-.5,1.45,-.32),box(.05,.36,.03,-.1,1.35,-.32),box(.05,.3,.03,.02,1.4,-.32),ring(.09,.018,.35,1.55,-.32)],
    ['paint',box(1.9,.95,.04,0,.95,-.36)],
    ['orange',box(.05,.2,.05,-.5,1.26,-.32),box(.05,.12,.04,-.1,1.24,-.32),rounded(.4,.22,.24,.03,-.55,.91,.05)],
    ['dark',tube(.02,.02,.5,.8,.91,-.25),box(.34,.06,.12,.68,1.4,-.15)],
    ['lamp',box(.28,.012,.08,.68,1.392,-.15)],
    ['pcs',box(.3,.01,.2,.12,.915,.1)]]},

white:{
  name:'Whiteboard', group:'decor', price:120, stage:0, size:[2,1,1.9], place:'anywhere',
  mood:3,
  text:'Full of arrows.',
  model:[
    ['steel',box(.05,1.85,.05,-.86),box(.05,1.85,.05,.86),box(.05,.05,.6,-.86),box(.05,.05,.6,.86),box(1.76,.04,.09,0,.82,.05)],
    ['white',box(1.72,1,.03,0,.86)],
    ['black',box(.4,.02,.01,-.5,1.62,.02),box(.3,.02,.01,-.55,1.5,.02),box(.28,.2,.01,-.5,1.12,.02),box(.3,.012,.01,.45,1.05,.02)],
    ['orange',box(.45,.02,.01,.05,1.24,.02),ring(.13,.01,.5,1.42,.02),box(.1,.03,.03,.3,.86,.07)],
    ['copper',box(.02,.3,.01,.05,1.24,.02)]]},

locker:{
  name:'Lockers', group:'decor', price:160, stage:1, size:[2,1,1.9], place:'indoors',
  mood:2,
  text:'Boots, coats and lunch.',
  model:[
    ['paint',rounded(1.88,1.85,.5,.02,0,.03,-.2)],
    ['dark',...repeat(5,i=>box(.012,1.75,.01,-.705+i*.3525,.08,.053)),...repeat(20,i=>box(.18,.012,.01,-.705+(i%4)*.47,1.6+(i/4|0)*.035,.053))],
    ['steel',...repeat(4,i=>box(.03,.12,.03,-.55+i*.47,.95,.065))]]},

meet:{
  name:'Meeting table', group:'decor', price:650, stage:2, size:[3,2,1.1], place:'indoors',
  mood:6, seats:2,
  text:'Seats two more people on your team.',
  model:[
    ['wood',rounded(2.5,.06,1.05,.25,0,.72)],
    ['steel',box(.1,.7,.6,-.8),box(.1,.7,.6,.8)],
    ['fabric',...repeat(6,i=>rounded(.44,.08,.42,.05,-.85+(i%3)*.85,.44,i>2?.78:-.78)),...repeat(6,i=>rounded(.42,.45,.06,.03,-.85+(i%3)*.85,.58,i>2?.97:-.97))],
    ['dark',...repeat(6,i=>tube(.03,.03,.42,-.85+(i%3)*.85,.02,i>2?.78:-.78)),...repeat(6,i=>box(.4,.03,.05,-.85+(i%3)*.85,.02,i>2?.78:-.78)),box(.34,.02,.24,-.5,.78,.2)],
    ['white',box(.2,.01,.28,.2,.78,.15,.2),box(.2,.01,.28,.55,.78,-.2,-.3),tube(.04,.03,.09,.05,.78,-.25)],
    ['pcs',flat(.32,.2,-.5,.9,.08)]]},

vend:{
  name:'Vending machine', group:'decor', price:480, stage:2, size:[1,1,1.9], place:'anywhere',
  mood:8,
  text:'Crisps at midnight.',
  model:[
    ['paint',rounded(.92,1.85,.78,.04)],
    ['black',box(.56,1.25,.02,-.12,.48,.385),box(.5,.16,.02,-.12,.2,.385)],
    ['orange',...repeat(8,i=>box(.08,.14,.03,-.31+(i%4)*.13,.6+(i/4|0)*.52,.395))],
    ['copper',...repeat(8,i=>tube(.035,.035,.14,-.31+(i%4)*.13,.86+(i/4|0)*.52,.4))],
    ['steel',...repeat(4,i=>box(.54,.012,.05,-.12,.58+i*.26,.395))],
    ['led',box(.14,.2,.02,.31,1.3,.39)],
    ['lamp',box(.6,.12,.02,-.1,1.68,.385)]]},

/* ---------- Yard ---------- */
tree:{
  name:'Tree', group:'yard', price:60, stage:0, size:[1,1,4], place:'outdoors',
  mood:1, onRoof:1, green:1, collect:'trees',
  text:'Shade for the yard.',
  model:[
    ['bark',trunk,tube(.03,.07,1.3,.3,1.7,.1),tube(.03,.07,1.2,-.3,1.7,-.1)],
    ['cards',crown]]},

hedge:{
  name:'Hedge', group:'yard', price:35, stage:0, size:[2,1,1.1], place:'outdoors',
  onRoof:1,
  text:'Clipped once a year.',
  model:[
    ['cards',leaves([[-.7,.5,0,.46],[-.25,.52,0,.46],[.25,.5,0,.46],[.7,.52,0,.46],[-.45,.2,0,.4],[.45,.2,0,.4]],22,.2)],
    ['bark',box(1.7,.3,.3,0,0)]]},

flower:{
  name:'Flower bed', group:'yard', price:55, stage:0, size:[2,1,.6], place:'outdoors',
  mood:3, onRoof:1,
  text:'Something for the bees.',
  model:[
    ['wood',box(1.9,.2,.06,0,0,.42),box(1.9,.2,.06,0,0,-.42),box(.06,.2,.9,-.92),box(.06,.2,.9,.92)],
    ['bark',box(1.8,.14,.8)],
    ['cards',leaves(repeat(7,i=>[-.72+i*.24,.24,i%2?.18:-.18,.2]),16,.09)],
    ['orange',...repeat(9,i=>tube(.045,.02,.03,-.75+i*.19,.42+(i%3)*.05,.25-(i*7%5)*.12,'',7))],
    ['white',...repeat(9,i=>tube(.045,.02,.03,-.68+i*.18,.4+(i%4)*.04,-.25+(i*3%5)*.12,'',7))],
    ['copper',...repeat(6,i=>tube(.04,.02,.03,-.6+i*.24,.46,.05-(i%2)*.2,'',7))]]},

seat:{
  name:'Garden bench', group:'yard', price:110, stage:0, size:[2,1,.9], place:'anywhere',
  mood:4,
  text:'Best at lunchtime.',
  model:[
    ['wood',...repeat(4,i=>box(1.8,.035,.09,0,.44,-.14+i*.11)),...repeat(3,i=>box(1.8,.09,.03,0,.56+i*.12,-.24-i*.02))],
    ['dark',box(.05,.44,.42,-.7,0,.02),box(.05,.44,.42,.7,0,.02),box(.05,.5,.05,-.7,.4,-.28),box(.05,.5,.05,.7,.4,-.28)]]},

picnic:{
  name:'Picnic table', group:'yard', price:190, stage:0, size:[2,2,.8], place:'outdoors',
  mood:8, onRoof:1,
  text:'The good meetings happen here.',
  model:[
    ['wood',...repeat(5,i=>box(1.8,.04,.14,0,.72,-.32+i*.16)),box(1.8,.04,.24,0,.42,-.78),box(1.8,.04,.24,0,.42,.78),box(.08,.08,1.7,-.6,.34),box(.08,.08,1.7,.6,.34),box(.08,.72,.1,-.6,0,-.3),box(.08,.72,.1,-.6,0,.3),box(.08,.72,.1,.6,0,-.3),box(.08,.72,.1,.6,0,.3)]]},

bollard:{
  name:'Path light', group:'yard', price:70, stage:0, size:[1,1,.9], place:'outdoors',
  onRoof:1,
  text:'A soft light beside a path.',
  model:[
    ['dark',tube(.06,.07,.7),tube(.08,.08,.03,0,.82)],
    ['lamp',tube(.055,.055,.12,0,.7)]]},

flag:{
  name:'Flagpole', group:'yard', price:240, stage:1, size:[1,1,7], place:'outdoors',
  onRoof:1,
  text:'Flies your colours.',
  model:[
    ['concrete',tube(.3,.34,.12)],
    ['steel',tube(.035,.06,6.8,0,.1),tube(.07,.07,.07,0,6.88)],
    ['paint',cloth(1.7,1,.9,6.25,0)]]},

car:{
  name:'Parked car', group:'yard', price:900, stage:1, size:[2,4,1.5], place:'outdoors',
  text:'Somebody drove here to work for you.',
  model:[
    ['paint',profile([[1.84,.3],[1.9,.62],[1.72,.8],[.85,.93],[-1.5,.96],[-1.88,.84],[-1.9,.5],[-1.82,.3]],1.72,0,0,0,.05),box(1.34,.05,1.25,0,1.4,-.32)],
    ['black',profile([[.92,.9],[.34,1.4],[-.94,1.4],[-1.5,.93]],1.46,0,0,0,.04),box(1.6,.12,3.4,0,.24),box(.9,.12,.03,0,.42,1.92)],
    ['lamp',box(.32,.1,.05,-.6,.64,1.88),box(.32,.1,.05,.6,.64,1.88)],
    ['orange',box(.3,.09,.05,-.62,.72,-1.9),box(.3,.09,.05,.62,.72,-1.9)],
    ['white',box(.5,.11,.02,0,.52,-1.93)],
    ...[[-.76,1.2],[.76,1.2],[-.76,-1.2],[.76,-1.2]].flatMap(([x,z])=>wheel(x,z))]},

van:{
  name:'Company van', group:'yard', price:2400, stage:1, size:[2,5,2.2], place:'outdoors',
  text:'Your name is on the side.',
  model:[
    ['paint',profile([[2.3,.34],[2.35,.9],[1.75,1.1],[1.25,2],[1,2.1],[-2.3,2.1],[-2.35,.34]],1.84,0,0,0,.05)],
    ['black',profile([[1.72,1.12],[1.27,1.9],[.55,1.9],[.55,1.12]],1.87),box(1.6,.7,.03,0,1.14,1.52),box(1.7,.12,4.4,0,.26),box(1,.14,.03,0,.5,2.4)],
    ['lamp',box(.3,.14,.05,-.68,.76,2.33),box(.3,.14,.05,.68,.76,2.33)],
    ['orange',box(.12,.4,.05,-.82,.9,-2.38),box(.12,.4,.05,.82,.9,-2.38)],
    ['sign',flat(2.3,.78,.945,1.42,-.95,Math.PI/2),flat(2.3,.78,-.945,1.42,-.95,-Math.PI/2)],
    ...[[-.82,1.55],[.82,1.55],[-.82,-1.5],[.82,-1.5]].flatMap(([x,z])=>wheel(x,z,.36))]},

box:{
  name:'Shipping container', group:'yard', price:1300, stage:1, size:[3,6,2.6], place:'outdoors',
  text:'Everything arrives in one of these.',
  model:[
    ['paint',box(2.4,2.45,5.8,0,.12),...repeat(26,i=>box(2.5,2.2,.1,0,.24,-2.75+i*.22)),box(2.52,.14,5.9,0,.1),box(2.52,.12,5.9,0,2.48)],
    ['steel',...[-.9,-.3,.3,.9].map(x=>tube(.025,.025,2.2,x,.25,2.95)),box(.04,2.3,.03,0,.2,2.93)],
    ['concrete',box(2.4,.1,.4,0,0,-2.4),box(2.4,.1,.4,0,0,2.4)],
    ['white',box(.6,.35,.02,.62,1.8,2.96)]]},

tank:{
  name:'Water tank', group:'yard', price:3200, stage:3, size:[2,2,3.2], place:'outdoors',
  text:'Keeps the cooling loop topped up.',
  model:[
    ['concrete',box(1.9,.16,1.9)],
    ['white',tube(.86,.86,2.7,0,.16,0,'',28),tube(.3,.86,.25,0,2.86,0,'',28)],
    ['steel',ring(.87,.025,0,.6,0,Math.PI/2),ring(.87,.025,0,1.5,0,Math.PI/2),ring(.87,.025,0,2.4,0,Math.PI/2),tube(.06,.06,1,.4,.3,.88,'z'),...repeat(8,i=>box(.3,.025,.025,-.6,.4+i*.32,.78)),box(.03,2.7,.03,-.74,.2,.8),box(.03,2.7,.03,-.46,.2,.8)],
    ['paint',box(.03,1.9,.16,.875,.6)]]},

booth:{
  name:'Gatehouse', group:'yard', price:5200, stage:3, size:[2,2,2.7], place:'outdoors',
  text:'A guard, a kettle and a barrier.',
  model:[
    ['concrete',box(1.95,.12,1.95)],
    ['paint',rounded(1.7,.95,1.7,.04,0,.12)],
    ['glass',box(1.6,1.05,1.6,0,1.07)],
    ['dark',...[-.8,.8].flatMap(x=>[-.8,.8].map(z=>box(.08,1.1,.08,x,1.05,z)))],
    ['white',box(2.1,.14,2.1,0,2.14),box(1.9,.08,1.9,0,2.28)],
    ['wood',box(1.3,.05,.4,0,.95,.5)],
    ['lamp',box(.7,.02,.2,0,2.12)],
    ['led',box(.06,.06,.02,.7,.8,.86)]]},

fount:{
  name:'Fountain', group:'yard', price:7500, stage:3, size:[3,3,1.8], place:'outdoors',
  mood:10,
  text:'You have made it when you have one of these.',
  model:[
    ['concrete',tube(1.42,1.48,.42,0,0,0,'',36),ring(1.4,.09,0,.44,0,Math.PI/2),tube(.16,.24,.8,0,.4),tube(.62,.22,.2,0,1.1),tube(.08,.12,.4,0,1.25)],
    ['sea',tube(1.32,1.32,.03,0,.41,0,'',36),tube(.55,.55,.02,0,1.29)],
    ['glass',...repeat(10,i=>tube(.012,.02,.86,Math.cos(i*.628)*.62,.44,Math.sin(i*.628)*.62,'',5)),tube(.03,.06,.5,0,1.5)]]}};
