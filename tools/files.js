/* the list of source files comes from build.js, so tools always load what the game loads. rules(dir) is everything up to the rules, without screens */
const f=require('fs'),p=require('path');const N=eval(/const N=(\[[^\]]*\])/.exec(f.readFileSync(p.join(__dirname,'../build.js'),'utf8'))[1]);
exports.names=N;exports.rules=(dir,to='plans')=>N.slice(0,N.indexOf(to)+1).map(n=>f.readFileSync(p.join(dir,n+'.js'),'utf8')).join('\n');
