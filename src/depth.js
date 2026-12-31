/* Bare Acre: weather, trays and pipes, customers, rivals, people, research */
/* ---- weather, one sky for each site ---- */
const skyOf=id=>S.sky[id]||(S.sky[id]={k:'clear',t:150}),sky0=id=>SKY[skyOf(id).k];
function skyStep(dt){for(const id in S.sites){const w=skyOf(id);if((w.t-=dt)<=0){const c=CLIMATE[id].filter(k=>k!==w.k&&(S.st>=(SKY[k].fromStage||0)));w.k=c[Math.random()*c.length|0];w.t=rnd(...SKY[w.k].lasts||[80,170]);if(SKY[w.k].powerCut)S.nextCut=Math.min(S.nextCut,rnd(12,45));if(id===S.cur&&SKY[w.k].message)hook.toast?.(SKY[w.k].message)}}}
/* ---- trays and pipes, drawn cell by cell ---- */
const lineOf=l=>l.line||(l.line={p:{},d:{},w:{}});
const cellsOf=i=>{const [x0,z0,x1,z1]=rect(i),o=[];for(let a=Math.floor(x0/2);a*2<x1;a++)for(let b=Math.floor(z0/2);b*2<z1;b++)o.push(key(a,b));return o};
function nets(l,k){const g=lineOf(l)[k],id={},X={};let n=0;for(const i of l.items)if(ITEM[i.k]?.riser){const a=reach(i),q=[...a,...a.map(c=>above(c))].filter(c=>g[c]);for(const c of q)X[c]=(X[c]||[]).concat(q)}for(const s in g){if(id[s])continue;n++;const q=[s];id[s]=n;while(q.length){const [i,j]=q.pop().split(',').map(Number);for(const t of [key(i+1,j),key(i-1,j),key(i,j+1),key(i,j-1),...X[key(i,j)]||[]])if(g[t]&&!id[t]){id[t]=n;q.push(t)}}}return id}
/* a line serves whatever is under it, or right beside it */
const reach=i=>{const a=cellsOf(i),o=[...a];for(const c of a){const [x,z]=c.split(',').map(Number);for(const t of [key(x+1,z),key(x-1,z),key(x,z+1),key(x,z-1)])if(!o.includes(t))o.push(t)}return o};
const onNet=(net,i)=>{const s=new Set();for(const c of reach(i))if(net[c])s.add(net[c]);return s},meets=(a,b)=>{for(const x of a)if(b.has(x))return true;return false};
/* ---- customers ---- */
const WANT={trust:{n:'Trust of 65 or more',f:()=>S.trust>=65},green:{n:'A quarter of your power from sun or wind',f:()=>C.green>=.25},cam:{n:'A camera pole on site',f:()=>anyWith('cam')},fire:{n:'A fire system',f:()=>anyWith('fire')},tidy:{n:'Half your machines on trays',f:()=>C.tidy>=.5},cool:{n:'No room above 30°C',f:()=>Object.values(C.sites).every(c=>c.rooms.every(r=>!r.ok||!(r.heat>0)||r.temp<30))},warm:{n:'A happy team',f:()=>S.crew.length>0&&C.morale>=60}};
const custMax=()=>Math.min(9,Math.max(0,S.st)+Math.round((S.staff.care||0)*.8)+tk('client'));
function newOffer(){const b=Math.max(0,S.best-1),used=[...S.cust,...S.offer].map(c=>c.n),o=ORG.filter(o=>!used.includes(o[0])),w=Object.keys(WANT).filter(k=>S.st>2||k!=='fire'&&k!=='green'),a=o[Math.random()*o.length|0],q=rnd(.55,.95),big=rnd(.4,1);return{id:S.id++,n:a[0],ic:a[1],sk:Object.keys(SKILL)[Math.random()*6|0],q,size:Math.max(0,b-(Math.random()<.4?1:0)),want:w[Math.random()*w.length|0],use:SIZE[b].use*big*.7,pay:SIZE[b].inc*big*(.25+q*.45),hap:60,age:0}}
const bestFor=(k,sz=0)=>S.live.filter(m=>m.skills.includes(k)&&m.size>=sz).sort((a,b)=>b.q-a.q)[0];
const servedOk=c=>{const m=bestFor(c.sk,c.size);return!!m&&m.q>=c.q};
function custStep(dt){if(S.st<2||S.best<1)return;while(S.offer.length<3)S.offer.push(newOffer());if((S.nextOffer-=dt)<=0){S.nextOffer=140;S.offer.shift();S.offer.push(newOffer())}
  for(const c of [...S.cust]){c.age+=dt;const ok=servedOk(c),w=WANT[c.want].f(),f=C.fill>.95;c.hap=clamp(c.hap+dt*(ok&&f?w?.35:-.03:-.5),0,100);c.why=!ok?`Needs a live ${SIZE[c.size].n} or larger that knows ${SKILL[c.sk].toLowerCase()}, quality ${Math.round(c.q*100)}`:!f?'Your live models are short of compute':!w?`Would like: ${WANT[c.want].n.toLowerCase()}`:'';
    if(c.hap<=0){S.cust.splice(S.cust.indexOf(c),1);S.trust=Math.max(5,S.trust-6);news(`${c.n} left you`);hook.toast?.(`${c.n} has left. Trust fell a little`);hook.redraw?.()}
    else if(c.hap>=100&&c.age>150){c.age=0;c.hap=75;S.ins+=2;S.renew++;const z=Math.min(5,S.best-1);if(z>c.size&&bestFor(c.sk,z)?.q>=c.q){const r=SIZE[z].inc/SIZE[c.size].inc;c.pay*=r;c.use*=SIZE[z].use/SIZE[c.size].use;c.size=z;news(`${c.n} moved up to a ${SIZE[z].n} model`);hook.toast?.(`${c.n} renewed for a ${SIZE[z].n} model and pays far more. +2 insight`)}else{c.pay*=1.15;news(`${c.n} renewed with you`);hook.toast?.(`${c.n} renewed, and pays 15% more. +2 insight`)}hook.redraw?.()}}}
