/* Bare Acre: state, rules, simulation */
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const fmt=n=>{n=+n||0;return n<1000?String(Math.floor(n)):n<1e6?(n/1e3).toFixed(n<1e4?1:0)+'k':n<1e9?(n/1e6).toFixed(n<1e7?1:0)+'m':(n/1e9).toFixed(1)+'bn'},usd=n=>'$'+fmt(n),kw=n=>n<10?(+n).toFixed(1):fmt(n);
const HALF=20; /* cells from the middle to the edge of the plot: 80 m across */
const land=()=>({floor:{},wall:{},roof:{},items:[]});
const SPEC={board:'b1',cpu:'c1',ram:'r1',ramN:2,gpu:'g1',gpuN:1,disk:'d1',psu:'p1',cool:'f1'};
const fresh=()=>({v:1,cash:Start.money,t:60,id:1,st:0,sites:{[START_LAND]:land()},cur:START_LAND,staff:{},live:[],run:null,trust:Start.trust,best:0,peak:0,won:0,
name:Start.name,ai:Start.modelName,pick:{name:'',size:0,data:0,skills:['write'],test:1,mood:'curious'},trend:{write:1,code:1.2,see:.8,talk:1,plan:.9,sci:.7},tt:100,
share:40,cheat:0,nolim:0,clock:'cycle',cut:0,nextCut:260,nextBad:150,wire:{p:'#d9822b',d:'#3f6fa8'},made:{},cards:{},seen:{},tech:{},ins:0,jobs:[],lastJob:'',done:0,ready:[],launches:0,rec:0,lastScore:0,good:0,recalls:0,top:0,nightLaunch:0,tune:{n:0,t:0},bestTune:0,rush:0,crates:{},nextCrate:40,opened:0,first:{},earned:0,stars:0,mile:0,best0:0,sky:{},cust:[],offer:[],nextOffer:140,signed:0,renew:0,riv:[],news:[],crew:[],apps:[],nextApp:110,hist:[],nh:0,met:{},spy:'',ix:1,iy:1,sens:1,ts:Date.now(),px:0,pz:14,yaw:0});
let S=fresh(),C={T:0,inc:0,sites:{},N:0,morale:50,fill:1,green:0,tidy:0},DEMO=null;
const L=()=>DEMO||S.sites[S.cur],byId=id=>L().items.find(i=>i.id===id);
const off=()=>(1-.05*(S.staff.buy||0))*M.cost,price=n=>S.cheat?0:Math.round(n*off()),afford=n=>S.cheat||S.cash>=n,pay=n=>{if(!S.cheat)S.cash-=n},open=o=>S.cheat||(o.st||0)<=S.st;
/* ---- geometry of the plot ---- */
const key=(i,j)=>i+','+j,cellAt=(x,z)=>[Math.floor(x/2),Math.floor(z/2)],inPlot=(i,j)=>{const f=stOf(j);j-=f*UP;return f>=0&&f<MAXF&&i>=-HALF&&i<HALF&&j>=-HALF&&j<HALF};
/* storeys: an upper floor sits in the same grid, UP cells further along. Every rule about rooms, walls and reach then works on it unchanged */
const UP=1000,MAXF=5,stOf=j=>Math.round(j/UP)||0,stZ=z=>Math.round(z/(UP*2))||0,above=(k,n=1)=>{const [i,j]=k.split(',').map(Number);return key(i,j+UP*n)},covered=(l,k)=>l.roof[k]||l.floor[above(k)];
const FLN=['Ground floor','First floor','Second floor','Third floor','Fourth floor'],topF=(l=L())=>{let t=0;for(const k in l.floor){const f=stOf(+k.slice(k.indexOf(',')+1));if(f>t)t=f}return t};
/* what a staircase or riser takes up on the floor above it */
const holes=l=>l.items.filter(i=>ITEM[i.k]?.stairs||ITEM[i.k]?.riser).map(i=>{const r=rect(i);return[r[0],r[1]+UP*2,r[2],r[3]+UP*2]}),inHole=(l,i,j)=>holes(l).some(r=>r[2]-r[0]>1&&r[0]<i*2+2&&r[2]>i*2&&r[1]<j*2+2&&r[3]>j*2);
/* an upper floor needs a floor below, a neighbour that has one, or a column within 4 m */
const held=(l,i,j)=>{const b=(a,c)=>{const f=l.floor[key(a,c-UP)];return!!f&&!!FLOOR[f[0]].base};return b(i,j)||b(i+1,j)||b(i-1,j)||b(i,j+1)||b(i,j-1)||l.items.some(t=>ITEM[t.k]?.column&&Math.abs(Math.floor(t.x/2)-i)<=2&&Math.abs(Math.floor(t.z/2)-(j-UP))<=2)};
const loose=l=>Object.keys(l.floor).some(k=>{const [i,j]=k.split(',').map(Number);return stOf(j)>0&&!held(l,i,j)});
const floorAt=(x,z,l=L())=>l.floor[key(...cellAt(x,z))],levelAt=(x,z)=>{const f=floorAt(x,z);return f?FLOOR[f[0]].y:0};
const dims=i=>i.r%2?[ITEM[i.k].d,ITEM[i.k].w]:[ITEM[i.k].w,ITEM[i.k].d];
const rect=i=>{const [w,d]=dims(i);return[i.x,i.z,i.x+w,i.z+d]};
/* a wall edge is h,i,j (along x at z=2j) or v,i,j (along z at x=2i) */
const between=(i,j,a,b)=>a>i?`v,${i+1},${j}`:a<i?`v,${i},${j}`:b>j?`h,${i},${j+1}`:`h,${i},${j}`;
function rooms(l){const seen={},out=[];for(const k in l.floor){if(seen[k]||!FLOOR[l.floor[k][0]].base)continue;const q=[k],cells=[];seen[k]=1;let ok=true;
  while(q.length){const c=q.pop(),[i,j]=c.split(',').map(Number);cells.push(c);if(!covered(l,c))ok=false;
    for(const [a,b] of [[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){const w=l.wall[between(i,j,a,b)];if(w&&WALL[w[0]].seal)continue;const n=key(a,b),f=l.floor[n];if(!f||!FLOOR[f[0]].base){ok=false;continue}if(!seen[n]){seen[n]=1;q.push(n)}}}
  out.push({cells,ok,id:out.length})}return out}
/* can an item stand here? Returns the reason if not */
function why(k,x,z,r,me){const D=ITEM[k],l=L(),[w,d]=r%2?[D.d,D.w]:[D.w,D.d];let y=null,base=0,n=0;const fl=stZ(z+d/2),z0=fl*UP*2;
  if(x<-HALF*2||z-z0<-HALF*2||x+w>HALF*2||z-z0+d>HALF*2)return 'That is outside your land';
  for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++){const f=floorAt(a+.5,b+.5),v=f?FLOOR[f[0]].y:0;n++;if(f&&FLOOR[f[0]].base)base++;if(y===null)y=v;else if(y!==v)return 'The ground is not level here'}
  if(fl&&base<n)return 'There is no floor under all of it';
  if(D.stairs&&fl>=MAXF-1)return 'Five floors is as high as you can go';
  if(holes(l).some(r=>!(D.riser&&r[2]-r[0]===1&&r[0]===x&&r[1]===z)&&x<r[2]&&x+w>r[0]&&z<r[3]&&z+d>r[1]))return 'Something comes up through the floor here';
  if(D.stairs||D.riser){for(const i of l.items){const [p,q,s,t]=rect(i);if(i!==me&&!ITEM[i.k].top&&x<s&&x+w>p&&z+UP*2<t&&z+UP*2+d>q)return `The ${ITEM[i.k].n.toLowerCase()} upstairs is in the way`}if(D.stairs&&l.wall[r%2?`v,${x/2+1},${z/2+UP}`:`h,${x/2},${z/2+1+UP}`])return 'A wall upstairs is in the way'}
  if(D.inn&&base<n)return 'This needs a foundation under all of it';
  if(D.top)for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)if(!covered(l,key(...cellAt(a+.5,b+.5))))return 'This hangs from a roof';
  if(D.out&&fl&&!D.deck)return 'This belongs on the ground';
  if(D.out&&base&&!fl)return 'This belongs outdoors, off the foundation';
  if(D.out)for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)if(covered(l,key(...cellAt(a+.5,b+.5))))return 'This needs open sky';
  for(let a=x+1;a<x+w;a++)if(a%2===0)for(let b=z;b<z+d;b++)if(l.wall[`v,${a/2},${Math.floor(b/2)}`])return 'A wall is in the way';
  for(let b=z+1;b<z+d;b++)if(b%2===0)for(let a=x;a<x+w;a++)if(l.wall[`h,${Math.floor(a/2)},${b/2}`])return 'A wall is in the way';
  for(const i of l.items){if(i===me||!!ITEM[i.k].top!==!!D.top)continue;const [p,q,s,t]=rect(i);if(x<s&&x+w>p&&z<t&&z+d>q)return `The ${ITEM[i.k].n.toLowerCase()} is in the way`}
  return ''}
