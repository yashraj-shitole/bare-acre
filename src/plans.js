/* Bare Acre: drawing a building before paying for it. No screens in this file.
   A draft holds the same things as a piece of land. Nothing in it exists until it is built */
const structTab={floor:FLOOR,wall:WALL,roof:ROOF,line:LINE,unline:{p:{n:'Take out trays and pipes',cost:0}}};
const ij=k=>k.split(',').map(Number),hits=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],cellBox=(i,j)=>[i*2,j*2,i*2+2,j*2+2];
const hitsItem=k=>{const [o,i,j]=k.split(',');const a=i*2,b=j*2;return [...L().items.filter(t=>!ITEM[t.k].top).map(rect),...holes(L())].some(r=>{return o==='h'?r[1]<b&&r[3]>b&&r[0]<a+2&&r[2]>a:r[0]<a&&r[2]>a&&r[1]<b+2&&r[3]>b})};
const edgePlot=k=>{let [o,i,j]=k.split(',');const f=stOf(+j);j=+j-f*UP;if(f&&![[+i,+j],o==='h'?[+i,j-1]:[i-1,+j]].some(([a,b])=>L().floor[key(a,b+f*UP)]))return false;return o==='h'?inPlot(+i,clamp(+j,-HALF,HALF-1))&&Math.abs(j)<=HALF:inPlot(clamp(+i,-HALF,HALF-1),+j)&&Math.abs(i)<=HALF};
/* the opening above a staircase belongs to whatever floor surrounds it */
const openOver=(l,piece)=>{for(const t of l.items)if(ITEM[t.k]?.stairs)for(const c of cellsOf(t)){const u=above(c),[a,b]=ij(u);if(l.floor[u])continue;const n=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].map(q=>key(...q)).find(q=>l.floor[q]);if(n){l.floor[u]=[...(piece||l.floor[n])];delete l.roof[c]}}};
const noPlan=()=>({floor:{},wall:{},roof:{},items:[],line:{p:{},d:{},w:{}}}),draftOf=()=>{S.dft=S.dft||{};return S.dft[S.cur]=S.dft[S.cur]||noPlan()};
const draftN=d=>Object.keys(d.floor).length+Object.keys(d.wall).length+Object.keys(d.roof).length+d.items.length+'pdw'.split('').reduce((a,k)=>a+Object.keys(d.line[k]).length,0);
/* the land as it would be with the draft built on it */
function joined(l,d){const o={floor:{...l.floor,...d.floor},wall:{...l.wall,...d.wall},roof:{...l.roof,...d.roof},items:[...l.items,...d.items],line:{},rn:l.rn};for(const k of 'pdw')o.line[k]={...lineOf(l)[k],...d.line[k]};
  if(Object.keys(d.floor).some(k=>stOf(ij(k)[1])>0))openOver(o);for(const k in o.roof)if(o.floor[above(k)])delete o.roof[k];return o}
