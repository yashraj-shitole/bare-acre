/* ---- accounts and online saves. Only the version with its own web address has this file:
   pages on claude.ai may not contact other servers. Both values below are meant to be public;
   the rules on the saves table are what keep one player out of another's games. ---- */
const CLOUD=window.BARE_ACRE||{url:'https://vejwurqvmafumhjfzdic.supabase.co',key:'sb_publishable_zzSsfhz5p7W8BuL1Zmm1Kw_4c1fsC0h'};
const WHO='bareacre-who',NOTE='bareacre-note',EVERY=60000;
/* rev, ok and dirty are about the open game. dv names this page load, so a save whose answer got lost is recognised as our own */
const AC={sb:null,me:null,rev:0,ok:0,dirty:false,busy:null,clash:false,look:false,bad:'',last:0,ready:false,leaving:false,recover:false,note:'',dv:newId()};
const within=(ms,p)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),ms))]);
const acMeta=()=>AC.me&&lsSet(slotKey()+':m',{rev:AC.rev,dirty:AC.dirty,ok:AC.ok,dv:AC.dv});
const acForget=n=>{lsDel(slotKey(n));lsDel(slotKey(n)+':m')};
const reload=note=>{hook.hold=true;if(note)lsSet(NOTE,note);location.reload()};
const acMine=q=>AC.sb.from('saves').select(q).eq('user_id',AC.me.id);
async function acAsk(q,ms=9000){const {data,error}=await within(ms,q);if(error)throw error;return data}
async function acRows(){return(await acAsk(acMine('slot,rev,updated_at,name:data->>name,st:data->st,cash:data->cash,cheat:data->cheat,ts:data->ts,gid:data->>gid,dv:data->>dv').order('slot'))).map(r=>({...r,ts:Date.parse(r.updated_at)||r.ts}))}
const acRead=n=>acAsk(acMine('data,rev,gid:data->>gid,dv:data->>dv').eq('slot',n).maybeSingle(),20000);
/* puts a game in the first free place and answers with its number, or 0 when all are taken */
async function acPlace(o,rows){const used=(rows||await acRows()).map(r=>r.slot);for(const slot of SPOTS){if(used.includes(slot))continue;const {error}=await within(20000,AC.sb.from('saves').insert({user_id:AC.me.id,slot,rev:1,data:{...o,dv:AC.dv}}));if(!error)return slot;if(error.code!=='23505')throw error}return 0}
const acStore={list:acRows,async read(n){const r=await acRead(n);return{o:r?.data,rev:r?.rev}},place:o=>acPlace(o),async remove(n){const {error}=await within(12000,AC.sb.from('saves').delete().eq('user_id',AC.me.id).eq('slot',n));if(error)throw error;acForget(n)}};

/* Decides which game to open, then starts it. */
async function acBoot(start){
  const link=/error_code=/.test(location.hash);if(link)history.replaceState(null,'',location.pathname);
  const who=lsGet(WHO);let use=null,sure=true;
  try{if(!window.supabase)throw new Error('library');
    AC.sb=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{storageKey:'bareacre-login'}});AC.sb.auth.onAuthStateChange(acEvent);
    const {data,error}=await within(9000,AC.sb.auth.getSession());if(error&&!data?.session)throw error;
    if(data.session)AC.me={id:data.session.user.id,email:data.session.user.email}}
  catch(e){sure=false;if(who)AC.me=who;AC.bad=who?'net':''}
  if(AC.me){Sv.base=GUEST+':'+AC.me.id;hook.store=acStore;use=await acPick(!who||who.id!==AC.me.id);lsSet(WHO,AC.me);lsSet(Sv.base+'@',Sv.slot);if(use)acMeta()}else if(sure&&who)lsDel(WHO);
  Object.assign(hook,{saved:acSaved,account:acPanel,flush:acFlush,quiet:async()=>{AC.dirty=false;await AC.busy;AC.dirty=false},opened:acOpened,where:()=>AC.me?'Your games are saved to your account, so you can carry on from any device.':'Your games are saved in this browser only. Log in to keep them in your account.'});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)acLook()});addEventListener('online',()=>{AC.last=0;acPush()});
  start(use);AC.ready=true;acIntro();
  const note=[lsGet(NOTE),AC.note].filter(Boolean).join(' ');lsDel(NOTE);if(note)toast(note);
  if(AC.recover)acForm('new');else if(link)acForm('in','That link has expired or was already used. Log in, or ask for a new one.');
  if(AC.dirty)acPush()}

