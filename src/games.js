/* ---- up to ten saved games. Without an account they are kept in this browser; cloud.js puts its own store in place of this one ---- */
const MAXG=10,GUEST='bareacre-1',Sv={base:GUEST,slot:1,busy:false,gone:false,full:false};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},lsDel=k=>{try{localStorage.removeItem(k)}catch{}};
/* the first place keeps the name that single saves had */
const slotKey=(n=Sv.slot,b=Sv.base)=>n===1?b:b+'#'+n,SPOTS=Array.from({length:MAXG},(_,i)=>i+1);
const isGame=o=>o?.v===1&&!!o.sites?.[o.cur],begun=o=>isGame(o)&&(o.st>0||Object.values(o.sites).some(s=>Object.values(s).some(v=>v&&typeof v==='object'&&Object.keys(v).length)));
const newId=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36),brief=(slot,o)=>({slot,name:o.name,st:o.st,cash:o.cash,cheat:o.cheat,ts:o.ts,gid:o.gid});
const newest=l=>[...l].sort((a,b)=>(b.ts||0)-(a.ts||0))[0];
const hereList=b=>SPOTS.map(n=>{const o=lsGet(slotKey(n,b));return isGame(o)?brief(n,o):null}).filter(Boolean);
const hereStore={list:async()=>hereList(),read:async n=>({o:lsGet(slotKey(n))}),async place(o){const n=SPOTS.find(n=>!isGame(lsGet(slotKey(n))));if(!n)return 0;if(!lsSet(slotKey(n),o))throw{code:'room'};return n},async remove(n){lsDel(slotKey(n))}};
const store=()=>hook.store||hereStore;
/* which game to open first: the one last played here */
function firstHere(){const n=lsGet(Sv.base+'@');Sv.slot=isGame(lsGet(slotKey(n||1)))?n||1:newest(hereList())?.slot||1;return lsGet(slotKey())}
const sayFail=e=>e==='full'?`All ${MAXG} places are taken. Delete a game first.`:e?.code==='room'?'This browser has no room left for another game. Delete one first.':hook.store?'Could not reach your account. Check your connection and try again.':'That did not work. Try again.';
/* stops the clock on saving while games change places */
async function moving(f,flush=true){if(Sv.busy)return;Sv.busy=true;try{if(flush){save();if(hook.flush&&!await hook.flush())throw{code:'net'}}hook.hold=true;return await f()}finally{hook.hold=false;Sv.busy=false}}
function enter(o){if(view)close();swap({...fresh(),...o});if(!o.crew)migrate();credit();changed();playText(true)}
function settle(n,rev){const old=Sv.slot;Sv.slot=n;hook.opened?.(n,rev,old);lsSet(Sv.base+'@',n)}
const openGame=(n,flush=true)=>moving(async()=>{const {o,rev}=await store().read(n);if(!isGame(o))throw{code:'gone'};enter(o);settle(n,rev)},flush);
async function nameFor(base){const used=(await store().list()).map(g=>g.name);if(!used.includes(base))return base;for(let i=2;;i++){const t=`${base.replace(/ \d+$/,'').slice(0,23)} ${i}`;if(!used.includes(t))return t}}
const putGame=async o=>{o.ts=Date.now();o.gid=newId();const n=await store().place(o);if(!n)throw'full';return n};
const newGame=(name,flush=true)=>moving(async()=>{const o={...fresh(),ix:S.ix,iy:S.iy,sens:S.sens};o.name=name||await nameFor(o.name);const n=await putGame(o);enter(o);settle(n,1)},flush);
const copyGame=()=>moving(async()=>{const o=JSON.parse(JSON.stringify(keep()));o.name=await nameFor(S.name);await putGame(o);return o.name});
/* a game copied from another browser gets a place of its own */
const addGame=o=>moving(async()=>{const was=S;try{enter(o)}catch{swap(was);throw{code:'bad'}}const g=JSON.parse(JSON.stringify(S));let n;try{n=await putGame(g)}catch(e){swap(was);throw e}S.gid=g.gid;settle(n,1)});
async function dropGame(n){
  if(n!==Sv.slot)return moving(()=>store().remove(n),false);
  Sv.gone=true;try{await moving(async()=>{await hook.quiet?.();await store().remove(n)},false);const g=newest(await store().list());await(g?await openGame(g.slot,false):newGame('',false))}finally{Sv.gone=false}}

