/* STRUCTURE: floors, walls, roofs, trays and pipes. Built one 2 metre square, or one 2 metre edge, at a time.
   Copy an entry, give it a new id, change what you like and run "node build.js". See HOW-TO-CHANGE-THE-GAME.md for every word used here. */

const Floors={
gravel:{
  name:'Gravel path', price:8, stage:0, top:.04, text:'For outdoors. Not a foundation.',
  model:[
    ['fgravel',box(2,.1,2,1,-.06,1)]]},

road:{
  name:'Tarmac', price:14, stage:0, top:.05, text:'A smooth yard for cars and deliveries.',
  model:[
    ['froad',box(2,.1,2,1,-.05,1)]]},

pave:{
  name:'Paving', price:18, stage:0, top:.06, text:'Stone flags for paths and terraces.',
  model:[
    ['fpave',box(2,.11,2,1,-.05,1)]]},

slab:{
  name:'Concrete slab', price:40, stage:0, top:.15, foundation:1, text:'The foundation every room needs.',
  model:[
    ['fslab',box(2,.45,2,1,-.3,1)]],
  upstairs:[
    ['fslab',box(2,.15,2,1,0,1)],
    ['ceil',box(2,.012,2,1,-.012,1)]]},

wood:{
  name:'Timber floor', price:60, stage:0, top:.15, foundation:1, text:'A warmer foundation for offices.',
  model:[
    ['concrete',box(2,.4,2,1,-.3,1)],
    ['fwood',box(2,.05,2,1,.1,1)]],
  upstairs:[
    ['ceil',box(2,.1,2,1,-.012,1)],
    ['fwood',box(2,.05,2,1,.1,1)]]},

tile:{
  name:'Sealed floor', price:95, stage:2, top:.15, foundation:1, text:'Smooth, clean and easy to keep free of dust.',
  model:[
    ['concrete',box(2,.4,2,1,-.3,1)],
    ['ftile',box(2,.05,2,1,.1,1)]],
  upstairs:[
    ['ceil',box(2,.1,2,1,-.012,1)],
    ['ftile',box(2,.05,2,1,.1,1)]]},

deck:{
  name:'Steel deck', price:55, stage:1, top:.15, foundation:1, text:'Light and strong. Made for upper floors and roof terraces.',
  model:[
    ['steel',box(2,.4,2,1,-.3,1)],
    ['fdeck',box(2,.05,2,1,.1,1)]],
  upstairs:[
    ['white',box(2,.03,2,1,.07,1),...repeat(5,i=>box(.16,.07,2,.2+i*.4,0,1))],
    ['fdeck',box(2,.05,2,1,.1,1)]]},

raised:{
  name:'Raised data floor', price:180, stage:3, top:.35, foundation:1, coolerRooms:.15, text:'Cold air moves underneath. Rooms cool 15% better.',
  model:[
    ['dark',box(1.99,.6,1.99,1,-.3,1)],
    ['fraised',box(2,.05,2,1,.3,1)]],
  upstairs:[
    ['ceil',box(2,.1,2,1,-.012,1)],
    ['dark',box(1.99,.22,1.99,1,.09,1)],
    ['fraised',box(2,.05,2,1,.3,1)]]}};

/* What a wall with an opening is covered in. sheet([left,right,bottom,top],thickness) is cut away wherever the opening is */
const Claddings={
timber:['paint', sheet([-.04,2.04,0,STOREY],.09), ...repeat(10,i=>sheet([-.06,2.06,i*.32,i*.32+.306],.15-(i%2)*.012))],
metal:['paint', sheet([-.05,2.05,0,STOREY],.1), ...repeat(10,i=>sheet([.065+i*.2,.135+i*.2,0,STOREY],.17))],
brick:['brick', sheet([-.1,2.1,0,STOREY],.2)],
concrete:['cpaint', sheet([-.1,2.1,0,STOREY],.2)]};

/* opening:[left,right,bottom,top] cuts a hole, and the wall then takes the cladding of its neighbours.
   walkThrough:[from,to] is the part of the 2 metres that people can walk through */
