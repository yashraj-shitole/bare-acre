/* Builds the game from src/ into one page.
   node build.js        site/index.html  (its own web address, with accounts)
                        artifact.html    (for claude.ai, without accounts)
                        test/index.html  (site build with a test hook, never upload it) */
const f=require('fs'),p=require('path'),at=(...a)=>p.join(__dirname,...a),src=n=>f.readFileSync(at('src',n),'utf8');
const SUPA='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js" integrity="sha384-FwcSWLQVADltHPNUvAcFYVAWQOxfo21+ooyn1d4/w2k41CctUzs4Fn9o3nO11RE7" crossorigin="anonymous"></script>\n';
const N=['config/shapes','config/structure','config/equipment','config/fittings','config/computers','config/lands','config/people','config/company','config/game','config/look','config/plans','setup','logic','play','depth','plans','world','fun','panels','board','drafting','phys','bench','games','ui'],html=src('index.html'),tag=(/(<script src="[\w\/]+\.js"><\/script>)+/.exec(html)||[''])[0];
const wrong=require('./tools/check.js')(N);if(wrong.length){console.error('Nothing was built. Please fix:\n- '+wrong.join('\n- '));process.exit(1)}
/* the colours and lettering in config/look.js become the first lines of the stylesheet */
const LOOK=require('vm').runInNewContext(src('config/look.js')+';Look'),look=()=>`:root{--font:${LOOK.font},system-ui,sans-serif;${Object.entries(LOOK.colours).map(([k,v])=>`--${k}:${v}`).join(';')}}\n${Object.entries(LOOK.pins).map(([k,v])=>`.pin.${k}{background:${v}}`).join('')}\n`;
function page(online,extra=''){const names=online?[...N.slice(0,-1),'cloud','ui']:N,js=names.map(n=>src(n+'.js')).join('\n')+extra,css=look()+src('style.css')+(online?src('account.css'):'');
  if(!tag||/<\/script/i.test(js))throw Error('cannot build');new Function('"use strict";{'+js+'}');
  return html.replace('FONT',()=>LOOK.fontLink.replace(/&/g,'&amp;')).replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+css+'</style>').replace(tag,()=>(online?SUPA:'')+'<script>\n"use strict";\n{\n'+js+'\n}\n</script>')}
f.mkdirSync(at('site'),{recursive:true});f.mkdirSync(at('test'),{recursive:true});
f.writeFileSync(at('site/index.html'),page(true));f.writeFileSync(at('artifact.html'),page(false));f.writeFileSync(at('test/index.html'),page(true,'\nwindow.EV=c=>eval(c);'));
console.log('built',f.statSync(at('site/index.html')).size,f.statSync(at('artifact.html')).size);