const gameLine=o=>[STAGES[o.st]+' stage',o.cheat?'endless money':usd(o.cash||0),'played '+new Date(o.ts||Date.now()).toLocaleString([],{dateStyle:'medium',timeStyle:'short'})].join(', ');
function askBox(title,...k){document.querySelector('dialog.ac')?.remove();const d=h('dialog',{className:'ac'},h('h2',{id:'act1'},title),...k);d.setAttribute('aria-labelledby','act1');d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();return d}
async function gamesBox(msg=''){
  document.exitPointerLock?.();const list=h('div',{className:'gl'},h('p',{},'Opening your games…')),err=h('p',{className:'err',role:'alert'},msg),count=h('p',{className:'fine'});
  const act=(id,t,f,c='')=>h('button',{id,className:c,on:e=>run(e.currentTarget,f)},t);
  const top=h('div',{className:'row'},act('gnew','New game',async()=>{await newGame();d.close();toast(`${S.name} is ready to build`)}),act('gcopy','Save a copy',async()=>{const n=await copyGame();await fill();err.textContent='';toast(`Saved a copy as ${n}`)},'w'));
  const d=askBox('My games',count,top,err,list,h('button',{className:'w',id:'gshut',style:'width:100%;margin-top:6px',on:()=>d.close()},'Close'));d.classList.add('wide');
  async function run(b,f){if(Sv.busy||d.dataset.on)return;d.dataset.on=1;const t=b.textContent;b.textContent='One moment…';err.textContent='';try{await f()}catch(e){err.textContent=e?.code==='gone'?'That game is no longer there.':sayFail(e);await fill().catch(()=>{})}delete d.dataset.on;if(b.isConnected&&b.textContent==='One moment…')b.textContent=t}
  async function fill(){const g=(await store().list()).map(o=>o.slot===Sv.slot?{...brief(o.slot,S),ts:$('intro').hidden?Date.now():S.ts}:o).sort((a,b)=>(b.slot===Sv.slot)-(a.slot===Sv.slot)||b.ts-a.ts);
    count.textContent=`${g.length} of ${MAXG} places used. The game you are playing saves by itself.`;$('gnew').disabled=$('gcopy').disabled=g.length>=MAXG;
    list.replaceChildren(...g.map(o=>{const now=o.slot===Sv.slot,del=h('button',{className:'w',id:'gdel'+o.slot,on(){if(!del.dataset.sure){list.querySelectorAll('[data-sure]').forEach(calm);del.dataset.sure=1;del.textContent='Delete for good';del.classList.add('red');return}run(del,async()=>{await dropGame(o.slot);await fill();$('gshut').focus();toast(`${o.name} was deleted`)})}},'Delete');del.setAttribute('aria-label',`Delete ${o.name}`);
      return h('div',{className:'gm'+(now?' now':'')},h('div',{},h('b',{},o.name),now?h('span',{className:'tagn'},'Open now'):null,h('small',{},gameLine(o))),h('div',{className:'gb'},now?null:act('gopen'+o.slot,'Open',async()=>{await openGame(o.slot);d.close();toast(`${S.name} is open`)}),del))}))}
  const calm=b=>{delete b.dataset.sure;b.textContent='Delete';b.classList.remove('red')};
  try{await fill()}catch(e){list.replaceChildren();err.textContent=sayFail(e)}}
const gamesBtn=(id,c='w')=>h('button',{className:c,id,on:()=>gamesBox()},'My games');
function playText(o){$('play').textContent=o?'Keep building':'Start building';$('playc').textContent=o?'Continue with cheats on':'Start with cheats on';let b=$('nowg');if(!b){b=h('div',{id:'nowg'},h('span',{}),gamesBtn('introgames'));$('intro').append(b)}b.hidden=!o;b.firstChild.replaceChildren(h('b',{},S.name),`, ${STAGES[S.st]} stage`)}