const Walls={
timber:{
  name:'Timber wall', price:35, stage:0, closesRoom:1, text:'Boards on a frame.',
  model:[
    ['cladding','timber'],
    ['wood',box(2.14,.06,.2,1,STOREY-.05)],
    ['concrete',box(2.1,.3,.21,1)],
    ['white',box(2.1,.12,.19,1,STOREY-.2)]]},

door:{
  name:'Door', price:90, stage:0, closesRoom:1, single:1, text:'A wall with a doorway.',
  opening:[.45,1.55,0,2.4], walkThrough:[.7,1.3], porch:1,
  model:[
    ['white',box(.08,2.42,.22,.45),box(.08,2.42,.22,1.55),box(1.18,.08,.22,1,2.38)],
    ['wood',box(.05,2.32,1.02,1.55,.02,.55)],
    ['white',box(.056,.8,.7,1.55,.25,.55),box(.056,.8,.7,1.55,1.3,.55)],
    ['steel',tube(.03,.03,.14,1.5,1.05,.95,'x',10),box(1.1,.03,.24,1,.15)]]},

window:{
  name:'Window', price:85, stage:0, closesRoom:1, seeThrough:1, single:1, text:'A wall with glass.',
  opening:[.35,1.65,.95,2.35],
  model:[
    ['white',box(1.46,.07,.24,1,.9),box(1.4,.07,.2,1,2.33),box(.07,1.4,.2,.36,.95),box(.07,1.4,.2,1.64,.95),box(.04,1.4,.07,1,.95),box(1.3,.04,.07,1,1.65)],
    ['wood',box(1.66,.07,.34,1,.86)],
    ['steel',box(.06,.09,.08,1.08,1.5,.06)],
    ['glass',box(1.26,1.36,.02,1,.97)]]},

roller:{
  name:'Loading door', price:240, stage:1, closesRoom:1, single:1, text:'A wide opening with a steel shutter.',
  opening:[.08,1.92,0,2.7], walkThrough:[.35,1.65],
  model:[
    ['steel',tube(.17,.17,1.9,1,2.72,.16,'x'),box(.06,2.7,.24,.08),box(.06,2.7,.24,1.92),...repeat(4,i=>box(1.8,.07,.05,1,2.34+i*.09,.08))]]},

metal:{
  name:'Steel wall', price:70, stage:1, closesRoom:1, text:'Ribbed steel cladding.', corner:'cpost', cornerColour:1,
  model:[
    ['paint',box(2.1,STOREY,.1,1),...repeat(10,i=>box(.07,STOREY,.17,.1+i*.2))],
    ['steel',box(2.12,.08,.2,1,0),box(2.12,.08,.2,1,STOREY-.08)],
    ['concrete',box(2.1,.3,.21,1)]]},

brick:{
  name:'Brick wall', price:95, stage:1, closesRoom:1, text:'Solid and handsome.', corner:'quoin',
  model:[
    ['brick',box(2.2,STOREY,.2,1)],
    ['white',box(2.24,.12,.27,1,STOREY-.12),box(2.22,.06,.24,1,.42)]]},

glass:{
  name:'Glass wall', price:220, stage:2, closesRoom:1, seeThrough:1, text:'Show off the machines.', corner:'none',
  model:[
    ['steel',box(2.08,.08,.1,1,0),box(2.08,.08,.1,1,STOREY-.08),box(.06,STOREY,.1,0),box(.06,STOREY,.1,2),box(.04,STOREY,.08,1),box(2,.04,.08,1,2.2)],
    ['glass',box(1.96,STOREY-.12,.03,1,.06)]]},

concrete:{
  name:'Concrete wall', price:170, stage:3, closesRoom:1, text:'What real data halls use.',
  model:[
    ['cpaint',box(2.2,STOREY,.2,1)],
    ['black',...[.4,1.6].flatMap(x=>[.6,2.5].map(y=>tube(.025,.025,.21,x,y,0,'z',10)))]]},

rail:{
  name:'Railing', price:45, stage:1, text:'Glass and steel, for terraces and balconies.',
  model:[
    ['steel',box(2.05,.045,.07,1,1.08),box(.05,1.1,.05,0),box(.05,1.1,.05,2),box(.04,1.08,.04,1),box(2,.03,.04,1,.14)],
    ['glass',box(1.92,.86,.018,1,.19)]]},

fence:{
  name:'Fence', price:20, stage:0, text:'Marks your land. Does not close a room.',
  model:[
    ['wood',box(.09,1.15,.09,0),box(.09,1.15,.09,1),box(.09,1.15,.09,2),box(2,.1,.035,1,.9),box(2,.1,.035,1,.5),box(2,.1,.035,1,.14)]]}};