/* ---- machines ---- */
const P=(s,k)=>(PART[k].o[s[k]]||Object.values(PART[k].o)[0]);
const coolOf=s=>Math.round(P(s,'cool').w*P(s,'case').air*P(s,'paste').k);
const specCost=(s)=>s?P(s,'case').cost+P(s,'paste').cost+P(s,'net').cost+P(s,'board').cost+P(s,'cpu').cost+P(s,'ram').cost*s.ramN+P(s,'gpu').cost*s.gpuN+P(s,'disk').cost+P(s,'psu').cost+P(s,'cool').cost:0;
function check(s,cls){const b=P(s,'board'),c=P(s,'cpu'),g=P(s,'gpu'),w=Math.round((c.w+g.w*s.gpuN+s.ramN*5+30)*P(s,'case').eco),raw=g.c*s.gpuN,e=[],lim=[];
  if(b.c!==cls)e.push(cls===1?'A desk computer needs a basic or workstation board':cls===2?'A server rack needs a server board':'A dense rack needs a dense board');
  if(c.sock!==b.sock)e.push(`The processor fits socket ${c.sock}, but the board has socket ${b.sock}`);
  if(s.ramN>b.ram)e.push(`The board has ${b.ram} memory slots`);if(s.gpuN>b.gpu)e.push(`The board has ${b.gpu} card ${b.gpu>1?'slots':'slot'}`);
  if(P(s,'psu').w<w)e.push(`It draws ${w} W, more than the power supply gives`);if(coolOf(s)<w-30)e.push(`The cooler cannot remove ${w-30} W`);
  const f=[['processor',c.p/(g.p*s.gpuN)],['memory',P(s,'ram').gb*s.ramN/(g.gb*s.gpuN)],['storage',P(s,'disk').s/(raw*.1)]].map(([n,v])=>[n,Math.min(1,v)]).sort((a,b)=>a[1]-b[1]);
  return{e,w,raw,eff:f[0][1],lim:f[0][1]<.995?f[0][0]:'',c:e.length?0:raw*f[0][1]*(1+P(s,'net').g)}}
