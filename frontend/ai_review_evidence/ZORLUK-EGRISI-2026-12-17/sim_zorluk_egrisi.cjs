// Zorluk eğrisi senaryoları (SİMÜLASYON, oyun kodu DEĞİŞMEZ). Gerçek config/jump/landing/stops/procedural-course.
// Kollar: kule genişliği çarpanı (wS), aralık çarpanı (gS), şarj süresi çarpanı (tS) — her biri durak durak.
// Kullanım: node ai_review_evidence/ZORLUK-EGRISI-2026-12-17/sim_zorluk_egrisi.cjs [tohum] [kule]
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "../..");
const ts = require(root + "/node_modules/typescript");
function load(p, imp = {}) { const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(root + p, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, require: (id) => imp[id], Math });
  return exports; }
const cfgMod = load("/src/game/config.ts"), jumpMod = load("/src/game/jump.ts", { "./config": cfgMod }),
  landMod = load("/src/game/landing.ts", { "./config": cfgMod }), stopsMod = load("/src/game/stops.ts"),
  procMod = load("/src/game/procedural-course.ts", { "./config": cfgMod, "./jump": jumpMod, "./stops": stopsMod });
const C = cfgMod.CONFIG, PH = C.playerHeight, FOOT = C.playerWidth * 2.16 * 0.8, MAXMS = C.maxChargeDuration * 1000;
const TOHUM = +process.argv[2] || 30, KULE = +process.argv[3] || 90, W = 440;
const durak = (id) => stopsMod.stopsPassed(id); // 0 = ilk durak (1-14. kule)

function ucus(aday, sx, sy, c) { const v = jumpMod.jumpVelocity(c, W); let x = sx, y = sy, vy = v.vy;
  for (let s = 0; s < 480; s++) { const px = x, pb = y + PH / 2; const f = jumpMod.advanceFlight(x, y, v.vx, vy, 1 / 120, W); x = f.x; y = f.y; vy = f.vy;
    if (vy > 0) { const k = landMod.findFootLanding(aday, px, x, pb, y + PH / 2, FOOT); if (k) return { id: aday[k.index].id, x: k.x }; }
    if (y > 3000) return null; } return null; }
function parkur(seed, sen) { C.kolayBaslangic = sen.kod ?? null; const rand = procMod.makeRand(seed);
  const ham = [{ id: 0, x: 0, topY: 0, width: C.startTowerWidth, cat: 0 }];
  for (let i = 1; i <= KULE; i++) ham.push(procMod.generateProceduralPlatform(ham[i - 1], i, rand, W));
  // Senaryo dönüşümü: genişlik ve aralık durak durak ölçeklenir, x yeniden dizilir (yükseklik aynı).
  const l = [{ ...ham[0] }];
  for (let i = 1; i <= KULE; i++) { const d = durak(i), gap = ham[i].x - (ham[i - 1].x + ham[i - 1].width);
    const w = ham[i].width * (sen.wS[d] ?? 1), g = gap * (sen.gS[d] ?? 1);
    l.push({ ...ham[i], width: w, x: l[i - 1].x + l[i - 1].width + g }); }
  return l; }
function kos(seed, sen) { const l = parkur(seed, sen), out = []; let x = l[0].x + l[0].width / 2;
  for (let i = 0; i < KULE; i++) { const aday = [l[i], l[i + 1]], hit = [];
    for (let ms = 1; ms <= MAXMS; ms++) { const r = ucus(aday, x, l[i].topY - PH / 2, ms / MAXMS); if (r && r.id === i + 1) hit.push(ms); }
    if (!hit.length) { out.push(null); break; }
    const orta = hit[hit.length >> 1]; let lo = orta, hi = orta; while (hit.includes(lo - 1)) lo--; while (hit.includes(hi + 1)) hi++;
    const t = sen.tS[durak(i + 1)] ?? 1; // şarj t kat yavaş: aynı yörünge için basış süresi ve pencere t kat
    out.push({ eksi: (orta - lo + 0.5) * t, arti: (hi - orta + 0.5) * t, basis: orta * t });
    x = ucus(aday, x, l[i].topY - PH / 2, orta / MAXMS).x; }
  return out; }
