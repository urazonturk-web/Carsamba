// Tam isabet şeridi ölçümü — oyunun GERÇEK config/jump/landing/procedural-course kodu (TestFlight gibi KOLAY_BASLANGIC=1).
// Her kulede: sonraki kuleye indiren basış penceresi (1 ms adım) ve bunun içinde iniş noktası kule ortasına ±tol olan alt pencere.
// Oyunun hesabı: offset = ayakX - (kule.x + kule.width/2); tam isabet |offset| <= CONFIG.perfectTolerance (app/index.tsx:4838-4840).
// Kullanım: node sim_tam_isabet.cjs [tohum] [kule]
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "../..");
const ts = require(root + "/node_modules/typescript");
const proc = { env: { EXPO_PUBLIC_KOLAY_BASLANGIC: "1" } };
function load(p, imp = {}) { const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(root + p, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, require: (id) => imp[id], Math, process: proc });
  return exports; }
const cfgMod = load("/src/game/config.ts");
const jumpMod = load("/src/game/jump.ts", { "./config": cfgMod });
const landMod = load("/src/game/landing.ts", { "./config": cfgMod });
const stopsMod = load("/src/game/stops.ts");
const procMod = load("/src/game/procedural-course.ts", { "./config": cfgMod, "./jump": jumpMod, "./stops": stopsMod });
const C = cfgMod.CONFIG, PH = C.playerHeight, FOOT = C.playerWidth * 2.16 * 0.8, MAXMS = C.maxChargeDuration * 1000;
if (!C.kolayBaslangic) throw new Error("kolay başlangıç açılmadı");
const TOHUM = +process.argv[2] || 20, KULE = +process.argv[3] || 60, W = 402;
function ucus(aday, sx, sy, c) { const v = jumpMod.jumpVelocity(c, W); let x = sx, y = sy, vy = v.vy;
  for (let s = 0; s < 480; s++) { const px = x, pb = y + PH / 2; const f = jumpMod.advanceFlight(x, y, v.vx, vy, 1 / 120, W); x = f.x; y = f.y; vy = f.vy;
    if (vy > 0) { const k = landMod.findFootLanding(aday, px, x, pb, y + PH / 2, FOOT); if (k) return { id: aday[k.index].id, x: k.x }; }
    if (y > 3000) return null; } return null; }
function parkur(seed) { const rand = procMod.makeRand(seed); const l = [{ id: 0, x: 0, topY: 0, width: C.startTowerWidth, cat: 0 }];
  for (let i = 1; i <= KULE; i++) l.push(procMod.generateProceduralPlatform(l[i - 1], i, rand, W)); return l; }
// Adaylar: mevcut sabit ±22, sabit ±15, kule genişliğinin %20 / %25 / %30'u (yarı genişlik oranı).
const ADAY = { "sabit22 (şimdiki)": () => C.perfectTolerance, "sabit18": () => 18, "sabit15": () => 15, "gen%20": (w) => 0.2 * w, "gen%25": (w) => 0.25 * w, "gen%30": (w) => 0.3 * w };
const sonuc = []; // her kule: {gen, sinif, pencere, alt:{aday:ms}}
for (let s = 1; s <= TOHUM; s++) {
  const l = parkur(s * 7919); let x = l[0].x + l[0].width * 0.5;
  for (let i = 0; i < KULE; i++) {
    const aday = [l[i], l[i + 1]], hedef = l[i + 1], merkez = hedef.x + hedef.width / 2, inis = [];
    for (let ms = 1; ms <= MAXMS; ms++) { const r = ucus(aday, x, l[i].topY - PH / 2, ms / MAXMS); if (r && r.id === i + 1) inis.push({ ms, off: r.x - merkez }); }
    if (!inis.length) break;
    const alt = {}; for (const [ad, f] of Object.entries(ADAY)) { const t = f(hedef.width); alt[ad] = inis.filter((k) => Math.abs(k.off) <= t).length; }
    sonuc.push({ kule: i + 1, gen: hedef.width, pencere: inis.length, alt });
    const orta = inis[inis.length >> 1].ms; x = ucus(aday, x, l[i].topY - PH / 2, orta / MAXMS).x;
  }
}
const gruplar = { "dar (<50)": (k) => k.gen < 50, "orta (50-75)": (k) => k.gen >= 50 && k.gen < 75, "geniş (>=75)": (k) => k.gen >= 75 };
console.log(`tohum=${TOHUM} kule=${KULE} ekran=${W} perfectTolerance=${C.perfectTolerance} ölçülen iniş=${sonuc.length}`);
console.log("Kule genişliği: en dar", Math.min(...sonuc.map((k) => k.gen)).toFixed(0), "en geniş", Math.max(...sonuc.map((k) => k.gen)).toFixed(0));
console.log("\nTam isabet payı = tam isabet basış penceresi / iniş basış penceresi (rastgele isabetli basışta tam isabet olasılığı)");
const sat = ["grup".padEnd(14) + "n".padStart(5) + Object.keys(ADAY).map((a) => a.padStart(19)).join("")];
for (const [g, f] of Object.entries(gruplar)) { const k = sonuc.filter(f); if (!k.length) continue;
  sat.push(g.padEnd(14) + String(k.length).padStart(5) + Object.keys(ADAY).map((a) => (100 * k.reduce((t, x) => t + x.alt[a], 0) / k.reduce((t, x) => t + x.pencere, 0)).toFixed(0).padStart(18) + "%").join("")); }
const hep = sonuc; sat.push("hepsi".padEnd(14) + String(hep.length).padStart(5) + Object.keys(ADAY).map((a) => (100 * hep.reduce((t, x) => t + x.alt[a], 0) / hep.reduce((t, x) => t + x.pencere, 0)).toFixed(0).padStart(18) + "%").join(""));
console.log(sat.join("\n"));
console.log("\nTam isabet basış penceresi (ms, medyan) — oyuncunun tutturması gereken süre aralığı");
for (const [g, f] of Object.entries(gruplar)) { const k = sonuc.filter(f); if (!k.length) continue;
  const med = (a) => { const v = k.map((x) => x.alt[a]).sort((p, q) => p - q); return v[v.length >> 1]; };
  console.log(g.padEnd(14), "iniş penceresi", String(k.map((x) => x.pencere).sort((p, q) => p - q)[k.length >> 1]).padStart(3), "ms |", Object.keys(ADAY).map((a) => `${a} ${med(a)}`).join(" · ")); }