/* best build for a budget: tries every sensible mix */
function bestSpec(cls,budget){let top=null,tv=0;const ok=o=>open(o);for(const b in PART.board.o){const B=PART.board.o[b];if(B.c!==cls||!ok(B))continue;for(const c in PART.cpu.o){const Q=PART.cpu.o[c];if(Q.sock!==B.sock||!ok(Q))continue;for(const g in PART.gpu.o){if(!ok(PART.gpu.o[g]))continue;for(let n=1;n<=B.gpu;n++)for(const r in PART.ram.o)for(let m=2;m<=B.ram;m*=2){const s={board:b,cpu:c,ram:r,ramN:m,gpu:g,gpuN:n};const raw=PART.gpu.o[g].c*n,w=Q.w+PART.gpu.o[g].w*n+m*5+30;
    s.disk=Object.keys(PART.disk.o).find(k=>PART.disk.o[k].s>=raw*.1);s.psu=Object.keys(PART.psu.o).find(k=>PART.psu.o[k].w>=w);s.cool=Object.keys(PART.cool.o).find(k=>PART.cool.o[k].w>=w-30);if(!s.disk||!s.psu||!s.cool||!ok(P(s,'disk'))||!ok(P(s,'psu'))||!ok(P(s,'cool')))continue;
    const k=check(s,cls),v=k.c,t=specCost(s);if(t<=budget&&(v>tv+1e-6||(top&&Math.abs(v-tv)<1e-6&&t<specCost(top)))){tv=v;top=s}}}}}if(top){const t=specCost(top);for(const n in PART.net.o){const c=PART.net.o[n].cost;if(c&&ok(PART.net.o[n])&&c<=t*.12&&t+c<=budget)top.net=n}}return top}