function Phi(z) { const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), e = Math.exp(-z * z / 2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * e; return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }
// İnsan modelleri: sabit (std ms) ve ölçekli (std = sqrt(s0^2 + (w*basis)^2), uzun basışta hata büyür).
const OYUNCU = { "sabit20": [20, 0], "sabit30": [30, 0], "sabit40": [40, 0], "olcekli-iyi": [12, 0.07], "olcekli-orta": [18, 0.10], "olcekli-acemi": [25, 0.14] };
const p = (k, [s0, w]) => { const s = Math.hypot(s0, w * k.basis); return Phi(k.arti / s) - Phi(-k.eksi / s); };
function degerlendir(kosular) { const r = {};
  for (const [ad, m] of Object.entries(OYUNCU)) { let top = 0, ilkDurak = 0;
    for (const k of kosular) { let h = 1; for (let j = 0; j < k.length; j++) { if (!k[j]) { h = 0; break; } h *= p(k[j], m); top += h; if (j === 13) ilkDurak += h; } }
    r[ad] = { skor: +(top / kosular.length).toFixed(1), ilk_durak_yuzde: Math.round(100 * ilkDurak / kosular.length) }; }
  return r; }
const SEN = {
  "bugun":                 { wS: {}, gS: {}, tS: {} },
  "A genislik 1.5/1.3/1.15": { wS: { 0: 1.5, 1: 1.3, 2: 1.15 }, gS: {}, tS: {} },
  "A2 genislik 2/1.5/1.2":   { wS: { 0: 2, 1: 1.5, 2: 1.2 }, gS: {}, tS: {} },
  "B aralik 0.7/0.8/0.9":    { wS: {}, gS: { 0: 0.7, 1: 0.8, 2: 0.9 }, tS: {} },
  "C sarj 1.6/1.35/1.15":    { wS: {}, gS: {}, tS: { 0: 1.6, 1: 1.35, 2: 1.15 } },
  "A+B":                     { wS: { 0: 1.5, 1: 1.3, 2: 1.15 }, gS: { 0: 0.7, 1: 0.8, 2: 0.9 }, tS: {} },
  "A+B gercek-uretici (CONFIG.kolayBaslangic)": { wS: {}, gS: {}, tS: {}, kod: { genislik: [1.5, 1.3, 1.15], bosluk: [0.7, 0.8, 0.9] } },
  "A2+B":                    { wS: { 0: 2, 1: 1.5, 2: 1.2 }, gS: { 0: 0.7, 1: 0.8, 2: 0.9 }, tS: {} },
  "A+B2 aralik 0.55/0.7/0.85": { wS: { 0: 1.5, 1: 1.3, 2: 1.15 }, gS: { 0: 0.55, 1: 0.7, 2: 0.85 }, tS: {} },
};
// 3. argüman: yalnız adı bu metni içeren senaryolar
if (process.argv[4]) for (const k of Object.keys(SEN)) if (!k.includes(process.argv[4])) delete SEN[k];
const sonuc = {};
for (const [ad, sen] of Object.entries(SEN)) { const kosular = []; for (let s = 1; s <= TOHUM; s++) kosular.push(kos(s * 7919, sen));
  const pen = (d) => { const a = []; for (const k of kosular) k.forEach((j, i) => { if (j && durak(i + 1) === d) a.push(j.eksi + j.arti); }); a.sort((x, y) => x - y); return Math.round(a[a.length >> 1]); };
  sonuc[ad] = { pencere_ms_durak: [0, 1, 2, 3, 4].map(pen), ...degerlendir(kosular) };
  console.log(ad.padEnd(26), "pencere(durak1-5):", sonuc[ad].pencere_ms_durak.join("/"), "|", Object.entries(sonuc[ad]).filter(([k]) => k !== "pencere_ms_durak").map(([k, v]) => `${k}:${v.skor}(${v.ilk_durak_yuzde}%)`).join(" ")); }
if (!process.argv[4]) fs.writeFileSync(path.join(__dirname, "zorluk-senaryolari.json"), JSON.stringify(sonuc, null, 1));
