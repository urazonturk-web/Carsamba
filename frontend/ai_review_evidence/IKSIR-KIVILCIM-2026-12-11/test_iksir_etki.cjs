const ts=require(process.cwd()+'/node_modules/typescript'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('src/game/kurukafa.ts','utf8');
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const m={exports:{}};
vm.runInNewContext(js,{module:m,exports:m.exports,require:(n)=>n.includes('png')?1:{jumpVelocity:()=>0,flightGravity:()=>0,isStopTower:()=>false},Math});
const E=m.exports;let ok=0,n=0;
for(let s=1;s<200;s++)for(let id=4;id<60;id++){const z=E.rollSkullEffect(s*7919,id),r=E.iksirEtki(s*7919,id,true),b=E.iksirEtki(s*7919,id,false);n++;
 const mag=Math.abs(z.k-1); if(r.k<1&&b.k>1&&Math.abs(1-r.k-mag)<1e-9&&Math.abs(b.k-1-mag)<1e-9&&r.jumps===z.jumps&&b.jumps===z.jumps&&mag>=0.1&&mag<=0.3)ok++;}
console.log('durum',ok,'/',n,'kırmızı daraltır, mavi genişletir, oran ve süre zarla aynı');