/* ---- one site ---- */
let sunNow=1,windNow=1;
function calcSite(id){const l=S.sites[id],W=sky0(id),K={cool:SITE[id].cool*W.cool,sun:SITE[id].sun*W.sun*(1+gainOf('sunny')),wind:SITE[id].wind*W.wind},np=nets(l,'p'),nd=nets(l,'d'),nw=nets(l,'w'),chs=l.items.filter(i=>ITEM[i.k].chill).map(i=>onNet(nw,i)),hs=l.items.filter(i=>ITEM[i.k].chilled).map(i=>onNet(nw,i)),pts=l.items.filter(i=>ITEM[i.k].port).map(i=>onNet(nd,i)),R=rooms(l),of={};R.forEach(r=>{r.heat=0;r.cool=0;r.air=0;r.hand=0;r.cells.forEach(c=>of[c]=r)});
  let sup=0,back=0,use=0,port=0,chill=0,sunk=0,fuel=0,fire=0,cam=0;const pd=[],mc=[];
  for(const k in l.roof)if(ROOF[l.roof[k][0]].sun)sunk+=ROOF[l.roof[k][0]].sun*K.sun*sunNow;
  for(const i of l.items){const D=ITEM[i.k],[a,b]=dims(i),r=of[key(...cellAt(i.x+a/2,i.z+b/2))];i.room=r&&r.ok?r.id:-1;i.why='';
    if(D.kw){if(!S.cut||D.back)sup+=D.kw;if(D.fuel)fuel+=D.fuel}if(D.back)back+=D.back;if(D.sun)sunk+=D.sun*K.sun*sunNow;if(D.wind)sunk+=D.wind*K.wind*windNow;
    if(D.port&&r?.ok)port+=D.port;if(D.fire&&r?.ok)fire=1;if(D.cam)cam=1;if(D.chill||D.chilled){const s=onNet(nw,i);i.tw=(D.chill?hs:chs).some(o=>meets(o,s))}if(D.chill)chill+=D.chill*(i.tw?1.3:1);if(D.use)use+=D.use;
    if(D.pdu&&r?.ok)pd.push({i,left:D.pdu,r:D.r,s:onNet(np,i)});if(D.mach)mc.push(i);
    if(r?.ok&&D.cool){if(D.chilled)r.hand+=D.cool*(i.tw?1.3:1);else r.cool+=D.cool}}
  if(S.cut)sup+=back-l.items.reduce((a,i)=>a+(ITEM[i.k].kw&&ITEM[i.k].back?ITEM[i.k].back:0),0);
  const ports=port;let T=0,on=0;
  for(const i of mc){const D=ITEM[i.k];i.kwh=0;i.c=0;i.pd=null;i.tp=i.td=false;if(!i.spec||!i.n){i.why='No parts fitted yet';continue}const k=check(i.spec,D.mach);i.raw=k.c*i.n*(i.hb||1);const w=k.w*i.n/1000*M.watt;
    if(k.e.length){i.why='Its parts do not fit together';continue}if(i.bad){i.why='Broken. It needs a repair';continue}
    if(i.room<0){i.why='The room is not closed. It needs walls and a roof all round';continue}
    const cx=i.x+.5,cz=i.z+.5;const sp=onNet(np,i),lk=p=>meets(p.s,sp);let p=pd.filter(p=>lk(p)||Math.hypot(p.i.x-cx,p.i.z-cz)<=p.r).sort((a,b)=>lk(b)-lk(a)||Math.hypot(a.i.x-cx,a.i.z-cz)-Math.hypot(b.i.x-cx,b.i.z-cz));const q=p.find(p=>p.left>=w);
    if(!q&&!S.nolim){i.why=p.length?'The power boards nearby are full':'No power board in reach';continue}if(q){q.left-=w;i.pd=q.i.id;i.tp=lk(q)}{const s=onNet(nd,i);i.td=pts.some(o=>meets(o,s))}
    if(port<=0&&!S.nolim){i.why='No free network port';continue}port--;i.kwh=w;use+=w;R[i.room].heat+=w;on++}
  const eng=1+.08*(S.staff.eng||0),hand=R.reduce((a,r)=>a+(r.ok?r.hand:0),0),cs=hand?Math.min(1,chill/hand):0;
  for(const r of R)if(r.ok){let a=0;for(const c of r.cells)a+=FLOOR[l.floor[c][0]].air||0;r.area=r.cells.length*4;r.cap=(r.area*.08*K.cool+r.cool+r.hand*cs)*(1+a/r.cells.length)*eng*M.cool;r.eff=S.nolim?1:r.heat<=r.cap?1:Math.max(.1,r.cap/r.heat);r.temp=18+16*Math.min(3,r.heat/Math.max(.1,r.cap))}
  const total=sup+sunk,pr=S.nolim?1:use>0?Math.min(1,total/use):1,dust=1+.04*(S.staff.clean||0);
  for(const i of mc)if(i.kwh){i.eff=R[i.room].eff;i.temp=R[i.room].temp;i.c=i.raw*i.eff*pr*dust*M.comp*(1+(.1+gainOf('loom'))*(i.tp+i.td));T+=i.c;if(i.c<=0)i.why='No electricity';else if(pr<.99)i.why='Not enough electricity';else if(i.eff<.95)i.why='The room is too hot'}
  const bill=Math.max(0,Math.min(use,total)-sunk)*.03+(S.cut||use>total-20?fuel:fuel*.25);
  return{T,use,sunk,tidy:mc.filter(i=>i.tp&&i.td).length,sup:total,ports,used:on,rooms:R,chill,hand,bill,fire,cam,pr,n:mc.length}}
