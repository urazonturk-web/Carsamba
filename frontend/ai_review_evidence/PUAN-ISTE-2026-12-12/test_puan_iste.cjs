// Gerçek src/game/puanIste.ts'teki puanIstensinMi'yi çalıştırır (storage ve GameCenter sahte).
const ts=require("typescript"),fs=require("fs"),vm=require("vm"),path=require("path");
const src=fs.readFileSync(path.join(__dirname,"../../src/game/puanIste.ts"),"utf8");
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const mem={};let istek=0;
const fake={"@/src/utils/storage":{storage:{getItem:async(k,f)=>k in mem?mem[k]:f,setItem:async(k,v)=>{mem[k]=v;return true}}},
 "../../modules/byzantion-gamecenter/src":{requestReview:async()=>{istek++;return true}}};
const m={exports:{}};vm.runInNewContext(js,{module:m,exports:m.exports,require:(n)=>fake[n],setTimeout:(f)=>f(),Date,process:{env:{}}});
const {puanIstensinMi,oyunBittiPuan,PUAN_EN_AZ_OYUN,PUAN_ARALIK_GUN}=m.exports;
const G=86400000,now=1e12;let ok=0,fail=0;const t=(ad,a,b)=>{if(a===b)ok++;else{fail++;console.log("HATA",ad,a,b)}};
t("rekor yok",puanIstensinMi(50,false,0,now),false);
t("az oyun",puanIstensinMi(PUAN_EN_AZ_OYUN-1,true,0,now),false);
t("ilk uygun",puanIstensinMi(PUAN_EN_AZ_OYUN,true,0,now),true);
t("119 gün",puanIstensinMi(99,true,now-(PUAN_ARALIK_GUN-1)*G,now),false);
t("120 gün",puanIstensinMi(99,true,now-PUAN_ARALIK_GUN*G,now),true);
(async()=>{
 for(let i=1;i<=7;i++) t("oyun "+i,await oyunBittiPuan(true),false);
 t("8. oyun rekor",await oyunBittiPuan(true),true);
 t("9. oyun rekor (aralık)",await oyunBittiPuan(true),false);
 t("istek sayısı",istek,1);t("sayaç",mem["puan.oyunSayisi"],9);
 // Oyuncu yeni oyuna geçtiyse sorulmaz ve son istek tarihi yazılmaz.
 for(const k in mem) delete mem[k]; istek=0; mem["puan.oyunSayisi"]=20;
 t("yeni oyuna geçti",await oyunBittiPuan(true,()=>false),false);
 t("tarih yazılmadı",mem["puan.sonIstek"],undefined);
 t("sonraki rekorda sorar",await oyunBittiPuan(true,()=>true),true);
 t("istek sayısı 2",istek,1);
 console.log(`gecti ${ok}/${ok+fail}`);process.exit(fail?1:0);
})();
