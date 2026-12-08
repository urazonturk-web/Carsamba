// YUKSEKLIK-OLCUM-2026-12-08: kullanıcı "Yükseklik farkı artsın" dedi. ZORLUK-OLCUM betiğinin kopyası;
// gerçek kod yüklenir, yalnız CONFIG nesnesinin seçili alanları SİMÜLASYON İÇİNDE geçersiz kılınır (config.ts değişmez).
// Kullanım: node sim_yukseklik_secenek.cjs '{"heightVarLate":300}' etiket
// Gerçek export edilen kod çalıştırılır (config, stops, jump, landing, procedural-course); formül kopyalanmaz.
// Ölçülen: kule kimliği aralıklarına göre boşluk, yükseklik farkı, dar kule oranı, genişlik ve
// İNİŞ PENCERESİ = sıradaki kuleye inen şarj aralığının genişliği (ulaşılabilirlik araması, sabit basış tekrarı değil).
// Varsayım: Amca önceki kulenin ortasından zıplar (oyunda iniş noktası değişir). Zar kuralları (dar/geniş kuleler) dahil değil.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "../..");
const ts = require(root + "/node_modules/typescript");
function load(p, imp = {}) {
  const exports = {};
  vm.runInNewContext(
    ts.transpileModule(fs.readFileSync(root + p, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText,
    { exports, require: (id) => { if (!(id in imp)) throw new Error("import yok: " + id); return imp[id]; }, Math }
  );
  return exports;
}
const cfgMod = load("/src/game/config.ts");
const stopsMod = load("/src/game/stops.ts");
const jumpMod = load("/src/game/jump.ts", { "./config": cfgMod });
const landMod = load("/src/game/landing.ts", { "./config": cfgMod });
const procMod = load("/src/game/procedural-course.ts", { "./config": cfgMod, "./jump": jumpMod, "./stops": stopsMod });
const CONFIG = cfgMod.CONFIG;
const OVR = JSON.parse(process.argv[2] || "{}");
Object.assign(CONFIG, OVR);
const ETIKET = process.argv[3] || "mevcut";
const PH = CONFIG.playerHeight;
const BODY = CONFIG.playerWidth * 2.16 * 0.8; // index.tsx: CHARACTER_WIDTH * 0.8
const W = 402; // iPhone 17 nokta genişliği
const N = 76, SEEDS = 300;
const BUCKETS = [[1, 14], [15, 29], [30, 44], [45, 59], [60, 75]];

function course(seed) {
  const rand = procMod.makeRand(seed);
  const l = [{ id: 0, x: 0, topY: 0, width: CONFIG.widthWide.max, cat: 0 }];
  for (let i = 1; i < N; i++) l.push(procMod.generateProceduralPlatform(l[i - 1], i, rand, W));
  return l;
}
function land(pl, startX, startY, charge) {
  const v = jumpMod.jumpVelocity(charge, W);
  let x = startX, y = startY, vx = v.vx, vy = v.vy, t = 0;
  const dt = 1 / 240;
  while (t < 5) {
    const px = x, pb = y + PH / 2;
    const f = jumpMod.advanceFlight(x, y, vx, vy, dt, W);
    x = f.x; y = f.y; vy = f.vy;
    const nb = y + PH / 2;
    if (vy > 0) { const c = landMod.findFootLanding(pl, px, x, pb, nb, BODY); if (c) return c.index; }
    if (nb > 6000) return -1;
    t += dt;
  }
  return -1;
}
function window(l, i) {
  const prev = l[i - 1], tgt = l[i];
  const pl = [prev, tgt];
  const sx = prev.x + prev.width / 2, sy = prev.topY - PH / 2;
  let ok = 0, lo = null, hi = null;
  const STEP = 0.0025;
  for (let c = 0; c <= 1.0000001; c += STEP) {
    if (land(pl, sx, sy, c) === 1) { ok++; if (lo === null) lo = c; hi = c; }
  }
  return { frac: ok * STEP, ms: ok * STEP * CONFIG.maxChargeDuration * 1000, mid: lo === null ? null : (lo + hi) / 2 };
}
const acc = BUCKETS.map(() => ({ n: 0, gap: 0, dy: 0, narrow: 0, width: 0, ms: [], unreach: 0, big: 0, climb: 0 }));
for (let s = 1; s <= SEEDS; s++) {
  const l = course(s * 7919);
  for (let i = 1; i < N; i++) {
    const b = BUCKETS.findIndex(([a, z]) => i >= a && i <= z);
    if (b < 0) continue;
    const A = acc[b], p = l[i - 1], q = l[i];
    A.n++; A.gap += q.x - (p.x + p.width); A.dy += Math.abs(q.topY - p.topY); if (Math.abs(q.topY - p.topY) >= 150) A.big++; if (p.topY - q.topY >= 150) A.climb++; A.width += q.width; if (q.cat === 2) A.narrow++;
    if (s <= 60) { const w = window(l, i); if (w.mid === null) A.unreach++; A.ms.push(w.ms); }
  }
}
const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(q * (s.length - 1))]; };
console.log(`[${ETIKET}] geçersiz kılınan: ${JSON.stringify(OVR)}`);
console.log(`W=${W} pt, tohum=${SEEDS} (pencere: ilk 60 tohum), kule 1..${N - 1}, maxChargeDuration=${CONFIG.maxChargeDuration}s, DURAK_SEFER=${stopsMod.DURAK_SEFER}`);
console.log("aralık | ort.boşluk | ort.|Δy| | |Δy|>=150 % | tırmanış>=150 % | dar% | pencere ms medyan / p10 | ulaşılamaz");
BUCKETS.forEach(([a, z], k) => {
  const A = acc[k];
  console.log(`${String(a).padStart(2)}-${String(z).padEnd(2)} | ${(A.gap / A.n).toFixed(0).padStart(10)} | ${(A.dy / A.n).toFixed(0).padStart(8)} | ${(100 * A.big / A.n).toFixed(0).padStart(9)} | ${(100 * A.climb / A.n).toFixed(0).padStart(14)} | ${(100 * A.narrow / A.n).toFixed(0).padStart(4)} | ${pct(A.ms, 0.5).toFixed(0).padStart(6)} / ${pct(A.ms, 0.1).toFixed(0).padEnd(4)} | ${A.unreach}`);
});