async function acPick(joining){
  const at=lsGet(Sv.base+'@')||1,mine=lsGet(slotKey(at)),m=lsGet(slotKey(at)+':m')||{};let rows;
  const own=(rev,dirty)=>{Sv.slot=at;AC.rev=rev;AC.dirty=dirty;AC.ok=m.ok||0;return mine},offline=()=>{AC.bad='net';if(isGame(mine))return own(m.rev||0,!!m.dirty);Sv.slot=at;AC.rev=0;return null};
  try{if(!AC.sb)throw 0;rows=await acRows()}catch{return offline()}
  AC.bad='';let open=0;
  try{
    /* something here never reached the account */
    if(isGame(mine)&&m.dirty){const r=rows.find(r=>r.slot===at);
      if(!r)return own(0,true);
      if(r.gid!==mine.gid){const n=await acPlace(mine,rows);if(!n)return own(0,true);acForget(at);Sv.slot=n;AC.rev=1;AC.ok=Date.now();return mine}
      if(r.rev===m.rev||r.dv===m.dv)return own(r.rev,true);
      if(mine.ts-(m.ok||0)>90000&&await acChoose(mine,r,'You have two versions of this game','This one was played here without a connection. The other was saved from somewhere else.')===0)return own(r.rev,true);
      open=at}
    /* games made before logging in move into the account */
    const from=lsGet(GUEST+'@')||1,left=hereList(GUEST).filter(g=>begun(lsGet(slotKey(g.slot,GUEST)))).sort((a,b)=>(b.slot===from)-(a.slot===from)||b.ts-a.ts);let moved=0,stuck=0;
    for(const g of left){const o=lsGet(slotKey(g.slot,GUEST));o.gid=o.gid||newId();const n=await acPlace(o,rows);if(!n){stuck++;continue}rows.push({...brief(n,o),rev:1});lsDel(slotKey(g.slot,GUEST));moved++;if(!open)open=n}
    if(moved)AC.note=moved===1?'Your game was added to your account.':`${moved} games were added to your account.`;
    if(stuck&&joining)AC.note+=` Your account is full, so ${stuck===1?'one game stays':stuck+' games stay'} in this browser.`;
    for(const n of SPOTS)acForget(n);
    if(!rows.length){Sv.slot=1;AC.rev=0;AC.dirty=false;return null}
    Sv.slot=open||newest(rows).slot;const r=await acRead(Sv.slot);if(!r)throw 0;AC.rev=r.rev;AC.ok=Date.now();AC.dirty=false;return r.data}
  catch{return offline()}}

function acChoose(here,there,title,why){return new Promise(done=>{const pick=n=>{d.close();done(n)},b=(id,n,o,t)=>h('button',{id,className:'it',on:()=>pick(n)},h('span',{className:'t'},h('span',{},t)),h('span',{},o.name),h('small',{},gameLine(o)));
  const d=askBox(title,h('p',{},why),b('pickhere',0,here,'The one in this browser'),b('pickthere',1,there,'The one in your account'),h('p',{className:'fine'},'Picking the one in this browser replaces the one in your account.'));d.addEventListener('cancel',e=>e.preventDefault())})}

/* ---- saving ---- */
function acSaved(){if(!AC.me)return;if($('intro').hidden)AC.dirty=true;acMeta();if(document.hidden||Date.now()-AC.last>EVERY)acPush()}
function acPush(){return AC.busy||=acSend().finally(()=>{AC.busy=null;if(!hook.hold&&!Sv.gone)acMeta()})}
/* before another game opens, this one has to be safe */
async function acFlush(){if(!AC.me)return true;for(let i=0;AC.look&&i<100;i++)await new Promise(r=>setTimeout(r,100));await AC.busy;if($('intro').hidden)AC.dirty=true;await acPush();return!AC.dirty&&!AC.clash}
function acOpened(n,rev,old){if(!AC.me)return;if(old!==n)acForget(old);AC.rev=rev;AC.ok=Date.now();AC.dirty=false;AC.last=0;AC.bad='';acMeta()}
async function acSend(){
  if(!AC.me||!AC.sb||!AC.dirty||AC.clash||AC.look||hook.hold||Sv.gone)return;
  AC.last=Date.now();AC.dirty=false;const data=JSON.parse(JSON.stringify(keep())),n=AC.rev+1,slot=Sv.slot;data.dv=AC.dv;
  try{const t=AC.sb.from('saves'),{data:got,error}=await within(20000,AC.rev?t.update({data,rev:n}).eq('user_id',AC.me.id).eq('slot',slot).eq('rev',AC.rev).select('rev'):t.insert({user_id:AC.me.id,slot,data,rev:n}).select('rev'));
    if(error&&error.code!=='23505')throw error;
    if(error||!got.length)return await acClash();
    AC.rev=n;AC.ok=Date.now();AC.bad=''}
  catch(e){AC.dirty=true;AC.bad=e?.code==='23514'?'big':e?.code==='42501'?'out':'net'}}
