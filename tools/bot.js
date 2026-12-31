window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),30);
window.T={at(x,z){ray.at={x,z,t:1}},go(t,k,pts,r=0,c=0){tool={t,k,r};col=c;let out='';for(const p of pts){T.at(...p);const q=plan();out=q?.why||'';useIt()}tool=null;return out},
shed(){const o=[];o.push(T.go('item','meter',[[-6.5,-2.5]]),T.go('floor','slab',[[-3,-7],[3,-1]]),T.go('wall','timber',[[-4,-8],[4,0]],0,4),T.go('wall','door',[[1,0]],0,4),T.go('wall','window',[[-2.9,0]],0,4),T.go('wall','window',[[4,-3]],0,4),T.go('roof','pitch',[[-3,-7],[3,-1]],0,4));return o.join('|')+' cash '+S.cash+' stage '+S.st}};

T.put=(k,x,z,r=0,c=0)=>{const D=ITEM[k],[w,d]=r%2?[D.d,D.w]:[D.w,D.d];return T.go('item',k,[[x+w/2,z+d/2]],r,c)||'ok'};
T.fit=(i,spec,n=1)=>{const c=price(specCost(spec)*n);if(!afford(c))return 'poor';pay(c);i.spec=spec;i.n=n;changed(true);return i.why||'runs'};
T.inside=()=>{const o=[T.put('board',-4,-8),T.put('pc',-2,-8),T.put('router',0,-8),T.put('light',-1,-5),T.put('fan',3,-8),T.put('plant',3,-1),T.put('desk',-4,-3,1),T.put('sofa',-3,-5,3)];const i=L().items.find(i=>i.k==='pc');o.push(T.fit(i,bestSpec(1,1100)));return o.join('|')+' cash '+S.cash+' T '+C.T+' '+JSON.stringify(L().items.map(i=>i.k+':'+(i.why||'')))};
T.hall=()=>{S.cheat=1;S.st=4;const o=[],g=(...a)=>o.push(T.go(...a)||'ok'),p=(...a)=>o.push(T.put(...a));
g('floor','raised',[[-15,-25],[13,-7]]);g('wall','concrete',[[-16,-26],[14,-6]],0,1);g('wall','glass',[[-10,-6],[-2,-6]]);g('wall','door',[[1,-6]]);g('wall','roller',[[7,-6]],0,4);g('wall','window',[[14,-15]]);g('roof','sheet',[[-15,-25],[13,-7]],0,2);g('roof','solar',[[-15,-25],[13,-19]],0,2);g('roof','sky',[[-3,-13],[3,-11]]);
for(let r=0;r<3;r++)for(let i=0;i<10;i++)p(r===2?'dense':'rack',-10+i,-22+r*4,0);
p('bus',-16,-26,0,5);p('bus',13,-26,0,5);p('ups',-6,-26,0);p('ups',-3,-26);p('fibre',2,-26,0,8);p('swit',4,-26);p('fire',8,-26);p('screen',10,-8,3);p('cab',-16,-22,1,6);
for(let i=0;i<4;i++)p('crah',5+i*2,-12,0);for(let i=0;i<5;i++)p('light',-10+i*5,-20);for(let i=0;i<5;i++)p('light',-10+i*5,-12);p('desk',10,-10,1);p('plant',12,-7);
p('sub',18,-24,0,7);p('tower',20,-16);p('chill',18,-9,0,1);p('trafo',24,-9,0,7);p('gen',17,-5,0,5);p('wind',-24,-24);p('solar',-22,-14);p('solar',-22,-11);p('cam',15,-4);p('sign',-8,-2,0);p('post',5,-3);p('tree',-14,-2);p('tree',-20,-3);
g('floor','gravel',[[1,-5],[1,20]]);g('wall','fence',[[-18,2],[-4,2]]);
for(const i of L().items)if(ITEM[i.k].mach){i.spec=bestSpec(ITEM[i.k].mach,1e9);i.n=ITEM[i.k].max}
S.staff={tech:2,clean:2};changed();return o.filter(x=>x!=='ok').join('|')+' T '+C.T+' use '+C.sites.meadow.use+'/'+C.sites.meadow.sup+' rooms '+JSON.stringify(C.sites.meadow.rooms.filter(r=>r.ok).map(r=>[r.area,r.heat|0,r.cap|0]))+[...new Set(L().items.map(i=>i.why).filter(Boolean))]};
T.on=async()=>{localStorage.clear();S=fresh();noLock=true;$('intro').hidden=true};
T.site=k=>{S.cheat=1;S.sites[k]=S.sites[k]||land();S.cur=k;landNow='';setLand();if(!Object.keys(L().floor).length){T.shed();T.inside()}changed();pl.x=9;pl.z=9;pl.yaw=.72;pl.pitch=0};

