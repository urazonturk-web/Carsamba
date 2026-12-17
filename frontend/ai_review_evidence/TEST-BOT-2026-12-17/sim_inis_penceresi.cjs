// Kule kule iniş penceresi: oyunun GERÇEK config/jump/landing/procedural-course kodu ile.
// Kullanım: node ai_review_evidence/TEST-BOT-2026-12-17/sim_inis_penceresi.cjs [tohum_sayisi] [kule_sayisi]
// Her kulede: hedef (bir sonraki) kuleye indiren basış süreleri (1 ms adım, 0..450 ms), pencere genişliği,
// ortadan izin verilen sapma. Sonraki kuleye oyunun yaptığı gibi gerçek iniş x'iyle (pencere ortası basışla) geçilir.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "../..");
const ts = require(root + "/node_modules/typescript");
function load(p, imp = {}) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(root + p, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText,
    { exports, require: (id) => imp[id], Math });
  return exports;
}
const cfgMod = load("/src/game/config.ts");
const jumpMod = load("/src/game/jump.ts", { "./config": cfgMod });
const landMod = load("/src/game/landing.ts", { "./config": cfgMod });
const stopsMod = load("/src/game/stops.ts");
const procMod = load("/src/game/procedural-course.ts", { "./config": cfgMod, "./jump": jumpMod, "./stops": stopsMod });
const C = cfgMod.CONFIG, PH = C.playerHeight, FOOT = C.playerWidth * 2.16 * 0.8, MAXMS = C.maxChargeDuration * 1000;
const TOHUM = +process.argv[2] || 20, KULE = +process.argv[3] || 60;
// 4. argüman: tırmanış tavanı denemesi (CONFIG.maxClimb üzerine yazar). Verilmezse koddaki değer.
if (process.argv[4]) C.maxClimb = +process.argv[4];
console.log("maxClimb =", C.maxClimb);

function ucus(aday, sx, sy, c, W) {
  const v = jumpMod.jumpVelocity(c, W);
  let x = sx, y = sy, vy = v.vy;
  for (let s = 0; s < 480; s++) {
    const px = x, pb = y + PH / 2;
    const f = jumpMod.advanceFlight(x, y, v.vx, vy, 1 / 120, W);
    x = f.x; y = f.y; vy = f.vy;
    if (vy > 0) { const k = landMod.findFootLanding(aday, px, x, pb, y + PH / 2, FOOT); if (k) return { id: aday[k.index].id, x: k.x }; }
    if (y > 3000) return null;
  }
  return null;
}
function parkur(seed, W) {
  const rand = procMod.makeRand(seed);
  const l = [{ id: 0, x: 0, topY: 0, width: C.startTowerWidth, cat: 0 }];
  for (let i = 1; i <= KULE; i++) l.push(procMod.generateProceduralPlatform(l[i - 1], i, rand, W));
  return l;
}
function kos(seed, W) {
  const l = parkur(seed, W), sonuc = [];
  let x = l[0].x + l[0].width * 0.5;
  for (let i = 0; i < KULE; i++) {
    const aday = [l[i], l[i + 1]], isabet = [];
    for (let ms = 1; ms <= MAXMS; ms++) { const r = ucus(aday, x, l[i].topY - PH / 2, ms / MAXMS, W); if (r && r.id === i + 1) isabet.push(ms); }
    if (!isabet.length) { sonuc.push({ kule: i + 1, gen: 0 }); break; }
    const orta = isabet[Math.floor(isabet.length / 2)];
    let lo = orta, hi = orta; // ortayı içeren kesintisiz parça
    while (isabet.includes(lo - 1)) lo--;
    while (isabet.includes(hi + 1)) hi++;
    sonuc.push({ kule: i + 1, gen: hi - lo + 1, eksi: orta - lo, arti: hi - orta, orta, bosluk: l[i + 1].x - (l[i].x + l[i].width), hedefGen: l[i + 1].width });
    x = ucus(aday, x, l[i].topY - PH / 2, orta / MAXMS, W).x;
  }
  return sonuc;
}
// Normal dağılım CDF (Abramowitz-Stegun 7.1.26)
function Phi(z) { const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), e = Math.exp(-z * z / 2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * e; return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }
// Pencere kenarı tam sayı ms: [orta-eksi-0.5, orta+arti+0.5]
const p = (k, s) => s <= 0 ? 1 : Phi((k.arti + 0.5) / s) - Phi(-(k.eksi + 0.5) / s);

const out = { tohum: TOHUM, kule: KULE, genislik: {} };
for (const W of [402, 440]) {
  const kosular = []; for (let s = 1; s <= TOHUM; s++) kosular.push(kos(s * 7919, W));
  const kuleBas = [];
  for (let i = 0; i < KULE; i++) { const g = kosular.map((k) => k[i]).filter(Boolean); kuleBas.push(g); }
  const ozet = kuleBas.map((g, i) => { const gen = g.map((k) => k.gen).sort((a, b) => a - b), tol = g.map((k) => Math.min(k.eksi ?? 0, k.arti ?? 0)).sort((a, b) => a - b);
    return { kule: i + 1, n: g.length, gen_medyan: gen[gen.length >> 1], gen_min: gen[0], tol_medyan: tol[tol.length >> 1], tol_min: tol[0] }; });
  const beklenen = {};
  for (const s of [10, 20, 30, 40, 60, 80]) {
    let top = 0; for (const k of kosular) { let hayat = 1; for (const j of k) { if (!j.gen) break; hayat *= p(j, s); top += hayat; } }
    beklenen[s] = +(top / kosular.length).toFixed(2);
  }
  out.genislik[W] = { ozet, beklenen_skor: beklenen };
  console.log(`\nEKRAN ${W} pt — beklenen skor (sapma std ms → kule):`, JSON.stringify(beklenen));
  console.log("kule  pencere_ms(medyan/en_dar)  ortadan_tolerans_ms(medyan/en_dar)");
  for (const o of ozet) if (o.kule <= 5 || o.kule % 5 === 0) console.log(String(o.kule).padStart(4), `   ${o.gen_medyan}/${o.gen_min}`.padEnd(26), `${o.tol_medyan}/${o.tol_min}`);
}
if (!process.argv[4]) fs.writeFileSync(path.join(__dirname, "inis-penceresi.json"), JSON.stringify(out));
