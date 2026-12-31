const f=require('fs');global.document={getElementById(){}};const D=process.argv[2];
new Function(require('./files.js').rules(D)+`
let log=[],busy=0;hook={toast:m=>{if(/recalled|retired/.test(m))log.push(Math.round(S.t)+' '+m)},stage(){const s=STEPS[S.st];if(s&&s.every(q=>q[1]())){S.cash+=BONUS[S.st];S.st++;marks.push([STAGES[S.st],Math.round((S.t-60)/60*10)/10,Math.round(C.T),usd(S.cash),usd(C.inc)])}},win(){marks.push(['won',Math.round((S.t-60)/6)/10])}};
const marks=[];S.nextBad=150;
const room=(x,z,w,d,fl,wl)=>{const c=price(FLOOR[fl].cost)*w*d+price(WALL[wl].cost)*2*(w+d)+price(ROOF.sheet.cost)*w*d+90;if(S.cash<c)return false;S.cash-=c;const l=L();for(let i=x;i<x+w;i++)for(let j=z;j<z+d;j++){l.floor[key(i,j)]=[fl,0];l.roof[key(i,j)]=['sheet',0]}for(let i=x;i<x+w;i++){l.wall['h,'+i+','+z]=[wl,0];l.wall['h,'+i+','+(z+d)]=[wl,0]}for(let j=z;j<z+d;j++){l.wall['v,'+x+','+j]=[wl,0];l.wall['v,'+(x+w)+','+j]=[wl,0]}l.wall['h,'+x+','+(z+d)]=['door',0];return true};
const put=(k,z)=>{const c=price(ITEM[k].cost);if(S.cash<c||!open(ITEM[k]))return null;const [x0,z0,x1,z1]=z,g=ITEM[k].mach>1?2:1;for(let b=z0;b<z1;b+=g)for(let a=x0;a<x1;a++)if(!why(k,a,b,0)){S.cash-=c;const i={id:S.id++,k,x:a,z:b,r:0,col:0,n:0};L().items.push(i);calc();return i}full=k;return null};let full='';
const fitB=(i,budget,n)=>{const s=bestSpec(ITEM[i.k].mach,budget/n/off());if(!s)return false;const old=i.n?specCost(i.spec)*i.n*.7:0,c=price(specCost(s)*n)-old;if(c>S.cash)return false;if(i.n&&check(s,ITEM[i.k].mach).c*n<=i.raw*1.3)return false;S.cash-=c;i.spec=s;i.n=n;calc();return true};
const A={shed:[-4,-4,2,2]},yard=[-40,10,-20,40],big=[-40,-40,40,-22];let zones={};
let nL=0;const pays=[];function train(){sunNow=Math.max(0,Math.min(1,Math.sin(S.t/600*Math.PI*2)*1.5+.05));if(S.ready.length&&S.t%20<1){const o=launch(S.ready.shift());nL++;pays.push([o.score,o.stars,o.pay]);if(!o.bad){const d=drawIdeas(o.r.size);const k=d.find(k=>lv(k))||d[0];if(!takeIdea(k))S.ins+=2}}for(const k of ['comp','train','inc','slot','cool'])if(canTech(k)&&S.ins>=techCost(k)){S.ins-=techCost(k);S.tech[k]=tk(k)+1}if(S.t%45<.5&&C.T)tuned(Math.random()<.5?2:1);if(crates().length&&S.t%30<.5)openCrate(crates()[0].id);if(S.run||!C.T)return;let z=0;while(z<5&&C.T>=SIZE[z+1].min)z++;const p={name:'m',size:z,data:0,skills:Object.keys(SKILL).sort((a,b)=>S.trend[b]-S.trend[a]).slice(0,perSkill()),test:z>2?2:1,mood:'curious'};for(const d of [2,1])if(price(SIZE[z].data*DATA[d].m)<S.cash*.25){p.data=d;break}
 const eta=workOf(p)/Math.max(.01,C.T*.6);if(eta>420&&z>0){p.size--} S.cash-=dataCost(p);S.run={...p,work:workOf(p),done:0}}
let phase=0;const site=k=>{S.cur=k};
function act(){ // one decision
 const c=C.sites[S.cur];
 for(const i of L().items)if(i.bad){S.cash-=Math.min(S.cash,price(specCost(i.spec)*i.n*.02));i.bad=0;return 3}
 if(S.st===0){if(!zones.a){put('meter',yard);if(room(-2,-3,3,3,'slab','timber')){zones.a=[-4,-6,2,0]}return 60}return 5}
 const z=zones;const cur=z.d||z.c||z.b||z.a;
 if(!cnt('board')){put('board',z.a);put('router',z.a);const p=put('pc',z.a);fitB(p,S.cash*.6,1);return 40}
 const spare=S.cash;
 const lay=(k,a,b)=>{const g=lineOf(L())[k],[x0,z0]=cellsOf(a)[0].split(',').map(Number),[x1,z1]=cellsOf(b)[0].split(',').map(Number);for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)g[key(x,z0)]=1;for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)g[key(x1,z)]=1;S.cash=Math.max(0,S.cash-LINE[k].cost*12);calc();return 25};const F=k=>L().items.find(i=>i.k===k&&(!ITEM[k].mach||i.c>0));
 if(S.st>=2&&F('rack')&&F('cab')&&!L().items.some(i=>i.tp))return lay('p',F('rack'),F('cab'));
 if(S.st>=2&&F('rack')&&F('swit')&&!L().items.some(i=>i.td))return lay('d',F('rack'),F('swit'));
 if(S.st>=3&&F('chill')&&F('crah')&&!F('crah').tw)return lay('w',F('chill'),F('crah'));
 if(S.st>=2&&S.cust.length<custMax()&&S.offer.length){const o=S.offer.find(servedOk);if(o){signUp(o);return 6}}
 if(S.st>=3&&people().length<2+S.st-3&&S.apps.length){if(deskCap()<=people().length)return put('desk',z.b)?6:5;const a=S.apps.find(a=>hireCost(a)<S.cash*.4);if(a){hire(a);return 6}}
 if(S.st>=2&&!z.b){if(S.cash>14000&&room(4,-3,5,4,'slab','metal'))z.b=[8,-6,18,2];else if(S.st>=2)return 5;return 40}
 if(S.st>=2&&!cnt('trafo'))return put('trafo',yard)?10:5;
 if(S.st>=2&&!cnt('cab'))return put('cab',z.b)?10:5;
 if(S.st>=2&&!cnt('swit'))return put('swit',z.b)?10:5;
 if(S.st>=2&&!cnt('ac'))return put('ac',z.b)?10:5;
 if(S.st>=2&&!S.staff.tech){if(S.cash>1800){S.cash-=1800;S.staff.tech=1}return 5}
 if(S.st>=3&&!z.c){if(S.cash>34000&&room(-2,-14,10,6,'tile','metal'))z.c=[-4,-28,16,-16];return z.c?60:5}
 if(S.st>=3&&!cnt('fire'))return put('fire',z.c)?10:5;
 if(S.st>=3&&!cnt('ups'))return put('ups',z.c)?10:5;
 if(S.st>=3&&!cnt('chill'))return put('chill',yard)?10:5;
 if(S.st>=3&&!cnt('crah'))return put('crah',z.c)?10:5;
 if(S.st>=3&&z.c&&!L().items.some(i=>i.k==='cab'&&i.z<-14))return put('cab',z.c)?10:5;
 if(S.st>=4&&!z.d){if(S.cash>230000&&room(-19,-6,14,14,'raised','concrete'))z.d=[-38,-12,-10,16];return z.d?90:5}
 if(S.st>=4&&!cnt('sub'))return put('sub',yard)?10:5;
 if(S.st>=4&&!cnt('bus'))return put('bus',z.d)?10:5;
 if(S.st>=4&&z.d&&L().items.filter(i=>i.k==='crah'&&i.x<-8).length<2)return put('crah',z.d)?10:5;
 if(S.st>=4&&Object.keys(S.sites).length<2){if(S.cash>2.5*SITE.frost.cost){S.cash-=SITE.frost.cost;S.sites.frost=land()}else if(C.inc>1500)return 5}
 if(S.st>=5&&Object.keys(S.sites).length<3&&S.cash>SITE.pan.cost*2){S.cash-=SITE.pan.cost;S.sites.pan=land()}
 // infrastructure for growth
 if(c.use>c.sup*.88){return put(S.st>=4?'sub':S.st>=2?'trafo':'meter',S.st>=4?big:yard)?10:5}
 for(const r of c.rooms)if(r.ok&&r.heat>r.cap*.95){const zz=Object.values(z).find(q=>{const [a,b]=r.cells[0].split(',').map(Number);return a*2>=q[0]&&a*2<q[2]&&b*2>=q[1]&&b*2<q[3]});const k=S.st>=3&&r.heat>60?(c.chill<c.hand+260?(S.st>=4?'tower':'chill'):'crah'):S.st>=1&&r.heat>5?'ac':'fan';return put(k,['chill','tower'].includes(k)?(k==='tower'?big:yard):zz)?10:5}
 if(c.used>=c.ports)return put(S.st>=4?'fibre':S.st>=2?'swit':'router',cur)?10:5;
 // compute: fill or upgrade
 const m=L().items.filter(i=>ITEM[i.k].mach);const why2=m.find(i=>i.n&&/boards nearby/.test(i.why));if(why2)return put(S.st>=4?'bus':S.st>=2?'cab':'board',cur)?10:5;
 const e=m.find(i=>!i.n);if(e){for(const n of e.k==='pc'?[1]:[8,4,2,1])if(S.cash*.8>(e.k==='pc'?500:5000)*n&&fitB(e,S.cash*.8,n))return 15;return 5}
 const k=S.st>=4&&z.d?'dense':S.st>=2?'rack':'pc';
 const w=m.filter(i=>i.k!=='pc'&&i.n<ITEM[i.k].max)[0];if(w&&S.cash>specCost(w.spec)*3){const s=w.spec;const n=Math.min(ITEM[w.k].max-w.n,Math.floor(S.cash*.7/price(specCost(s))));if(n>0){S.cash-=price(specCost(s))*n;w.n+=n;calc();return 8}}
 if(m.length<(S.st>=4?70:S.st>=3?26:S.st>=2?10:6)&&S.cash>(k==='pc'?900:k==='rack'?9000:300000)){const i=put(k,cur);if(i)return 6}
 const u=m.filter(i=>i.n).sort((a,b)=>a.raw-b.raw)[0];if(u&&S.cash>1500&&fitB(u,S.cash*.8,u.n))return 15;
 return 5}
let next=0;const T0=S.t;while(S.t-T0<60*240&&!S.won){step(.5);train();if(S.t>=next){next=S.t+act()}}
console.log('customers',S.cust.length,'signed',S.signed,'renewed',S.renew,'left?',S.news.filter(n=>/left you/.test(n.m)).length,'cin',usd(C.cin),'models',usd(C.models),'rent',usd(C.rent),'wage',usd(C.wage),'leads',Object.keys(SKILL).filter(leads).join(),'crew',S.crew.map(p=>p.k+p.l).join(),'mood',Math.round(C.morale),'news',S.news.slice(0,3).map(n=>n.m).join('; '));console.log('launches',nL,'ideas',JSON.stringify(S.cards),'tech',JSON.stringify(S.tech),'jobs',S.done,'crates',S.opened,'firsts',Object.keys(S.first).length,'rec',S.rec,'stars avail',starGain(),'earned',usd(S.earned),'M',M.comp.toFixed(1),M.inc.toFixed(1));console.log(pays.filter((_,i)=>i%Math.ceil(pays.length/12)===0).map(p=>p[0]+'/'+p[1]+'*/'+usd(p[2])).join(' '));if(process.env.AGAIN){console.log(sellUp(Object.keys(S.cards)[0]),S.cash,S.st,JSON.stringify(S.stars),L().items.length,Object.keys(L().floor).length)};console.log(marks.map(m=>m.join('  ')).join('\\n'));console.log('end',Math.round((S.t-60)/60),'min T',fmt(C.T),'inc',usd(C.inc),'cash',usd(S.cash),'trust',S.trust|0,'full',full);const n=STEPS[S.st];if(n)console.log(n.map(q=>(q[1]()?'x ':'- ')+q[0]).join('; '));console.log(log.length,log.slice(0,5).join('; '));const c=C.sites.meadow;console.log('use',c.use|0,c.sup|0,'ports',c.used,c.ports,c.rooms.map(r=>[r.area,r.heat|0,r.cap|0]).join(' / '))`)();