const slots=()=>4,perSkill=()=>1+Math.min(4,Math.floor((S.cheat?6:S.st)/1.5));
const fade=a=>.35+.65*Math.exp(-a/(480*M.fade));
const worth=m=>{let s=0;m.skills.forEach((k,i)=>s+=S.trend[k]*(i?.45:1)*leadMul(k));return SIZE[m.size].inc*m.q*fade(m.age)*s*(.5+S.trust/125)*(1+.05*(S.staff.care||0))*modelMul(m)};
const useOf=m=>SIZE[m.size].use*(m.mood==='brisk'?.85:1)*(1-gainOf('distil'));
function calc(){crewCalc();mods();C.sites={};let T=0,bill=0,su=0,us=0,td=0,mn=0;for(const k in S.sites){const c=C.sites[k]=calcSite(k);T+=c.T;bill+=c.bill;su+=Math.min(c.sunk,c.use);us+=c.use;td+=c.tidy;mn+=c.n}C.green=us?su/us:0;C.tidy=mn?td/mn:0;
  const cu=S.cust.reduce((a,c)=>a+(servedOk(c)?c.use:0),0),need=cu+S.live.reduce((a,m)=>a+useOf(m),0),srv=Math.min(need,T*S.share/100),fill=need?srv/need:0;C.fill=need?fill:1;let inc=0,cin=0;for(const m of S.live){m.now=worth(m)*fill;inc+=m.now}for(const c of S.cust){c.now=servedOk(c)?c.pay*1.6*M.inc*(.5+c.hap/200)*fill*(1+.03*lv('word')):0;cin+=c.now}
  C.T=T;const rest=Math.max(0,T-srv-lent()),busy=S.run&&S.run.done<S.run.work,train=busy?rest:0,rent=busy?0:1.1*Math.pow(rest,.66)*M.rent;const wage=wages();
  Object.assign(C,{T,need,srv,fill,train:train*(1+.1*(S.staff.sci||0))*M.train,rent,models:inc,cin,cu:cu*fill,wage,bill,inc:inc+cin+rent-wage-bill});S.peak=Math.max(S.peak,T)}