/* asks a question about a land that is not there: every rule reads L() */
const onLand=(o,f)=>{const was=DEMO;DEMO=o;try{return f()}finally{DEMO=was}};
const itemPrice=i=>price(ITEM[i.k].cost+(i.spec?specCost(i.spec)*i.n:0));
function draftCost(l,d){let c=0;const j=joined(l,d);for(const t of ['floor','wall','roof'])for(const k in d[t])if(j[t][k]&&l[t][k]?.[0]!==d[t][k][0])c+=price(structTab[t][d[t][k][0]].cost);for(const i of d.items)c+=itemPrice(i);for(const k of 'pdw')for(const q in d.line[k])if(!lineOf(l)[k][q])c+=price(LINE[k].cost);return c}
/* everything that stops it from being built: what is wrong, how many times, and where the first one is */
function draftFaults(l,d){const j=joined(l,d),out={},bad=new Set(),out1=l.items.filter(i=>ITEM[i.k].out).map(rect),say=(t,id,x,z)=>{bad.add(id);const o=out[t]=out[t]||{t,n:0,x,z};o.n++};
  const lock=(D,id,x,z)=>{if(!open(D))say(`${D.n} opens at the ${STAGES[D.st]} stage`,id,x,z)};
  onLand(j,()=>{for(const k in d.floor){const [a,b]=ij(k),D=FLOOR[d.floor[k][0]],f=stOf(b),x=a*2+1,z=b*2+1,id='floor'+k;lock(D,id,x,z);if(!inPlot(a,b)){say('This is outside your land',id,x,z);continue}
      if(D.base&&out1.some(r=>hits(r,cellBox(a,b))))say('Outdoor equipment is in the way',id,x,z);if(!f)continue;if(!D.base)say('Only building floors can go upstairs',id,x,z);else if(!held(j,a,b))say('Nothing holds this floor up',id,x,z);if(out1.some(r=>hits(r,cellBox(a,b-UP))))say('Outdoor equipment below needs open sky',id,x,z)}
    for(const k in d.roof){if(!j.roof[k])continue;const [a,b]=ij(k),x=a*2+1,z=b*2+1,id='roof'+k,F=j.floor[k];lock(ROOF[d.roof[k][0]],id,x,z);if(!F||!FLOOR[F[0]].base)say('A roof needs a foundation below it',id,x,z);if(out1.some(r=>hits(r,cellBox(a,b))))say('Outdoor equipment is in the way',id,x,z)}
    for(const k in d.wall){const [o,a,b]=k.split(','),x=a*2+(o==='h'?1:0),z=b*2+(o==='h'?0:1),id='wall'+k;lock(WALL[d.wall[k][0]],id,x,z);if(!edgePlot(k))say(stOf(+b)?'Walls upstairs need a floor beside them':'This is outside your land',id,x,z);else if(hitsItem(k))say('A wall goes through equipment',id,x,z)}
    for(const i of d.items){const [a,b,c,e]=rect(i),x=(a+c)/2,z=(b+e)/2,w=why(i.k,i.x,i.z,i.r,i);lock(ITEM[i.k],i,x,z);if(w)say(`${ITEM[i.k].n}: ${w[0].toLowerCase()}${w.slice(1)}`,i,x,z)}});
  return{list:Object.values(out),bad}}
/* what it will be like once it is built. The land itself is not touched */
function draftResult(l,d){const j=joined(l,d);j.items=j.items.map((i,n)=>({...i,id:i.id||-1-n}));const was=S.sites[S.cur],cut=S.cut,o=DEMO;S.sites[S.cur]=j;S.cut=0;DEMO=null;let r;try{r=calcSite(S.cur)}finally{S.sites[S.cur]=was;S.cut=cut;DEMO=o}
  const way=new Set();for(const i of j.items)if(ITEM[i.k].stairs||ITEM[i.k].lift)for(const c of cellsOf(i)){way.add(c);if(ITEM[i.k].stairs)way.add(above(c))}
  const mine=r.rooms.filter(q=>q.cells.some(c=>d.floor[c]||d.roof[c])||q.cells.some(c=>edgesOf(c).some(e=>d.wall[e]))),notes=[],at=q=>{const [a,b]=ij(q.cells[0]);return{x:a*2+1,z:b*2+1}};
  for(const q of mine){if(!q.ok)notes.push({t:'This room is still open. It needs walls all round and a roof',...at(q)});else if(!q.cells.some(c=>way.has(c)||edgesOf(c).some(e=>j.wall[e]&&WALL[j.wall[e][0]].pass)))notes.push({t:'This room has no door',...at(q)})}
  const mc=j.items.filter(i=>ITEM[i.k].mach),first=mc[0]||j.items.find(i=>ITEM[i.k].use);if(first&&!S.nolim){const x={x:first.x+.5,z:first.z+.5,need:1};if(r.sup<=0)notes.push({t:'Nothing brings in power yet. Add a grid connection, or a transformer for more',...x});else if(r.use>r.sup+.01)notes.push({t:`It needs ${kw(r.use-r.sup)} kW more power`,...x});if(mc.length>r.ports)notes.push({t:`${mc.length-r.ports} more network ports are needed. Add a router or a switch`,...x})}
  return{land:j,rooms:r.rooms,area:r.rooms.filter(q=>q.ok).reduce((a,q)=>a+q.cells.length*4,0),closed:r.rooms.filter(q=>q.ok).length,use:r.use,sup:r.sup,ports:r.ports,used:r.used,notes,mach:j.items.filter(i=>ITEM[i.k].mach).length}}
