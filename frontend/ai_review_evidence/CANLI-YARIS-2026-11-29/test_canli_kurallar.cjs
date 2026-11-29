// CANLI YARIŞ kural testi. Çalıştır: node test_canli_kurallar.cjs (0 = geçti).
const fs = require("fs"), path = require("path"), vm = require("vm");
const ts = require("typescript");
const root = path.resolve(__dirname, "../..");
const cache = {};
function load(rel, dev) {
  const key = rel + dev;
  if (cache[key]) return cache[key];
  const src = fs.readFileSync(path.join(root, "src/game", rel + ".ts"), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const mod = { exports: {} };
  const req = (n) => (n.startsWith("./") ? load(n.slice(2), dev) : require(n));
  vm.runInNewContext(js, { module: mod, exports: mod.exports, require: req, __DEV__: dev, Math, console });
  return (cache[key] = mod.exports);
}
const C = load("canli", true);
const Y = load("yaris", true);
let fail = 0;
function ok(cond, msg) { console.log((cond ? "GEÇTİ " : "KALDI ") + msg); if (!cond) fail++; }

// Doğuş kulesi
ok(C.dogusKulesi(12, 8) === 7, "öndeki (12) düşer, rakip 8 → 7. kule");
ok(C.dogusKulesi(5, 9) === 4, "arkadaki (5) düşer, rakip 9 → 4. kule");
ok(C.dogusKulesi(0, 0) === 0, "ikisi de 0 → 0");
ok(C.dogusKulesi(1, 0) === 0, "1 ve 0 → 0 (eksiye inmez)");
{ const d = C.canliYeni(); C.canliInis(d, C.BEN, 12, 0.5); C.canliInis(d, C.RAKIP, 8, 0.5);
  ok(C.canliDusus(d, C.BEN).kule === 7, "durum: ben 12 düşerim → 7");
  ok(C.canliDusus(d, C.RAKIP).kule === 7, "durum: rakip 8 düşer → 7"); }

// Kedi
{ const d = C.canliYeni();
  ok(C.canliInis(d, C.BEN, 3, 0.5) === null && d.kedi === C.KIMSE, "3. kule: kedi yok");
  ok(C.canliInis(d, C.RAKIP, 4, 0.5) === "aldi" && d.kedi === C.RAKIP, "4. kuleye ilk inen (rakip) alır");
  ok(C.canliInis(d, C.BEN, 4, 0.5) === null && d.kedi === C.RAKIP, "4. kuleye ikinci inen almaz");
  ok(C.canliDusus(d, C.BEN).olay === null && d.kedi === C.RAKIP, "sahibi olmayan düşerse kedi yerinde");
  ok(C.canliDusus(d, C.RAKIP).olay === "gecti" && d.kedi === C.BEN, "sahibi düşer → kedi rakibe geçer");
  ok(C.canliInis(d, C.RAKIP, 9, 0.5) === null && d.kedi === C.BEN, "balık kulesine ortadan iniş: çalamaz");
  ok(C.canliInis(d, C.RAKIP, 10, 0.95) === null && d.kedi === C.BEN, "balıksız kuleye kıl payı: çalamaz");
  ok(C.canliInis(d, C.BEN, 13, 0.95) === null && d.kedi === C.BEN, "sahibi kıl payı inerse değişmez");
  ok(C.canliInis(d, C.RAKIP, 13, 0.12) === "caldi" && d.kedi === C.RAKIP, "sahibi olmayan balık kulesine 0.12 → çalar");
  ok(C.canliInis(d, C.BEN, 17, 0.88) === "caldi" && d.kedi === C.BEN, "0.88 de kıl payı → geri alır");
  ok(C.canliInis(d, C.RAKIP, 21, 0.13) === null, "0.13 kıl payı değil");
  ok(C.kediSonucMetni(C.BEN) === "Kedi sende bitirdi" && C.kediSonucMetni(C.RAKIP) === "Kedi rakipte kaldı", "sonuç metinleri"); }

// Bitiş
{ const d = C.canliYeni();
  C.canliInis(d, C.BEN, 24, 0.5); ok(!d.bitti, "24: bitmedi");
  C.canliInis(d, C.RAKIP, 25, 0.5); ok(d.bitti && d.kazanan === C.RAKIP, "25'e ilk inen kazanır");
  C.canliInis(d, C.BEN, 25, 0.5); ok(d.kazanan === C.RAKIP, "sonradan inen kazanmaz"); }

// Test rakibi: olaylar zaman sırasında, doğuş kuralına uyar, sonunda 25'e varır.
{ const b = C.testRakipYeni(12345); const log = [];
  for (let t = 0; t < 600000 && b.durum !== 3; t += 100) C.testRakipAdim(b, t, log, 6, false);
  let sirali = true, kural = true, dusus = 0, son = 0;
  for (let i = 0; i < log.length; i += 4) {
    if (i && log[i] < log[i - 4]) sirali = false;
    if (log[i + 1] === Y.EV_FALL) { dusus++; son = log[i + 2]; }
    if (log[i + 1] === Y.EV_RESPAWN && log[i + 2] !== Math.max(0, Math.min(son, 6) - 1)) kural = false;
  }
  ok(sirali, "bot olayları zaman sırasında");
  ok(kural, "bot doğuşu = max(0, min(bot, oyuncu) - 1)");
  ok(b.durum === 3 && b.kule === 25, `bot 25'e vardı (düşüş ${dusus})`); }
{ const b = C.testRakipYeni(7); const log = []; let calma = 0;
  for (let t = 0; t < 600000 && b.durum !== 3; t += 100) C.testRakipAdim(b, t, log, 0, true);
  for (let i = 0; i < log.length; i += 4) if (log[i + 1] === Y.EV_LAND && C.balikKulesi(log[i + 2]) && log[i + 3] >= 880) calma++;
  ok(calma > 0, `oyuncuda kedi varken bot balık kulesinde kıl payı dener (${calma})`); }
// 2026-11-29 2. aşama: CANLI_ON yayında açık (kullanıcı kararı); yayında kapalı kalan artık yalnız test rakibi seçeneği.
ok(load("canli", false).CANLI_TEST_RAKIP_IZIN === false && load("canli", true).CANLI_TEST_RAKIP_IZIN === true, "__DEV__ kapalıyken test rakibi seçeneği kapalı");

console.log(fail ? `${fail} KALDI` : "HEPSİ GEÇTİ");
process.exit(fail ? 1 : 0);
