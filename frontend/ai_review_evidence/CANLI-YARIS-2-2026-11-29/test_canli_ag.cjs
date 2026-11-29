// CANLI YARIŞ 2. aşama: ağ protokolü + hakem testi. Çalıştır: node test_canli_ag.cjs (0 = geçti).
const fs = require("fs"), path = require("path"), vm = require("vm");
const ts = require("typescript");
const root = path.resolve(__dirname, "../..");
const cache = {};
function load(rel) {
  if (cache[rel]) return cache[rel];
  const src = fs.readFileSync(path.join(root, "src/game", rel + ".ts"), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const mod = { exports: {} };
  cache[rel] = mod.exports;
  const req = (n) => (n.startsWith("./") ? load(n.slice(2)) : require(n));
  vm.runInNewContext(js, { module: mod, exports: mod.exports, require: req, __DEV__: false, Math, console, JSON, Number, Array, String, Object });
  return (cache[rel] = mod.exports);
}
const A = load("canli-ag");
const C = load("canli");
const Y = load("yaris");
let fail = 0, n = 0;
function ok(cond, msg) { n++; console.log((cond ? "GEÇTİ " : "KALDI ") + msg); if (!cond) fail++; }

// ---- base64 / UTF-8 ----
for (const s of ["", "a", "ab", "abc", "Bekir Ürazöntürk", "Çarşı İğne ŞĞÜÖÇı", "emoji 🐈🐟", "{\"k\":\"H\"}"]) {
  ok(A.base64Oku(A.base64Yaz(s) || "") === (s === "" ? null : s), `base64 gidiş-dönüş: ${JSON.stringify(s)}`);
}
ok(A.base64Yaz("Man") === Buffer.from("Man").toString("base64") && A.base64Yaz("Çay 🐈") === Buffer.from("Çay 🐈").toString("base64"), "base64 Node Buffer ile aynı (Swift Data.base64EncodedString ile uyumlu)");
ok(A.base64Oku("@@@@") === null && A.base64Oku("abc") === null && A.base64Oku("QQ=A") === null, "bozuk base64 reddedilir");
ok(A.base64Oku(Buffer.from([0xff, 0xfe, 0x41]).toString("base64")) === null, "bozuk UTF-8 reddedilir");
ok(A.base64Oku("QUFB".repeat(2000)) === null, "çok uzun veri reddedilir");

// ---- Mesaj gidiş-dönüş ----
const ornek = [
  { k: "H", v: 1, ad: "Uraz" },
  { k: "P", t: 1732888888123 },
  { k: "Q", t: 1732888888123 },
  { k: "S", tohum: 4294967295, ms: 2950 },
  { k: "E", e: [1234, Y.EV_LAND, 13, 920] },
  { k: "D", s: 7, p: [12, 9], c: 1, w: -1, b: 0, dg: [1, 8, 2], o: [0, 3] },
  { k: "B", n: "vazgecti" },
];
for (const m of ornek) ok(JSON.stringify(A.mesajCoz(A.mesajYaz(m))) === JSON.stringify(m), `mesaj gidiş-dönüş ${m.k}`);
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64");
const kotu = [
  ["boş", ""], ["sayı", 42], ["JSON değil", Buffer.from("merhaba").toString("base64")], ["dizi", b64([1, 2])],
  ["bilinmeyen tür", b64({ k: "X" })],
  ["EV kule eksi", b64({ k: "E", e: [10, 1, -1, 500] })], ["EV kule çok büyük", b64({ k: "E", e: [10, 1, 501, 500] })],
  ["EV tür 4", b64({ k: "E", e: [10, 4, 3, 500] })], ["EV oran 2001", b64({ k: "E", e: [10, 1, 3, 2001] })],
  ["EV t kesirli", b64({ k: "E", e: [10.5, 1, 3, 500] })], ["EV t metin", b64({ k: "E", e: ["10", 1, 3, 500] })],
  ["EV 3 eleman", b64({ k: "E", e: [10, 1, 3] })], ["EV t > 1 saat", b64({ k: "E", e: [3600001, 1, 3, 500] })],
  ["START tohum eksi", b64({ k: "S", tohum: -1, ms: 3000 })], ["START ms 20000", b64({ k: "S", tohum: 5, ms: 20000 })],
  ["DURUM kedi 2", b64({ k: "D", s: 1, p: [0, 0], c: 2, w: -1, b: 0 })], ["DURUM b true", b64({ k: "D", s: 1, p: [0, 0], c: 0, w: -1, b: true })],
  ["DURUM dg kim 2", b64({ k: "D", s: 1, p: [0, 0], c: 0, w: -1, b: 0, dg: [2, 3, 1] })], ["DURUM olay 9", b64({ k: "D", s: 1, p: [0, 0], c: 0, w: -1, b: 0, o: [0, 9] })],
  ["SON neden", b64({ k: "B", n: "kazandim" })], ["HELLO sürüm yok", b64({ k: "H", ad: "x" })], ["PING NaN", b64({ k: "P", t: "x" })],
];
for (const [ad, v] of kotu) ok(A.mesajCoz(v) === null, `reddedilir: ${ad}`);
{ const m = A.mesajCoz(b64({ k: "H", v: 1, ad: "  Ad\u0000\u202eSoyad".padEnd(80, "x") }));
  ok(m && m.ad.indexOf("\u0000") < 0 && m.ad.indexOf("\u202e") < 0 && Array.from(m.ad).length <= 32, "HELLO adı temizlenir ve 32 karaktere kısalır"); }
{ const m = A.mesajCoz(b64({ k: "H", v: 1, ad: 12 })); ok(m && m.ad === "", "HELLO adı metin değilse boş"); }

// ---- Hakem seçimi / geri sayım ----
ok(A.hakemMi("A:1", "B:2") === true && A.hakemMi("B:2", "A:1") === false, "hakem: kimliği küçük olan, iki tarafta tutarlı");
ok(A.misafirGeriSayim(200) === 2900 && A.misafirGeriSayim(NaN) === 3000 && A.misafirGeriSayim(99999) === 2000, "misafir geri sayımı 3000 − RTT/2 (RTT en çok 2 sn sayılır)");

// ---- Hakem adımı ----
{ const h = A.hakemYeni(C.canliYeni());
  ok(A.hakemAdim(h, C.BEN, Y.EV_LAUNCH, 0, 0).durum === null, "fırlatış durum değiştirmez → DURUM yok");
  let r = A.hakemAdim(h, C.RAKIP, Y.EV_LAND, 4, 0.5);
  ok(r.olay === "aldi" && r.durum.c === C.RAKIP && r.durum.o[0] === C.RAKIP && r.durum.o[1] === 1 && r.durum.s === 1, "misafir 4'e ilk iner → kedi misafirde, DURUM olay=aldı");
  A.hakemAdim(h, C.BEN, Y.EV_LAND, 12, 0.5);
  r = A.hakemAdim(h, C.RAKIP, Y.EV_FALL, 4, 0);
  ok(r.dogus === 3 && r.durum.dg[0] === C.RAKIP && r.durum.dg[1] === 3 && r.durum.dg[2] === 1, "misafir 4'ten düşer, hakem 12 → doğuş 3 (1. düşüş)");
  ok(r.olay === "gecti" && r.durum.c === C.BEN, "kedi sahibi düştü → kedi hakeme geçti");
  A.hakemAdim(h, C.RAKIP, Y.EV_RESPAWN, 3, 0.5);
  ok(h.d.rakip === 3, "misafir doğuşu hakem durumuna işlendi");
  r = A.hakemAdim(h, C.BEN, Y.EV_FALL, 12, 0);
  ok(r.dogus === 2 && r.durum.dg[0] === C.BEN, "öndeki hakem düşer → arkadakinin (3) bir gerisi: 2");
  r = A.hakemAdim(h, C.RAKIP, Y.EV_LAND, 25, 0.5);
  ok(r.durum.b === 1 && r.durum.w === C.RAKIP, "misafir 25'e iner → bitti, kazanan misafir"); }

// ---- Misafir uygulaması (bakış çevirisi) ----
{ const d = C.canliYeni();
  const r = A.misafirUygula(d, { k: "D", s: 3, p: [5, 7], c: C.RAKIP, w: -1, b: 0, dg: [C.RAKIP, 4, 2], o: [C.RAKIP, 2] }, 2, 2);
  ok(d.kedi === C.BEN, "hakemin 'misafirde' dediği kedi misafirde 'bende' olur");
  ok(r.dogus === 4, "misafirin kendi doğuşu hakemden gelir (düşüş sayısı tutuyor)");
  ok(r.olay.kim === C.BEN && r.olay.olay === "caldi", "olay bakışı çevrilir: misafir çaldı → 'ben çaldım'");
  ok(A.misafirUygula(d, { k: "D", s: 3, p: [0, 0], c: C.BEN, w: -1, b: 0 }, 3, 2) === null && d.kedi === C.BEN, "eski/yinelenen DURUM atlanır");
  const r2 = A.misafirUygula(d, { k: "D", s: 4, p: [0, 0], c: C.BEN, w: -1, b: 0, dg: [C.RAKIP, 9, 1] }, 3, 2);
  ok(r2.dogus === null, "eski düşüşün doğuşu (sayı tutmuyor) kullanılmaz");
  const r3 = A.misafirUygula(d, { k: "D", s: 5, p: [25, 3], c: C.BEN, w: C.BEN, b: 1 }, 4, 2);
  ok(r3.bitti && d.bitti && d.kazanan === C.RAKIP && d.kedi === C.RAKIP, "hakem kazandı → misafirde kazanan 'rakip'"); }

// ---- İki telefon benzetimi: gecikmeli, sıralı kanal; iki taraf sonunda aynı kararda ----
function benzetim(tohum, gecikme) {
  let rng = tohum >>> 0;
  const rnd = () => { let t = (rng = (rng + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hakem = A.hakemYeni(C.canliYeni());
  const mis = { d: C.canliYeni(), sonS: 0, dusus: 0, dogusHakem: [], dogusYerel: [] };
  const kanal = []; // {var, kime, veri}
  const gonder = (now, kime, m) => kanal.push({ var: now + gecikme, kime, veri: A.mesajYaz(m) });
  const oyuncu = [{ kule: 0, sonraki: 200 + 300 * rnd(), dustu: false }, { kule: 0, sonraki: 250 + 300 * rnd(), dustu: false }];
  let hata = false;
  for (let now = 0; now < 400000 && !(hakem.d.bitti && mis.d.bitti); now += 10) {
    // teslim
    while (kanal.length && kanal[0].var <= now) {
      const p = kanal.shift();
      const m = A.mesajCoz(p.veri);
      if (!m) { hata = true; continue; }
      if (p.kime === "hakem" && m.k === "E") {
        const r = A.hakemAdim(hakem, C.RAKIP, m.e[1], m.e[2], m.e[3] / 1000);
        if (r.durum) gonder(now, "mis", r.durum);
      } else if (p.kime === "mis" && m.k === "E") {
        if (m.e[1] === Y.EV_LAND) C.canliInis(mis.d, C.RAKIP, m.e[2], m.e[3] / 1000);
        else if (m.e[1] === Y.EV_FALL) C.canliDusus(mis.d, C.RAKIP);
        else if (m.e[1] === Y.EV_RESPAWN) C.canliDogus(mis.d, C.RAKIP, m.e[2]);
      } else if (p.kime === "mis" && m.k === "D") {
        const r = A.misafirUygula(mis.d, m, mis.sonS, mis.dusus);
        if (r) { mis.sonS = m.s; if (r.dogus !== null) mis.dogusHakem[mis.dusus] = r.dogus; }
      }
    }
    // oyuncular (0 = hakem, 1 = misafir)
    for (let i = 0; i < 2; i++) {
      const o = oyuncu[i];
      if (hakem.d.bitti && i === 0) continue;
      if (mis.d.bitti && i === 1) continue;
      if (now < o.sonraki) continue;
      if (o.dustu) {
        // doğuş: misafir hakemin dediği kuleyi kullanır (yoksa yerel)
        const kule = i === 0 ? o.dogus : (mis.dogusHakem[mis.dusus] ?? mis.dogusYerel[mis.dusus]);
        o.kule = kule; o.dustu = false; o.sonraki = now + 300 + 400 * rnd();
        if (i === 0) { const r = A.hakemAdim(hakem, C.BEN, Y.EV_RESPAWN, kule, 0.5); gonder(now, "mis", { k: "E", e: [now, Y.EV_RESPAWN, kule, 500] }); if (r.durum) gonder(now, "mis", r.durum); }
        else { C.canliDogus(mis.d, C.BEN, kule); gonder(now, "hakem", { k: "E", e: [now, Y.EV_RESPAWN, kule, 500] }); }
        continue;
      }
      const dus = rnd() < 0.15;
      if (dus) {
        o.dustu = true; o.sonraki = now + 700;
        if (i === 0) { const r = A.hakemAdim(hakem, C.BEN, Y.EV_FALL, o.kule, 0); o.dogus = r.dogus; gonder(now, "mis", { k: "E", e: [now, Y.EV_FALL, o.kule, 0] }); gonder(now, "mis", r.durum); }
        else { mis.dusus++; mis.dogusYerel[mis.dusus] = C.canliDusus(mis.d, C.BEN).kule; gonder(now, "hakem", { k: "E", e: [now, Y.EV_FALL, o.kule, 0] }); }
      } else {
        o.kule += 1; const oran = rnd() < 0.2 ? 0.95 : 0.5; o.sonraki = now + 500 + 500 * rnd();
        const e = [now, Y.EV_LAND, o.kule, Math.round(oran * 1000)];
        if (i === 0) { const r = A.hakemAdim(hakem, C.BEN, Y.EV_LAND, o.kule, oran); gonder(now, "mis", { k: "E", e }); gonder(now, "mis", r.durum); }
        else { C.canliInis(mis.d, C.BEN, o.kule, oran); gonder(now, "hakem", { k: "E", e }); }
      }
    }
  }
  // kanal boşalsın
  for (const p of kanal.splice(0)) { const m = A.mesajCoz(p.veri); if (p.kime === "mis" && m && m.k === "D") { const r = A.misafirUygula(mis.d, m, mis.sonS, mis.dusus); if (r) mis.sonS = m.s; } }
  const ayni = hakem.d.bitti && mis.d.bitti && hakem.d.kazanan === (1 - mis.d.kazanan) && (hakem.d.kedi === C.KIMSE ? mis.d.kedi === C.KIMSE : hakem.d.kedi === 1 - mis.d.kedi);
  const dogusHakemden = mis.dogusHakem.filter((x) => x !== undefined).length;
  return { ayni, hata, kazanan: hakem.d.kazanan, kedi: hakem.d.kedi, dusus: mis.dusus, dogusHakemden };
}
let hepsiAyni = true, hic = false, toplamDusus = 0, hakemdenDogus = 0;
for (let t = 1; t <= 50; t++) { const r = benzetim(t * 7919, 40 + (t % 5) * 60); if (!r.ayni) hepsiAyni = false; if (r.hata) hic = true; toplamDusus += r.dusus; hakemdenDogus += r.dogusHakemden; }
ok(!hic, "benzetim: 50 yarışta hiçbir mesaj bozulmadı");
ok(hepsiAyni, "benzetim: 50 yarışta (40–280 ms gecikme) iki telefon kazanan ve kedide aynı kararda");
ok(hakemdenDogus === toplamDusus && toplamDusus > 0, `benzetim: misafirin ${toplamDusus} düşüşünün hepsinde doğuş kulesi hakemden geldi`);

console.log(fail ? `${fail}/${n} KALDI` : `HEPSİ GEÇTİ (${n}/${n})`);
process.exit(fail ? 1 : 0);
