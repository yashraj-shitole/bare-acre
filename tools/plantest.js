/* Builds every ready-made plan of config/plans.js on empty land, in each of the four directions, and says what is wrong. node tools/plantest.js src */
const D=process.argv[2]||require('path').join(__dirname,'../src');
new Function(require('./files.js').rules(D)+`
let bad=0;const say=(n,t)=>{bad++;console.log('FAIL '+n+': '+t)};S.cheat=1;
for(const id in ReadyPlans){const P=ReadyPlans[id];if(P.size.some(v=>v%2))say(id,'size needs even numbers');let s=readyStamp(P),n0=0,c0=0,line='',need='';
  for(let q=0;q<4;q++){S.sites[S.cur]=land();const l=S.sites[S.cur],d=noPlan();addTo(d,moved(s,-10,-9));S.cheat=0;S.st=6;const cost=draftCost(l,d);S.cheat=1;const F=draftFaults(l,d),R=draftResult(l,d);for(const x of F.list)say(id+' turned '+q,x.t+' ('+x.n+'), first at '+(x.x+20)+', '+(x.z+18));for(const x of R.notes)if(x.need){if(!q)need+='. '+x.t}else if((P.levels||[P]).some(v=>v.rooms.some(r=>r.roof)))if(FLOOR[R.land.floor[key(...cellAt(x.x,x.z))][0]].base)say(id+' turned '+q,x.t);
    if(!q){n0=draftN(d);c0=cost;line=P.name+': '+usd(cost)+', '+R.closed+' closed rooms, '+R.area+' m2, '+d.items.length+' things'}else if(draftN(d)!==n0||cost!==c0)say(id+' turned '+q,'is not the same plan any more');
    buildDraft(l,d);if(draftCost(l,d)!==d.items.reduce((a,i)=>a+itemPrice(i),0))say(id,'costs money twice');if(l.items.length!==d.items.length)say(id,'lost things');
    const back=moved(areaOf(l,0,-10,-9,-10+s.w-1,-9+s.h-1),0,0);if(draftN(back)!==n0-0)say(id+' turned '+q,'copying it gives '+draftN(back)+' pieces, not '+n0);s=spun(s)}
  if(JSON.stringify(Object.keys(s.wall).sort())!==JSON.stringify(Object.keys(readyStamp(P).wall).sort())||s.items.some((i,n)=>{const o=readyStamp(P).items[n];return o.x!==i.x||o.z!==i.z||o.r!==i.r}))say(id,'four turns do not bring it back');console.log('ok   '+line+need)}
console.log(bad?bad+' problems':'every plan can be built');process.exitCode=bad?1:0`)();
