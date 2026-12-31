/* COMPUTERS: the parts that go into desk computers and racks.
   Copy a line, give it a new id, change what you like and run "node build.js". stage is when it unlocks: 0 is the start, 4 is a data centre. */

const Parts={
/* socket must match the processor. fits is 'desk', 'rack' or 'dense' */
board:{
  name:'Motherboard',
  options:{
    b1:{name:'Basic board', price:90, stage:0, socket:'A', memorySlots:2, cardSlots:1, fits:'desk'},
    b2:{name:'Workstation board', price:260, stage:0, socket:'B', memorySlots:4, cardSlots:2, fits:'desk'},
    b3:{name:'Server board', price:900, stage:2, socket:'C', memorySlots:8, cardSlots:4, fits:'rack'},
    b4:{name:'Dense board', price:3200, stage:4, socket:'C', memorySlots:16, cardSlots:8, fits:'dense'}},
  picture:[
    ['tint',box(1,.03,1.2)],
    ['black',box(.26,.05,.26,-.05,.03,-.2),...repeat(3,i=>box(.7,.05,.05,0,.03,.12+i*.15)),box(.12,.12,.4,-.42,.03,-.3)],
    ['steel',box(.2,.04,.2,-.05,.05,-.2),...repeat(4,i=>box(.03,.09,.5,.2+i*.07,.03,-.25)),box(.16,.05,.16,.25,.03,.42)],
    ['copper',...repeat(6,i=>tube(.025,.025,.07,-.3+i*.06,.03,-.48))]]},

/* speed is how much work it can hand to the cards. watts is the power it uses */
cpu:{
  name:'Processor',
  options:{
    c1:{name:'4-core', price:80, stage:0, socket:'A', speed:2, watts:65},
    c2:{name:'8-core', price:210, stage:0, socket:'A', speed:4, watts:95},
    c3:{name:'16-core', price:600, stage:0, socket:'B', speed:10, watts:170},
    c4:{name:'32-core server', price:1900, stage:0, socket:'C', speed:40, watts:280},
    c5:{name:'96-core server', price:7200, stage:4, socket:'C', speed:160, watts:500}},
  picture:[
    ['tint',box(1,.05,1)],
    ['steel',rounded(.78,.1,.78,.06,0,.05)],
    ['copper',...repeat(9,i=>box(.03,.012,.06,-.4+i*.1,.045,.46)),...repeat(9,i=>box(.03,.012,.06,-.4+i*.1,.045,-.46))]]},

/* gigabytes is how much one stick holds */
ram:{
  name:'Memory stick',
  options:{
    r1:{name:'8 GB', price:25, stage:0, gigabytes:8},
    r2:{name:'32 GB', price:90, stage:0, gigabytes:32},
    r3:{name:'64 GB', price:230, stage:0, gigabytes:64},
    r4:{name:'128 GB', price:680, stage:0, gigabytes:128}},
  picture:[
    ['tint',box(1.5,.42,.05,0,.05)],
    ['black',...repeat(8,i=>box(.12,.22,.03,-.62+i*.177,.14,.03))],
    ['copper',...repeat(22,i=>box(.04,.06,.055,-.7+i*.0665,.02))]]},

/* compute is the work it does. needsSpeed and needsGigabytes are what one card wants from the processor and the memory.
   server is the front used in racks, from fittings.js. light is the colour of its lamps */
gpu:{
  name:'Accelerator card',
  options:{
    g1:{name:'Sparrow', price:190, stage:0, compute:1, watts:120, needsSpeed:1, needsGigabytes:8, light:'#6fe07a'},
    g2:{name:'Kestrel', price:720, stage:0, compute:4, watts:250, needsSpeed:2, needsGigabytes:16, light:'#4dd8ff'},
    g3:{name:'Osprey', price:3300, stage:2, compute:16, watts:400, needsSpeed:6, needsGigabytes:48, light:'#5f8bff', server:'srv2'},
    g4:{name:'Harrier', price:13000, stage:3, compute:60, watts:700, needsSpeed:8, needsGigabytes:96, light:'#ff8a3c', server:'srv2'},
    g5:{name:'Gyrfalcon', price:46000, stage:4, compute:220, watts:1500, needsSpeed:18, needsGigabytes:128, light:'#ff5fa8', server:'srv3'}},
  picture:[
    ['dark',rounded(1.7,.62,.3,.04)],
    ['tint',box(1.6,.06,.32,0,.58),box(.1,.5,.32,0,.06)],
    ...fan(.23,-.45,.31,.16),
    ...fan(.23,.45,.31,.16),
    ['steel',box(.04,.8,.36,-.87,-.08)],
    ['copper',box(.6,.05,.04,.1,-.05,-.1)]]},

/* speed is how fast it feeds the cards */
disk:{
  name:'Storage',
  options:{
    d1:{name:'Hard disk', price:40, stage:0, speed:2},
    d2:{name:'Solid-state drive', price:120, stage:0, speed:10},
    d3:{name:'Fast flash', price:520, stage:0, speed:60},
    d4:{name:'Flash array', price:2600, stage:3, speed:260}},
  picture:[
    ['steel',rounded(.8,.16,1.1,.05)],
    ['tint',box(.68,.01,.6,0,.16,-.12)],
    ['white',box(.6,.012,.2,0,.16,.36)],
    ['black',box(.4,.06,.05,0,.05,.55)]]},

/* watts is the most it can supply */
psu:{
  name:'Power supply',
  options:{
    p1:{name:'450 W', price:50, stage:0, watts:450},
    p2:{name:'850 W', price:110, stage:0, watts:850},
    p3:{name:'1,600 W', price:280, stage:0, watts:1600},
    p4:{name:'4,000 W', price:1100, stage:2, watts:4000},
    p5:{name:'14,000 W', price:3900, stage:4, watts:14000}},
  picture:[
    ['dark',rounded(1,.6,.9,.04)],
    ['tint',box(.02,.4,.6,.5,.1)],
    ['steel',ring(.24,.015,-.1,.33,.46),ring(.14,.015,-.1,.33,.46),ring(.05,.015,-.1,.33,.46)],
    ['black',tube(.24,.24,.02,-.1,.33,.445,'z',24),box(.18,.14,.02,.34,.36,.46)]]},

/* removes is the heat it can clear, in watts */
cool:{
  name:'Cooler',
  options:{
    f1:{name:'Air cooler', price:30, stage:0, removes:400},
    f2:{name:'Tower fans', price:90, stage:0, removes:1000},
    f3:{name:'High-speed fans', price:350, stage:2, removes:3400},
    f4:{name:'Liquid loop', price:2400, stage:4, removes:13500}},
  picture:[
    ['steel',...repeat(14,i=>box(.9,.03,.5,0,.12+i*.055,-.1)),box(.4,.12,.4)],
    ['copper',...repeat(4,i=>tube(.03,.03,.95,-.3+i*.2,.02,-.1))],
    ...fan(.42,0,.5,.2),
    ['tint',box(.94,.06,.06,0,.94,.2)]]},

/* airflow helps the cooler, powerUse is multiplied with the power used */
case:{
  name:'Case',
  options:{
    k1:{name:'Steel case', price:0, stage:0, airflow:1, powerUse:1},
    k2:{name:'Mesh case', price:70, stage:0, airflow:1.1, powerUse:1},
    k3:{name:'Glass case', price:260, stage:2, airflow:1.1, powerUse:.96}},
  picture:[
    ['tint',box(1.1,1.3,.05,0,0,-.45),box(.05,1.3,.9,-.55),box(1.1,.05,.9),box(1.1,.05,.9,0,1.27)],
    ['glass',box(1.05,1.2,.03,0,.05,.45)],
    ['dark',box(.8,.9,.03,-.05,.25,-.4)],
    ...fan(.2,.25,.95,-.3)]},

/* heatFlow helps the cooler */
paste:{
  name:'Thermal paste',
  options:{
    t1:{name:'White paste', price:0, stage:0, heatFlow:1},
    t2:{name:'Silver paste', price:15, stage:0, heatFlow:1.06},
    t3:{name:'Liquid metal', price:80, stage:2, heatFlow:1.12}},
  picture:[
    ['white',tube(.16,.16,.8,0,.3,0,'',18),tube(.05,.12,.16,0,.14,0,'',14),tube(.03,.03,.14,0,0,0,'',10)],
    ['tint',tube(.165,.165,.4,0,.5,0,'',18)],
    ['dark',tube(.07,.07,.3,0,1.1,0,'',12),tube(.2,.2,.05,0,1.38,0,'',18)]]},

/* bonus is the extra compute, .04 is 4% */
net:{
  name:'Network card',
  options:{
    n1:{name:'Built-in port', price:0, stage:0, bonus:0},
    n2:{name:'10 Gb card', price:110, stage:0, bonus:.04},
    n3:{name:'100 Gb card', price:900, stage:2, bonus:.1},
    n4:{name:'400 Gb card', price:5200, stage:4, bonus:.16}},
  picture:[
    ['tint',box(1.2,.6,.04)],
    ['steel',box(.04,.75,.2,-.62,-.05),box(.32,.18,.16,-.45,.08,.08),box(.32,.18,.16,-.45,.34,.08),box(.34,.34,.1,.2,.14,.06)],
    ['copper',box(.6,.06,.05,.1,-.05)]]}};
