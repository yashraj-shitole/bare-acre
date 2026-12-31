/* A stand-in for Supabase on this computer, so tests never touch real accounts. node tools/standin.js */
const http=require('http'),f=require('fs'),p=require('path'),c=require('crypto'),root=p.join(__dirname,'..'),csp=JSON.parse(f.readFileSync(p.join(root,'vercel.json'))).headers[0].headers[0].value.replace(/connect-src [^;]+/,"connect-src 'self'");
let users=[],saves={},down=false,log=[];const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const ses=u=>{const exp=Math.floor(Date.now()/1000)+3600;return{access_token:`${b64({alg:'HS256',typ:'JWT'})}.${b64({sub:u.id,email:u.email,role:'authenticated',exp})}.x`,token_type:'bearer',expires_in:3600,expires_at:exp,refresh_token:'r-'+u.id,user:pub(u)}},pub=u=>({id:u.id,aud:'authenticated',role:'authenticated',email:u.email,identities:[{}],app_metadata:{},user_metadata:{},created_at:'2026-12-31T00:00:00Z'});
http.createServer((q,r)=>{let body='';q.on('data',d=>body+=d).on('end',()=>{const u=new URL(q.url,'http://x'),path=u.pathname,out=(s,o)=>{r.writeHead(s,{'content-type':'application/json'});r.end(o===undefined?'':JSON.stringify(o))},J=body?JSON.parse(body):{};
  if(path==='/t'){if('down'in J)down=J.down;if(J.save)saves[J.save.user_id+J.save.slot]={updated_at:new Date().toISOString(),...J.save};if(J.confirm)users.find(x=>x.email===J.confirm).ok=true;if(J.drop)delete saves[J.drop];if(J.users)users.push(...J.users);if(J.lose)global.lose=1;return out(200,{users:users.map(({id,email,ok})=>({id,email,ok})),saves,log:log.splice(0)})}
  if(path==='/'||path==='/index.html'||path==='/bot.js'){r.writeHead(200,{'content-type':path==='/bot.js'?'text/javascript':'text/html','cache-control':'no-store','content-security-policy':csp.replace("script-src","script-src 'self' 'unsafe-eval'")});return r.end(path==='/bot.js'?f.readFileSync(p.join(root,'tools/bot.js')):f.readFileSync(p.join(root,'test/index.html'),'utf8').replace('<body>','<body><script>window.BARE_ACRE={url:location.origin,key:"test"}</script>'))}
  if(down)return q.socket.destroy();log.push(q.method+' '+path+u.search);
  let me=null;try{me=JSON.parse(Buffer.from((q.headers.authorization||'').split('.')[1],'base64url')).sub}catch{}
  const no=(s,code)=>out(s,{code,error_code:code,msg:code,message:code});
  if(path==='/auth/v1/signup'){if(!users.some(x=>x.email===J.email))users.push({id:c.randomUUID(),email:J.email,pw:J.password,ok:false});return out(200,{...pub(users.find(x=>x.email===J.email)),confirmation_sent_at:'x'})}
  if(path==='/auth/v1/token'){const x=J.refresh_token?users.find(x=>'r-'+x.id===J.refresh_token):users.find(x=>x.email===J.email&&x.pw===J.password);if(!x)return no(400,'invalid_credentials');if(!x.ok)return no(400,'email_not_confirmed');return out(200,ses(x))}
  if(path==='/auth/v1/user'){const x=users.find(x=>x.id===me);if(!x)return no(401,'session_not_found');if(q.method==='PUT'){if(x.pw===J.password)return no(422,'same_password');x.pw=J.password}return out(200,pub(x))}
  if(path==='/auth/v1/logout')return out(204);if(path==='/auth/v1/recover')return out(200,{});
  if(path==='/rest/v1/saves'){if(!me)return no(401,'42501');const Q=k=>(u.searchParams.get(k)||'').slice(3),mine=Object.values(saves).filter(r=>r.user_id===me&&Q('user_id')===me&&(!Q('slot')||r.slot===+Q('slot')));
    const col=(r,c)=>{const [n,p]=c.includes(':')?c.split(':'):[c,c],m=p.split(/->>?/);return[n,m.length>1?(r[m[0]][m[1]]??null):r[p]]},cols=(u.searchParams.get('select')||'').split(',');
    if(q.method==='GET')return out(200,mine.map(r=>Object.fromEntries(cols.map(c=>col(r,c)))));
    if(q.method==='POST'){if(J.user_id!==me)return no(403,'42501');if(J.slot<1||J.slot>10)return no(400,'23514');const k=me+J.slot;if(saves[k])return no(409,'23505');saves[k]={...J,updated_at:new Date().toISOString()};return out(201,[{rev:J.rev}])}
    if(q.method==='DELETE'){for(const r of mine)delete saves[r.user_id+r.slot];return out(204)}
    if(q.method==='PATCH'){const r=mine[0];if(!r||r.rev!==+Q('rev'))return out(200,[]);Object.assign(r,J,{updated_at:new Date().toISOString()});if(global.lose){global.lose=0;return q.socket.destroy()}return out(200,[{rev:J.rev}])}}
  out(404,{})})}).listen(8769,'127.0.0.1',()=>console.log('up'));