const signUp=o=>{if(S.cust.length>=custMax()||!S.offer.includes(o))return false;S.offer.splice(S.offer.indexOf(o),1);o.age=0;S.cust.push(o);S.signed++;calc();return true};
/* ---- rivals ---- */
const news=m=>{S.news.unshift({t:S.t,m});S.news.length=Math.min(S.news.length,14)};
const rate=(q,z)=>q*100*(1+.5*z),myRate=k=>Math.max(0,...S.live.filter(m=>m.skills.includes(k)).map(m=>rate(m.q,m.size)*(m.skills[0]===k?1:.85)));
const rivRate=(i,k)=>S.riv[i]?.r[k]||0,leads=k=>{const a=myRate(k);return a>0&&RIV.every((_,i)=>rivRate(i,k)<a)};
const share=k=>{const a=myRate(k)**2,b=RIV.reduce((s,_,i)=>s+rivRate(i,k)**2,0);return a+b?a/(a+b):0};
const leadMul=k=>S.st<3?1:leads(k)?1.25+.05*tk('press'):.9;
function rivStep(dt){if(S.st<3)return;while(S.riv.length<RIV.length)S.riv.push({r:{},v:0,next:15+S.riv.length*28});S.riv.forEach((o,i)=>{if((o.next-=dt)>0)return;const R=RIV[i];o.v++;o.next=rnd(130,240);const lvl=Math.min(5,Math.max(0,S.best-1)+rnd(-.35,.25)),led=R.s.filter(leads);for(const k in SKILL){const v=rate(.82*R.p*rnd(.88,1.12),lvl)*(R.s.includes(k)?1:.55);o.r[k]=Math.max(o.r[k]||0,v)}
    const lost=led.filter(k=>!leads(k)),t=`${R.n} launched ${R.m} ${o.v}`;news(lost.length?`${t} and took the lead in ${SKILL[lost[0]].toLowerCase()}`:t);if(lost.length)hook.toast?.(`${R.m} ${o.v} just took your lead in ${SKILL[lost[0]].toLowerCase()}`);hook.redraw?.()})}