/* somebody saved since we last looked */
async function acClash(){
  AC.dirty=true;const row=await acRead(Sv.slot);if(!row){AC.rev=0;AC.last=0;return}
  if(row.dv===AC.dv&&row.gid===S.gid){AC.rev=row.rev;AC.last=0;return}
  /* a different game has this place now, so ours takes another */
  if(row.gid!==S.gid){const n=await acPlace(JSON.parse(JSON.stringify(keep())));if(n){acForget(Sv.slot);Sv.slot=n;lsSet(Sv.base+'@',n);AC.rev=1;AC.ok=Date.now();AC.dirty=false;AC.bad='';return}}
  AC.clash=true;document.exitPointerLock?.();const same=row.gid===S.gid;
  acChoose(keep(),row.data,same?'This game was also played somewhere else':'All 10 places in your account are taken',same?'Pick the one you want to carry on with.':'Another game took this one’s place. Pick the one to keep.').then(n=>{AC.clash=false;AC.rev=row.rev;AC.ok=Date.now();if(n===0){AC.last=0;acPush()}else acTake()})}
function acTake(note){AC.dirty=false;acForget(Sv.slot);reload(note)}
/* back in this tab: if nothing was waiting here and the account has something newer, open that. Saving waits until this has looked */
async function acLook(){const idle=()=>!AC.busy&&!AC.clash&&!Sv.busy&&!Sv.gone&&!hook.hold;if(!AC.me||!AC.sb||!AC.rev||AC.dirty||AC.look||!idle())return;AC.look=true;try{const n=Sv.slot,r=(await acRows()).find(r=>r.slot===n);if(!idle()||n!==Sv.slot)return;
  if(!r||r.gid!==S.gid)acTake('That game was deleted on another device.');else if(r.rev>AC.rev&&r.dv!==AC.dv)acTake('Opened the newer save from your other device.')}catch{}finally{AC.look=false}}

/* ---- logging in and out ---- */
function acEvent(e,ses){
  if(e==='PASSWORD_RECOVERY'){AC.recover=true;if(AC.ready)setTimeout(()=>acForm('new'));return}
  if(!AC.ready||AC.leaving||hook.hold)return;
  if(e==='SIGNED_OUT'&&AC.me){save();lsDel(WHO);reload('You were logged out. Log in to open your games again.')}
  else if(ses&&e==='SIGNED_IN'&&ses.user.id!==AC.me?.id){save();reload()}}
async function acLeave(){if(AC.leaving||Sv.busy)return;save();AC.leaving=true;for(const b of document.querySelectorAll('.out')){b.disabled=true;b.textContent='Saving…'}
  try{await within(9000,acFlush())}catch{}
  const lost=AC.dirty;hook.hold=true;if(lost)acMeta();else acForget(Sv.slot);try{await within(6000,AC.sb.auth.signOut({scope:'local'}))}catch{}lsDel('bareacre-login');lsDel(WHO);
  reload(lost?'Logged out. The last few minutes could not be saved online, but this browser still has them for when you log in again.':'Logged out. Your games are safe in your account.')}