const edgesOf=c=>{const [i,j]=ij(c);return[`h,${i},${j}`,`h,${i},${j+1}`,`v,${i},${j}`,`v,${i+1},${j}`]};
/* puts the draft on the land. The price is paid by whoever calls this */
function buildDraft(l,d){const j=joined(l,d),n=d.items.length;l.floor=j.floor;l.wall=j.wall;l.roof=j.roof;l.line=j.line;for(const i of d.items)l.items.push({n:0,col:0,...i,id:S.id++,...(i.spec?{spec:{...i.spec},hb:0,bad:0}:{})});return n}
/* ---- a stamp is a piece of a plan with its corner at 0,0: a ready-made plan, or an area that was copied ---- */
const moved=(s,di,dj)=>{const o=noPlan(),c=k=>{const [i,j]=ij(k);return key(i+di,j+dj)};for(const t of ['floor','roof'])for(const k in s[t])o[t][c(k)]=[...s[t][k]];for(const k in s.wall){const [a,i,j]=k.split(',');o.wall[`${a},${+i+di},${+j+dj}`]=[...s.wall[k]]}for(const t of 'pdw')for(const k in s.line[t])o.line[t][c(k)]=1;o.items=s.items.map(i=>({...i,...(i.spec?{spec:{...i.spec}}:{}),x:i.x+di*2,z:i.z+dj*2}));return o};
const addTo=(d,s)=>{for(const t of ['floor','wall','roof'])Object.assign(d[t],s[t]);for(const t of 'pdw')Object.assign(d.line[t],s.line[t]);d.items.push(...s.items)};
/* a quarter turn to the right */
function spun(s){const o={...noPlan(),w:s.h,h:s.w},H=s.h,c=k=>{const [i,q]=ij(k),f=stOf(q);return key(H-1-(q-f*UP),i+f*UP)};for(const t of ['floor','roof'])for(const k in s[t])o[t][c(k)]=s[t][k];for(const t of 'pdw')for(const k in s.line[t])o.line[t][c(k)]=1;
  for(const k in s.wall){const [a,i,q]=k.split(','),f=stOf(+q),j=q-f*UP;o.wall[a==='h'?`v,${H-j},${+i+f*UP}`:`h,${H-1-j},${+i+f*UP}`]=s.wall[k]}
  o.items=s.items.map(i=>{const f=stZ(i.z),[,d]=dims(i);return{...i,x:H*2-(i.z-f*UP*2+d),z:i.x+f*UP*2,r:(i.r+3)%4}});return o}
/* everything in an area, from storey f upwards. a,b,c,e are its first and last squares */
function areaOf(l,f,a,b,c,e){const s={...noPlan(),w:c-a+1,h:e-b+1},inn=(i,j,p=0,q=0)=>i>=a&&i<=c+p&&j>=b&&j<=e+q;for(const t of ['floor','roof'])for(const k in l[t]){const [i,q]=ij(k),g=stOf(q)-f,j=q-stOf(q)*UP;if(g>=0&&inn(i,j))s[t][key(i-a,j-b+g*UP)]=[...l[t][k]]}
  for(const t of 'pdw')for(const k in lineOf(l)[t]){const [i,q]=ij(k),g=stOf(q)-f,j=q-stOf(q)*UP;if(g>=0&&inn(i,j))s.line[t][key(i-a,j-b+g*UP)]=1}
  for(const k in l.wall){const [o,i,q]=k.split(','),g=stOf(+q)-f,j=q-stOf(+q)*UP;if(g>=0&&(o==='h'?inn(+i,j,0,1):inn(+i,j,1,0)))s.wall[`${o},${i-a},${j-b+g*UP}`]=[...l.wall[k]]}
  for(const i of l.items){const g=stZ(i.z)-f,[x0,z0,x1,z1]=rect(i),o=stZ(i.z)*UP*2;if(g>=0&&x0>=a*2&&x1<=c*2+2&&z0-o>=b*2&&z1-o<=e*2+2)s.items.push({k:i.k,x:i.x-a*2,z:i.z-o-b*2+g*UP*2,r:i.r,col:i.col||0,...(i.n?{spec:{...i.spec},n:i.n}:{})})}return s}