/* ---- people ---- */
const anyWith=f=>items().some(i=>ITEM[i.k][f]),isDrone=k=>!!STAFF[k]?.drone,people=()=>S.crew.filter(p=>!isDrone(p.k)),deskCap=()=>S.cheat?99:items().reduce((a,i)=>a+(ITEM[i.k].seats||0),0);
const applicant=()=>{const r=Object.keys(STAFF).filter(k=>!isDrone(k)&&(STAFF[k].st<=S.st||S.cheat)),k=r[Math.random()*r.length|0]||'sci',l=1+(Math.random()<.3)+(Math.random()<.12&&S.st>3);return{id:S.id++,k,n:NAMES[Math.random()*NAMES.length|0]+' '+LAST[Math.random()*LAST.length|0],l,xp:0,tr:Object.keys(TRAIT)[Math.random()*7|0],look:Math.random()*1e6|0}};
const wageOf=p=>STAFF[p.k].wage*(.75+.25*p.l)*(p.tr==='thrift'?.65:1),hireCost=p=>S.cheat?0:Math.round(STAFF[p.k].cost*(.6+.4*p.l)*1.25**people().length*.6),xpFor=l=>160*l**1.5;
const workOfP=p=>(.7+.2*p.l)*(p.tr==='steady'?1:.75+C.morale/200)*(p.tr==='night'&&sunNow<=0?1.4:p.tr==='early'&&sunNow>0?1.25:1);
function crewCalc(){let a=0;for(const l of Object.values(S.sites))for(const i of l.items)a+=ITEM[i.k].perk||0;const n=people().length;C.morale=n?clamp(34+a/Math.sqrt(n)*1.6+people().filter(p=>p.tr==='joker').length*8,10,100):50;for(const k in STAFF)if(!isDrone(k))S.staff[k]=+people().filter(p=>p.k===k).reduce((s,p)=>s+workOfP(p),0).toFixed(3)}
function crewStep(dt){if(S.st<2)return;while(S.apps.length<3)S.apps.push(applicant());if((S.nextApp-=dt)<=0){S.nextApp=110;S.apps.shift();S.apps.push(applicant())}const men=people().filter(p=>p.tr==='mentor').length;for(const p of S.crew){p.xp+=dt*(p.tr==='quick'?2:1)*(1+.3*men);if(p.l<5&&p.xp>=xpFor(p.l)){p.xp=0;p.l++;hook.toast?.(`${p.n} is now a level ${p.l} ${STAFF[p.k].n.toLowerCase()}`);hook.redraw?.()}}}
function hire(p){const c=hireCost(p);if(!S.apps.includes(p)||!afford(c)||people().length>=deskCap())return false;pay(c);S.apps.splice(S.apps.indexOf(p),1);S.crew.push(p);S.nextApp=110;calc();return true}
const wages=()=>S.crew.reduce((a,p)=>a+wageOf(p),0)+['tech','clean'].reduce((a,k)=>a+STAFF[k].wage*(S.staff[k]||0),0);
/* older saves counted staff instead of naming them */
function migrate(){for(const k in STAFF)if(!isDrone(k)&&S.staff[k]>0&&!S.crew.some(p=>p.k===k))for(let i=0;i<Math.round(S.staff[k]);i++)S.crew.push({...applicant(),k,l:1})}
/* ---- history for the charts ---- */
function histStep(dt){if((S.nh-=dt)<=0){S.nh=6;S.hist.push([Math.round(S.t),+C.inc.toFixed(1),+C.T.toFixed(1)]);if(S.hist.length>150)S.hist=S.hist.filter((_,i)=>i%2)}}
function depthStep(dt){skyStep(dt);custStep(dt);rivStep(dt);crewStep(dt);histStep(dt)}