/* ---- the building process, stage by stage ---- */
const cnt=k=>L().items.filter(i=>i.k===k).length,anyCnt=k=>Object.values(S.sites).reduce((a,l)=>a+l.items.filter(i=>i.k===k).length,0);
const area=()=>Math.max(0,...Object.values(C.sites).map(c=>c.rooms.filter(r=>r.ok).reduce((a,r)=>a+r.cells.length*4,0)));
const storeys=()=>Math.max(0,...Object.values(S.sites).map(l=>Object.keys(l.floor).length?topF(l)+1:0));
const base=()=>Object.values(L().floor).filter(f=>FLOOR[f[0]].base).length*4;
/* ---- time ---- */
let hook={};
function step(dt){S.t+=dt;calc();if(!S.cheat)S.cash=Math.max(0,S.cash+C.inc*dt);
  for(const m of S.live)m.age+=dt;S.trust=Math.min(100,S.trust+dt*(.03+.02*(S.staff.care||0)+(Object.values(C.sites).some(c=>c.cam)?.02:0)+.02*(S.staff.guard||0)));
  if((S.tt-=dt)<=0){S.tt=110;for(const k in S.trend)S.trend[k]=+rnd(.65,1.5).toFixed(2);const b=Object.keys(S.trend).sort((a,b)=>S.trend[b]-S.trend[a])[0];hook.toast?.(`Customers want ${SKILL[b].toLowerCase()} right now`);hook.redraw?.()}
  if(S.st>=3&&!S.nolim){if(S.cut>0){S.cut-=dt;if(S.cut<=0){S.cut=0;hook.toast?.('The grid is back')}}else if((S.nextCut-=dt)<=0){S.nextCut=rnd(260,420);S.cut=22*(1-gainOf('grid'));hook.toast?.('Power cut. Batteries and generators are carrying you');hook.alarm?.()}}
  if(!S.nolim&&(S.nextBad-=dt)<=0){const f=Object.values(C.sites).some(c=>c.fire);S.nextBad=rnd(110,190)*(f?2:1)*(1+gainOf('seal'));const a=[];for(const k in S.sites)for(const i of S.sites[k].items)if(i.kwh&&!i.bad)a.push([i,k]);if(a.length>1){const [i,k]=a[Math.random()*a.length|0];i.bad=S.t;i.flt=['a seized fan','a loose memory stick','a tired power supply','a frayed cable','dust in the cooler'][Math.random()*5|0];hook.toast?.(`A ${ITEM[i.k].n.toLowerCase()} stopped at ${SITE[k].n}: ${i.flt}`);hook.changed?.()}}
  if(S.staff.tech)for(const k in S.sites)for(const i of S.sites[k].items)if(i.bad&&S.t-i.bad>34/S.staff.tech){i.bad=0;hook.toast?.(`A drone repaired the ${ITEM[i.k].n.toLowerCase()}`);hook.changed?.()}
  if(!S.cheat&&S.cash<500&&C.inc<1){if((S.low=(S.low||0)+dt)>25){S.low=0;S.cash+=1500;hook.toast?.('A neighbour believes in you and lends a hand. +$1.5k')}}else S.low=0;
  if(S.run){S.run.done+=C.train*dt;if(S.run.done>=S.run.work&&S.ready.length<3){const r=S.run;S.run=null;r.q=DATA[r.data].q*(r.mood==='curious'?1.06:1)*rnd(.94,1.06);if(S.spy&&r.skills.includes(S.spy)){r.q*=1.12;S.spy=''}S.ready.push(r);hook.ready?.(r)}}
  depthStep(dt);playStep(dt);
  hook.stage?.()}