/* a plan from config/plans.js */
function readyStamp(P){const s={...noPlan(),w:P.size[0]/2,h:P.size[1]/2};(P.levels||[P]).forEach((V,f)=>{const o=f*UP;for(const r of V.rooms||[]){const [x,y]=r.at.map(v=>v/2),[w,h]=r.size.map(v=>v/2),[cf,cw,cr]=r.colours||[0,0,0];for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++){s.floor[key(i,j+o)]=[r.floor,cf];if(r.roof)s.roof[key(i,j+o)]=[r.roof,cr]}
      if(r.wall)for(const e of boxEdges(x,y+o,x+w-1,y+h-1+o))if(!s.wall[e])s.wall[e]=[r.wall,cw]}
    for(const [k,x,y,side] of V.openings||[]){const i=Math.floor(x/2),j=Math.floor(y/2)+o,e={front:`h,${i},${j+1}`,back:`h,${i},${j}`,left:`v,${i},${j}`,right:`v,${i+1},${j}`}[side];s.wall[e]=[k,s.wall[e]?.[1]||0]}
    for(const [k,x,y,r=0] of V.things||[])s.items.push({k,x,z:y+o*2,r,col:0});
    for(const [k,x,y,x2,y2] of V.trays||[])for(let i=Math.min(x,x2)/2;i<=Math.max(x,x2)/2;i++)for(let j=Math.min(y,y2)/2;j<=Math.max(y,y2)/2;j++)s.line[k][key(i,j+o)]=1});return s}
/* the wall pieces round a block of squares */
const boxEdges=(a,b,c,e)=>{const o=[];for(let i=a;i<=c;i++)o.push(`h,${i},${b}`,`h,${i},${e+1}`);for(let j=b;j<=e;j++)o.push(`v,${a},${j}`,`v,${c+1},${j}`);return o};
/* squares of a tray that goes along one way and then the other */
const bendCells=(s,c,flip1)=>{const cells=[],line=(x0,z0,x1,z1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(z1-z0));for(let q=0;q<=n;q++){const i=x0+Math.sign(x1-x0)*q,j=z0+Math.sign(z1-z0)*q;if(inPlot(i,j)&&!cells.some(p=>p[0]===i&&p[1]===j))cells.push([i,j])}};if(Math.abs(c[0]-s[0])>=Math.abs(c[1]-s[1])!==!!flip1){line(s[0],s[1],c[0],s[1]);line(c[0],s[1],...c)}else{line(s[0],s[1],s[0],c[1]);line(s[0],c[1],...c)}return cells};
/* ---- colours the player mixed. They sit far behind the built-in ones, so new built-in colours never move them ---- */
const MIX=900,MIXES=8,PAINTS=PAINT.length;function mixIn(){PAINT.length=PAINTS;(S.mix||[]).slice(0,MIXES).forEach((c,i)=>{PAINT[MIX+i]=/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff'})}
const hues=()=>{const o=[];PAINT.forEach((c,n)=>o.push([c,n]));return o};
/* ---- names the player gives to rooms, kept with one square of the room ---- */
const ownName=r=>{const n=L().rn;if(n)for(const k in n)if(n[k]&&r.cells.includes(k))return n[k];return''};
function nameRoom(l,cells,t){l.rn=l.rn||{};for(const c of cells)delete l.rn[c];if(t)l.rn[cells[cells.length>>1]]=t}
/* every piece that belongs to the same room or roof as the one you look at */
function sameRoom(t,k){const l=L();if(t==='wall'){const [o,i,j]=k.split(',').map((v,n)=>n?+v:v),sides=[key(i,j),o==='h'?key(i,j-1):key(i-1,j)],R=rooms(l),r=R.find(r=>r.cells.includes(sides[0]))||R.find(r=>r.cells.includes(sides[1]));if(!r)return[k];const inR=new Set(r.cells);return[...new Set(r.cells.flatMap(edgesOf))].filter(e=>l.wall[e]&&(()=>{const [o,i,j]=e.split(',').map((v,n)=>n?+v:v);return inR.has(key(i,j))!==inR.has(o==='h'?key(i,j-1):key(i-1,j))})())}
  const T=l[t],out=[k],seen={[k]:1},base=t==='floor'?FLOOR[T[k][0]].base:0;for(let q=0;q<out.length;q++){const [i,j]=ij(out[q]);for(const [a,b] of [[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){const n=key(a,b);if(seen[n]||!T[n])continue;if(t==='floor'){if(FLOOR[T[n][0]].base!==base||!base&&T[n][0]!==T[k][0])continue;const w=l.wall[between(i,j,a,b)];if(w&&WALL[w[0]].seal)continue}seen[n]=1;out.push(n)}}return out}