T.edit=()=>{const o={},n=()=>L().items.length,see=l=>{look=l};tool=null;view=null;
const pc=L().items.find(i=>i.k==='pc');
see({t:'item',id:pc.id});move();o.moving=!!tool.me;T.at(0,-4);tool.r=0;useIt();o.moved=[pc.x,pc.z,pc.n,tool];
see({t:'item',id:pc.id});move();cancel();o.cancelled=tool;
tool={t:'paint'};col=7;const wk=Object.keys(L().wall)[0];see({t:'wall',k:wk});useIt();o.painted=L().wall[wk][1]===7;
tool={t:'sell'};const a=n(),m=S.cash;see({t:'item',id:pc.id});useIt();o.sold=[a-n(),S.cash-m];tool=null;doUndo();o.undone=[n()===a,S.cash];
tool={t:'sell'};const f=Object.keys(L().floor)[0];see({t:'floor',k:f});useIt();calc();o.floorGone=C.sites[S.cur].rooms.filter(r=>r.ok).length;o.why=L().items.find(i=>i.k==='pc').why;tool=null;doUndo();calc();o.back=C.T;
o.blocked=[T.put('gen',-3,-7),T.put('rack',10,10),T.put('pc',-4.0,-8),T.put('solar',-2,-2),T.put('light',10,10),T.put('meter',39,39),T.put('meter',40,0)];return o};

T.co=()=>{T.hall();S.cheat=0;S.nolim=0;S.cash=4.2e6;S.ins=23;S.clock='noon';S.sky.meadow={k:'clear',t:999};const g=lineOf(L());for(let x=-5;x<=0;x++){g.p[key(x,-10)]=1;g.p[key(x,-8)]=1;g.d[key(x,-10)]=1;g.d[key(x,-8)]=1}for(let z=-13;z<=-8;z++){g.p[key(-5,z)]=1;g.d[key(0,z)]=1}g.d[key(1,-13)]=1;for(let x=-8;x<=-5;x++)g.p[key(x,-13)]=1;
for(let i=0;i<5;i++)T.put('desk',-14+i*3,-9,0);changed();S.crew=['elec','eng','sci','buy'].map((k,i)=>({...applicant(),k,l:1+i}));
for(const s of [['write','see'],['plan','code'],['talk']]){S.pick.skills=s.filter(k=>SKILL[k]);if(!S.pick.skills.length)S.pick.skills=[Object.keys(SKILL)[0]];S.pick.size=2;S.pick.test=2;if(startRun()){S.run.done=S.run.work;step(.3);if(S.ready.length)launch(S.ready.shift())}}
for(let i=0;i<1200;i++){step(.5);S.cut=0;for(const q of L().items)q.bad=0;if(i%60===0){for(const o of [...S.offer])signUp(o)}}
for(const k of Object.keys(CARDS).slice(0,4))takeIdea(k);S.tech.comp=2;S.cash=Math.max(S.cash,3e6);changed();return JSON.stringify([C.T,S.live.length,S.cust.length,S.offer.length,S.riv.length,S.news.length,S.hist.length,C.tidy,C.morale,S.apps.length])};