const workOf=p=>SIZE[p.size].work*(1+.4*(p.skills.length-1))*TEST[p.test].w,dataCost=p=>price(SIZE[p.size].data*DATA[p.data].m);
/* ---- undo ---- */
/* a saved game may hold kinds of things that are no longer in the game: leave those out */
/* a save can hold things that have since left the configuration. They are dropped, and the rest of the save goes on working */
const tidy=o=>{if(o.mix)o.mix=[].concat(o.mix).slice(0,8);for(const s of [...Object.values(o.dft||{}),...(o.plans||[]).map(p=>p.s)]){for(const [g,T] of [['floor',FLOOR],['wall',WALL],['roof',ROOF]])for(const k in s[g])if(!T[s[g][k][0]])delete s[g][k];s.items=s.items.filter(i=>ITEM[i.k]);for(const i of s.items)if(i.spec)for(const k in i.spec)if(PART[k]&&!PART[k].o[i.spec[k]])i.spec[k]=Object.keys(PART[k].o)[0]}
  const only=(t,T)=>{for(const k in t||{})if(!T[k])delete t[k]};only(o.sites,SITE);if(o.sites&&!Object.keys(o.sites).length)o.sites={[START_LAND]:land()};if(o.sites&&!o.sites[o.cur])o.cur=Object.keys(o.sites)[0];only(o.crates,SITE);only(o.staff,STAFF);only(o.cards,CARDS);only(o.tech,TECH);for(const k in o.sky||{})if(!SITE[k]||!SKY[o.sky[k].k])delete o.sky[k];
  for(const k of ['crew','apps'])if(o[k])o[k]=o[k].filter(p=>STAFF[p.k]&&TRAIT[p.tr]);
  for(const s of Object.values(o.sites||{})){for(const [g,T] of [['floor',FLOOR],['wall',WALL],['roof',ROOF]])for(const k in s[g]||{})if(!T[s[g][k][0]])delete s[g][k];s.items=(s.items||[]).filter(i=>ITEM[i.k]);for(const i of s.items)if(i.spec)for(const k in i.spec)if(PART[k]&&!PART[k].o[i.spec[k]])i.spec[k]=Object.keys(PART[k].o)[0]}if(o.clip&&!ITEM[o.clip.k])o.clip=null;return o};
const past=[];const snap=()=>{past.push(JSON.stringify([S.cur,L(),S.cash]));if(past.length>40)past.shift()};
const undo=()=>{const p=past.pop();if(!p)return false;const [c,l,m,g]=JSON.parse(p);S.sites[c]=l;if(!S.cheat)S.cash=Math.max(S.cash-(g||0),m);return true};
/* money the last step brought in, so undoing it takes that money back */
const gained=v=>{const e=JSON.parse(past.pop());e[3]=v;past.push(JSON.stringify(e))};