const acSay=e=>({invalid_credentials:'That email and password do not match.',email_not_confirmed:'Open the link in the email we sent you first, then log in.',user_already_exists:'That email already has an account. Log in instead.',email_exists:'That email already has an account. Log in instead.',weak_password:'Pick a longer or less common password.',same_password:'That is already your password. Pick a different one.',email_address_invalid:'That does not look like a working email address.',email_address_not_authorized:'New accounts are not open to this address yet.',over_email_send_rate_limit:'Too many emails were sent in the last hour. Try again later.',over_request_rate_limit:'Too many tries. Wait a minute, then try again.',signup_disabled:'New accounts are closed at the moment.',session_not_found:'That link has expired. Ask for a new one.'})[e?.code]||(e?.name==='AuthRetryableFetchError'||e?.message==='slow'?'Could not reach the login service. Check your connection and try again.':'That did not work. Try again in a moment.');
function acForm(mode,msg=''){
  if(!AC.sb){toast('Could not reach the login service. Check your connection, then reload the page.');return}
  const T={in:['Log in','Log in'],up:['Create your account','Create account'],forgot:['Reset your password','Send me a link'],new:['Choose a new password','Save password']}[mode],back=location.origin+location.pathname;
  const mail=h('input',{type:'email',id:'acmail',autocomplete:'email',required:true,maxLength:254,value:acForm.mail||''}),pass=h('input',{type:'password',id:'acpass',autocomplete:mode==='in'?'current-password':'new-password',required:true,maxLength:72}),err=h('p',{className:'err',role:'alert'},msg),go=h('button',{type:'submit',id:'acgo'},T[1]);
  if(mode!=='in')pass.minLength=8;
  const see=h('button',{type:'button',className:'w sm',id:'acsee',on(){const s=pass.type==='password';pass.type=s?'text':'password';see.textContent=s?'Hide':'Show';see.setAttribute('aria-label',s?'Hide password':'Show password')}},'Show');see.setAttribute('aria-label','Show password');
  const to=(m,t)=>h('button',{type:'button',className:'ln2',id:'to'+m,on(){acForm.mail=mail.value;acForm(m)}},t);
  const f=h('form',{},mode==='new'?null:h('label',{className:'f'},'Email',mail),mode==='forgot'?h('p',{className:'fine'},'We will email you a link to choose a new password.'):h('div',{className:'pw'},h('label',{className:'f'},mode==='in'?'Password':'Password, 8 characters or more',pass),see),err,h('div',{className:'row'},go,h('button',{type:'button',className:'w',id:'acno',on:()=>d.close()},'Not now')),
    mode==='in'?h('div',{className:'alt'},to('up','Create an account'),to('forgot','Forgot your password?')):mode==='up'?h('div',{className:'alt'},to('in','I already have an account')):mode==='forgot'?h('div',{className:'alt'},to('in','Back to log in')):null);
  const d=askBox(T[0],mode==='up'?h('p',{},'Your games are saved to your account, so you can carry on from any device.'):null,f);
  const done=(t,p)=>{acForm.mail='';askBox(t,h('p',{},p),h('button',{style:'width:100%',id:'acok',on:()=>document.querySelector('dialog.ac').close()},'OK'))};
  f.addEventListener('submit',async e=>{e.preventDefault();if(go.disabled)return;go.disabled=true;go.textContent='One moment…';err.textContent='';const email=mail.value.trim(),password=pass.value,A=AC.sb.auth;
    try{const {data,error}=await within(20000,mode==='in'?A.signInWithPassword({email,password}):mode==='up'?A.signUp({email,password,options:{emailRedirectTo:back}}):mode==='forgot'?A.resetPasswordForEmail(email,{redirectTo:back}):A.updateUser({password}));if(error)throw error;
      if(mode==='up'&&!data.session)done('Check your email',`We sent a link to ${email}. Open it to finish, then your games are saved to your account. If you already have an account, log in instead.`);
      if(mode==='forgot')done('Check your email',`If ${email} has an account, a link to choose a new password is on its way.`);
      if(mode==='new'){AC.recover=false;done('Password changed','You are logged in.')}}
    catch(x){go.disabled=false;go.textContent=T[1];err.textContent=acSay(x);if(mode==='in')pass.select()}})}

/* ---- what the player sees ---- */
function acState(){if(AC.bad==='big')return'This game is too big to save online. It is still saved in this browser.';if(AC.bad==='out')return'Your account did not accept the save. Log out and in again.';if(AC.bad)return'No connection to your account. Saving in this browser until it is back.';if(!AC.ok)return'Saving to your account…';const m=Math.round((Date.now()-AC.ok)/60000);return m<1?'Saved to your account just now.':`Saved to your account ${m} min ago.`}
const acOut=()=>h('button',{className:'w out',on:acLeave},'Log out');
function acPanel(P){P.append(h('h3',{},'Account'));if(AC.me)P.append(h('div',{className:'acc'},h('div',{},h('b',{},AC.me.email),text('small',acState)),acOut()));else P.append(h('p',{},'Log in to keep your games in your account and carry on from any device.'),h('div',{className:'row'},h('button',{id:'setin',on:()=>acForm('in')},'Log in'),h('button',{id:'setup',className:'w',on:()=>acForm('up')},'Create account')))}
function acIntro(){const b=h('div',{id:'acct'},AC.me?[h('span',{},'Logged in as ',h('b',{},AC.me.email)),acOut()]:[h('span',{},'Keep your games on every device.'),h('button',{className:'w',id:'introin',on:()=>acForm('in')},'Log in'),h('button',{className:'w',id:'introup',on:()=>acForm('up')},'Create account')]);$('acct')?.remove();$('intro').append(b)}
hook.boot=acBoot;