/* a four-storey tower with stairs, lifts, a balcony, a terrace and a riser */
T.tower=()=>{S.cheat=1;S.st=4;const o=[],Z=n=>n*2000,g=(...a)=>o.push(T.go(...a)||'ok'),p=(...a)=>o.push(T.put(...a));
g('floor','slab',[[-7,-19],[7,-5]]);g('wall','concrete',[[-8,-20],[8,-4]],0,1);g('wall','glass',[[-6,-4],[-2,-4]]);g('wall','door',[[1,-4]]);p('stair',4,-18,0);p('lift',-8,-20,0);p('riser',-1,-20);
for(let n=1;n<4;n++){lev=n;const z=Z(n);if(n===1){p('pillar',9,-9);p('pillar',9,-15)}g('floor',n===3?'deck':'wood',[[-7,-19+z],[n===1?11:7,-5+z]]);
 if(n<3){g('wall',n===1?'brick':'glass',[[-8,-20+z],[8,-4+z]],0,n===1?4:0);if(n===1){g('wall','door',[[8,-7+z]]);g('wall','window',[[-5,-4+z]]);g('wall','window',[[3,-4+z]]);g('wall','rail',[[12,-20+z],[12,-4+z]]);g('wall','rail',[[8,-4+z],[12,-4+z]]);g('wall','rail',[[8,-20+z],[12,-20+z]])}p('stair',4,(n%2?-18:-18)+z-0,0);p('lift',-8,-20+z,0);if(n===1)p('riser',-1,-20+z)}
 else{for(const q of [[[-8,-20+z],[8,-4+z]]])g('wall','rail',q);p('lift',-8,-20+z,0);p('chill',-3,-18+z);p('solar',-2,-8+z);p('flower',2,-6+z);p('picnic',-6,-8+z)}}
lev=0;return o};
T.walk=(x,z,yaw,n=120,f=0)=>{pl.x=x;pl.z=z;pl.f=f;pl.yaw=yaw;pl.vx=pl.vz=0;const m=W3.move,o=[];for(let i=0;i<n;i++){m.f=1;frame(.05,true);if(i%20===19)o.push([pl.x.toFixed(1),pl.z.toFixed(1),pl.f,pl.y.toFixed(2)].join(' '))}m.f=0;return o};

/* where a slot on the bench is on the screen */
T.slot=id=>{const c=W3.bench.where(id);return c};

