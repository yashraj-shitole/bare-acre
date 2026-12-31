/* FITTINGS: details the game adds by itself. They cost nothing and are never in a menu, but you can change how they look here */

const Fittings={
/* the front of a simple server */
srv:[
  ['serv',serverFace()],
  ['led',box(.012,.13,.01,-.33,-.065,.027)],
  ['steel',box(.018,.15,.03,-.363,-.075,.035),box(.018,.15,.03,.363,-.075,.035)],
  ['paint',patchWire(.28,.02),patchWire(.31,-.03)]],

/* any server seen from more than a few steps away */
srvL:[
  ['serv',serverFace()],
  ['led',box(.012,.13,.01,-.33,-.065,.027)]],

/* the front of a server with two fans */
srv2:[
  ['serv',serverFace()],
  ['black',tube(.075,.075,.03,-.2,0,.03,'z',18),tube(.075,.075,.03,0,0,.03,'z',18)],
  ['steel',ring(.078,.006,-.2,0,.045),ring(.078,.006,0,0,.045),ring(.04,.005,-.2,0,.047),ring(.04,.005,0,0,.047),box(.018,.15,.03,-.363,-.075,.035),box(.018,.15,.03,.363,-.075,.035)],
  ['led',box(.012,.13,.012,-.33,-.065,.03),box(.2,.012,.012,.2,.07,.03)],
  ['paint',patchWire(.28,.02),patchWire(.31,-.03)]],

/* the front of a liquid cooled server */
srv3:[
  ['serv',serverFace()],
  ['copper',box(.3,.12,.03,-.12,-.06,.03)],
  ['led',box(.012,.13,.012,-.33,-.065,.03),box(.28,.014,.012,-.12,.066,.035)],
  ['rubber',patchWire(-.36,0,.014),patchWire(-.33,.04,.014)],
  ['steel',box(.018,.15,.03,.363,-.075,.035)]],

/* a delivery waiting in the yard */
crate:[
  ['wood',box(.8,.7,.8),box(.86,.08,.86),box(.86,.08,.86,0,.64)],
  ['orange',box(.12,.74,.88),box(.88,.74,.12)],
  ['beam',tube(.05,.09,9,0,.7,0)]],

/* a plain bar, stretched to make cables and pipes */
tray:[
  ['paint',box(1,1,1,0,-.5)]],

/* the steel edge of an upper floor */
edge:[
  ['steel',box(2.04,.2,.05,1,-.03,-.025),box(2.04,.03,.1,1,-.03,-.05),box(2.04,.03,.1,1,.15,-.05)]],

/* the railing round a stairwell */
guard:[
  ['steel',box(.045,.045,4,-.97,1.03),box(.045,.045,4,.97,1.03),box(1.98,.045,.045,0,1.03,1.97),...[-1.97,-.66,.66,1.97].flatMap(z=>[box(.04,1.05,.04,-.97,0,z),box(.04,1.05,.04,.97,0,z)])],
  ['glass',box(.018,.84,3.9,-.97,.1),box(.018,.84,3.9,.97,.1),box(1.9,.84,.018,0,.1,1.97)]],

/* the board along the edge of a flat roof */
fascia:[
  ['paint',box(2.24,.3,.06,1,-.08,-.13)]],

/* the gutter of a pitched roof */
gutter:[
  ['white',box(2.1,.1,.09,1,-.27,-.42),box(2.1,.17,.03,1,-.24,-.36)]],

/* a drainpipe */
down:[
  ['white',tube(.045,.045,STOREY-.05,0,0,0,'',10),box(.12,.04,.12,0,.5),box(.12,.04,.12,0,2)]],

/* the post where two walls meet */
cpost:[
  ['paint',box(.2,STOREY,.2)]],

/* the stone corner of a brick wall */
quoin:[
  ['cpaint',...repeat(8,i=>box(i%2?.34:.26,.38,i%2?.26:.34,0,i*.4))]],

/* the little roof over an outside door */
porch:[
  ['steel',box(1.5,.05,.85,1,2.62,-.5),box(.05,.05,.8,.35,2.5,-.5),box(.05,.05,.8,1.65,2.5,-.5)],
  ['concrete',box(1.4,.09,.7,1,0,-.46)],
  ['dark',box(.12,.2,.1,1.85,1.95,-.2)],
  ['lamp',box(.08,.13,.06,1.85,1.98,-.26)]],

/* a vent on a flat roof */
vent:[
  ['steel',tube(.22,.22,.5,1,.1,1),tube(.36,.36,.05,1,.72,1),tube(.05,.05,.14,1,.6,1)],
  ['dark',box(.6,.12,.6,1,.08,1)]],

/* a cooling unit on a flat roof */
rtu:[
  ['white',rounded(1.5,.8,1.1,.05,1,.2,1)],
  ['black',tube(.36,.36,.05,.72,.98,1),...repeat(8,i=>box(.03,.55,.02,.5+i*.09,.3,1.56))],
  ['steel',ring(.36,.02,.72,1.04,1,Math.PI/2),box(1.6,.12,1.2,1,.1,1)]],

/* what a tray hangs from indoors */
hang:[
  ['steel',box(.018,1,.018,-.2,0),box(.018,1,.018,.2,0)]],

/* what a tray stands on outdoors */
leg:[
  ['steel',box(.09,1,.09),box(.5,.02,.12,0,.98)],
  ['concrete',box(.34,.04,.34)]],

/* the delivery lorry */
truck:[
  ['paint',rounded(2.1,1.9,1.7,.12,0,.55,2.7)],
  ['white',box(2.3,2.4,5.2,0,.8,-.9)],
  ['steel',box(2.34,.08,5.24,0,.76,-.9),box(2.34,.08,5.24,0,3.18,-.9),box(1.4,.2,7,0,.5,0)],
  ['black',box(1.9,.75,.04,0,1.5,3.54),box(2.13,.6,.7,0,1.55,2.95)],
  ['lamp',box(.3,.16,.05,-.75,.8,3.56),box(.3,.16,.05,.75,.8,3.56)],
  ['orange',box(.3,.12,.05,-.8,.62,-3.52),box(.3,.12,.05,.8,.62,-3.52)],
  ...[[-.95,2.6],[.95,2.6],[-.95,-1.6],[.95,-1.6],[-.95,-2.5],[.95,-2.5]].flatMap(([x,z])=>wheel(x,z,.42))]};