const Roofs={
pitch:{
  name:'Pitched roof', price:60, stage:0, text:'Tiled slopes that shape themselves to your building.', shape:'pitched', edge:'gutter',
  model:[
    ['ceil',box(2,.03,2,1,-.02,1)],
    ['wood',box(2,.08,.09,1,-.1,1)]],
  picture:[
    ['paint',profile([[-.2,0],[1,1.05],[2.2,0]],2.4,1,0,1)],
    ['white',box(2.4,.06,.08,1,-.04,-.2),box(2.4,.06,.08,1,-.04,2.2)]]},

sheet:{
  name:'Flat steel roof', price:45, stage:0, text:'Simple, with room for plant on top.', extras:{vent:3,rtu:9},
  model:[
    ['ceil',box(2,.04,2,1,.018,1)],
    ['paint',box(2,.06,2,1,.06,1),...repeat(8,i=>box(.05,.05,2,.125+i*.25,.11,1))],
    ['steel',box(2,.09,.07,1,-.16,1)]]},

sky:{
  name:'Skylight', price:110, stage:1, text:'Lets daylight in.',
  model:[
    ['steel',box(2,.1,.07,1,.02,.035),box(2,.1,.07,1,.02,1.965),box(.07,.1,2,.035,.02,1),box(.07,.1,2,1.965,.02,1),box(.04,.08,2,1,.03,1)],
    ['glass',box(1.9,.03,1.9,1,.08,1)]]},

solar:{
  name:'Solar roof', price:420, stage:2, solar:.8, text:'Makes up to 0.8 kW for each panel.',
  model:[
    ['ceil',box(2,.02,2,1,-.022,1)],
    ['paint',box(2,.08,2,1,0,1)],
    ['steel',box(1.9,.04,1.9,1,.09,1)],
    ['pv',box(1.84,.03,1.84,1,.12,1)]]}};

/* Trays and pipes run at their own height under the ceiling */
const Lines={
p:{name:'Power tray', price:25, stage:2, height:2.62, thickness:.045,
  text:'Links machines to a cabinet at any distance. Each linked machine runs 10% faster.',
  model:[
    ['steel',box(.03,.08,1,-.17,0,.5),box(.03,.08,1,.17,0,.5),...repeat(3,i=>box(.34,.014,.04,0,0,.16+i*.34))],
    ['paint',...repeat(4,i=>tube(.026,.026,1,-.1+i*.067,.035,.5,'z',7))]]},

d:{name:'Data tray', price:25, stage:2, height:2.88, thickness:.045,
  text:'Links machines to a router or network cabinet. Each runs 10% faster.',
  model:[
    ['steel',box(.025,.06,1,-.13,0,.5),box(.025,.06,1,.13,0,.5),...repeat(3,i=>box(.26,.012,.03,0,0,.16+i*.34))],
    ['paint',...repeat(5,i=>tube(.016,.016,1,-.08+i*.04,.024,.5,'z',6))]]},

w:{name:'Water pipe', price:70, stage:3, height:2.36, thickness:.1, colour:'#3f6fa8',
  text:'Links a chiller to air handlers. Both ends work about 30% better.',
  model:[
    ['white',tube(.075,.075,1,-.13,0,.5,'z',12),tube(.075,.075,1,.13,0,.5,'z',12)],
    ['paint',tube(.1,.1,.05,-.13,0,.72,'z',12)],
    ['orange',tube(.1,.1,.05,.13,0,.72,'z',12)],
    ['steel',box(.44,.04,.05,0,-.12,.3)]]}};