/* real pointer events on the bench: press at a, move in steps to b, let go */
T.ev=(n,x,y)=>cv.dispatchEvent(new PointerEvent(n,{clientX:x,clientY:y,pointerId:7,bubbles:true,button:0}));
T.run=(n=20)=>{for(let i=0;i<n;i++)frame(.016,true)};
T.drag=(a,b,n=24)=>{T.ev('pointerdown',...a);T.run(2);for(let i=1;i<=n;i++){T.ev('pointermove',a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);T.run(1)}T.run(20);T.ev('pointerup',...b);T.run(6)};
T.click=(x,y)=>{T.ev('pointermove',x,y);T.run(2);T.ev('pointerdown',x,y);T.ev('pointerup',x,y);T.run(4)};
/* build a whole desk computer by dragging only */
T.hand=()=>{const o=[],ok=(n,c,x)=>o.push((c?'ok ':'BAD ')+n+(x!==undefined?' '+JSON.stringify(x):'')),B=W3.bench,at=b=>B.seen(b.c),free0=()=>B.seen([lay().W/2+1.6,.2,.6]);const f=()=>F();
T.pc.asm=null;delete T.pc.asm;openBench(T.pc);T.run(10);step1='case';if(f().case!=='k1')pickUp('case','k1');T.run(5);
const shelf=(k,q)=>{step1=k;pickUp(k,q);T.run(5);return inHand};
const put=(k,q,slot)=>{shelf(k,q);T.click(...free0());const b=PH.bodies.find(b=>b.k===k);T.fall();ok(k+' dropped on bench',!inHand&&!!b&&b.still>.3,b&&b.c.map(v=>+v.toFixed(2)));if(!b)return;T.ev('pointermove',...at(b));T.run(1);const p=W3.bench.pick();if(p?.loose!==b)o.push('  under pointer: '+JSON.stringify(Object.keys(p||{}))+(p?.loose?.k||p?.part||p?.slot||''));
 T.ev('pointerdown',...at(b));T.run(3);const s=B.where(slot);if(!s){ok(k+' slot shown',false,inHand&&inHand.no);T.ev('pointerup',5,5);letGo();return}const a=at(b);for(let i=1;i<=24;i++){T.ev('pointermove',a[0]+(s[0]-a[0])*i/24,a[1]+(s[1]-a[1])*i/24);T.run(1)}T.run(20);T.ev('pointerup',...s);T.run(30);const v=f()[k];ok(k+' seated by dragging',Array.isArray(v)?cnt1(v)>0:!!v&&v!=='n1',v)};
put('board','b1','board');put('cpu','c1','cpu');f().paste='t1';f().dab=.52;touched();sync();put('cool',Object.keys(PART.cool.o)[0],'cool');put('ram','r1','ram0');put('gpu','g1','gpu0');put('disk','d1','disk');put('psu',Object.keys(PART.psu.o)[1],'psu');
step1='cab';sync();draw();T.fall();ok('loose cables hang from the supply',Object.keys(PH.ropes).length>=3,Object.values(PH.ropes).map(r=>[r.id,!!r.b,+r.p[58].toFixed(2)]));
for(const c of ['main','cpu','gpu','disk']){const r=PH.ropes[c]||PH.ropes[c+'0'];if(!r){ok(c+' cable exists',false,Object.keys(PH.ropes));continue}const e=(r.n-1)*3,a=B.seen([r.p[e],r.p[e+1],r.p[e+2]]);T.ev('pointermove',...a);T.run(1);const p=B.pick();T.ev('pointerdown',...a);T.run(3);const s=B.where('cab-'+c);if(!s||inHand?.k!=='cab'||inHand.o!==c){ok(c+' plug grabbed',false,[p&&Object.keys(p)[0],p?.plug||p?.part||p?.slot||p?.loose?.k,s,a]);T.ev('pointerup',...a);letGo();continue}for(let i=1;i<=24;i++){T.ev('pointermove',a[0]+(s[0]-a[0])*i/24,a[1]+(s[1]-a[1])*i/24);T.run(1)}T.run(20);T.ev('pointerup',...s);T.run(40);ok(c+' plugged in by dragging',!!f().cab[c])}
return o};
/* after T.hand: pull things apart again, rattle, start */
T.apart=()=>{const o=[],ok=(n,c,x)=>o.push((c?'ok ':'BAD ')+n+(x!==undefined?' '+JSON.stringify(x):'')),B=W3.bench,f=F(),end=r=>B.seen([r.p[57],r.p[58],r.p[59]]),pull=(a,b)=>{T.ev('pointermove',...a);T.drag(a,b)};
switchOn();T.run(30);ok('starts',!!f.ok,bn.msg);
T.run(40);T.click(400,400);T.run(40);ok('lid comes off with a click',!f.ok,step1);let r=PH.ropes.main;pull(end(r),B.seen([-1,.3,1.5]));T.fall();ok('cable pulled out by hand',!f.cab.main&&!f.ok&&!PH.ropes.main.b,[f.cab.main,f.ok,+PH.ropes.main.p[58].toFixed(2)]);
switchOn();ok('and it says so',bn.msg.some(t=>/main power/.test(t)),bn.msg);
seat('cab-main');T.run(60);
step1='gpu';sync();draw();const g=B.seen([lay().gpu(0)[0]-.7,.95,lay().gpu(0)[1]]);T.ev('pointermove',...g);T.run(1);const p=B.pick();pull(g,B.seen([lay().W/2+1.8,.2,.5]));T.fall();const b=PH.bodies.find(b=>b.k==='gpu');ok('card pulled out by hand and lies on the bench',!f.gpu[0]&&!!b&&!PH.within(b)&&b.still>.3,[p&&(p.part||p.slot||p.plug),f.gpu,b&&b.c.map(v=>+v.toFixed(2))]);
ok('its cable hangs loose',PH.ropes.gpu&&!PH.ropes.gpu.b,Object.keys(PH.ropes));
if(b){const a=B.seen(b.c);T.ev('pointermove',...a);T.ev('pointerdown',...a);T.run(3);const s=B.where('gpu0');for(let i=1;i<=20;i++){T.ev('pointermove',a[0]+(s[0]-a[0])*i/20,a[1]+(s[1]-a[1])*i/20);T.run(1)}T.run(20);T.ev('pointerup',...s);T.run(40);ok('and goes back in',!!f.gpu[0],f.gpu)}
seat('cab-gpu');const n=PH.body('ram','r1',psz('ram','r1'),[.2,2.4,1.2],0);T.fall();ok('dropped stick lies in the case',PH.within(n)&&n.still>.3,[...n.c.map(v=>+v.toFixed(2)),n.still,n.mv]);switchOn();ok('and rattles',bn.msg.some(t=>/rattling/.test(t)),bn.msg);PH.drop(n);switchOn();ok('starts again',!!f.ok,bn.msg);
let mx=0,t0=performance.now();for(let i=0;i<60;i++){const a=performance.now();PH.step(1/60);mx=Math.max(mx,performance.now()-a)}for(const q of Object.values(PH.ropes))q.still=0;const t1=performance.now();for(let i=0;i<30;i++){for(const q of Object.values(PH.ropes))q.still=0;PH.step(1/60)}ok('physics cost',true,{moving:+((performance.now()-t1)/30).toFixed(2)});return o};
T.fall=()=>{for(let i=0;i<260;i++)PH.step(1/60);T.run(2)};
