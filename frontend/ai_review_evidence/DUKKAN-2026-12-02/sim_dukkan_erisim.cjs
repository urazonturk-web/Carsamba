// DÜKKÂN terası ulaşılabilirlik araması (sabit basış tekrarı DEĞİL). Gerçek config/jump/landing/procedural-course/dukkan
// kodu ts.transpileModule ile yüklenir. Her kule için: 3 duruş noktasından (0,15 / 0,5 / 0,85) 200 şarj adımı denenir,
// bir sonraki kuleye inen şarj sayısı sayılır. Dükkân kulesinden kalkış ve dükkân kulesine iniş ayrı raporlanır.
const fs = require("fs"), vm = require("vm");
const root = "/Users/bekirurazonturk/Documents/GitHub/Carsamba/frontend";
const ts = require(root + "/node_modules/typescript");
function load(p, imp = {}, patch = (s) => s) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(patch(fs.readFileSync(root + p, "utf8")), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText,
    { exports, require: (id) => imp[id], Math });
  return exports;
}
const cfg = load("/src/game/config.ts");
const jump = load("/src/game/jump.ts", { "./config": cfg });
const stops = load("/src/game/stops.ts", { "./config": cfg });
const proc = load("/src/game/procedural-course.ts", { "./config": cfg, "./jump": jump, "./stops": stops });
const land = load("/src/game/landing.ts", { "./config": cfg });
const dk = load("/src/game/dukkan.ts", {}, (s) => s.replace("DUKKAN_TEST = true", "DUKKAN_TEST = false"));
const CONFIG = cfg.CONFIG, PH = CONFIG.playerHeight, W = 402, FOOT = CONFIG.playerWidth * 2.16 * 0.8, ADIM = 200;
function course(seed, n, dukkan) {
  const rand = proc.makeRand(seed);
  const list = [{ id: 0, x: 0, topY: 0, width: CONFIG.startTowerWidth, cat: 0 }];
  for (let i = 1; i < n; i++) {
    const p = { ...proc.generateProceduralPlatform(list[i - 1], i, rand, W) };
    if (dukkan) { const t = dk.dukkanTuru(seed, i); if (t >= 0) { p.dukkan = t; p.width = dk.dukkanGenislik(seed, i, p.width); } }
    list.push(p);
  }
  return list;
}
function pencere(list, i, oran) {
  const a = list[i], startX = a.x + a.width * oran; let n = 0;
  const aday = [list[i], list[i + 1], list[i + 2]].filter(Boolean);
  for (let k = 1; k <= ADIM; k++) {
    const v = jump.jumpVelocity(k / ADIM, W); let x = startX, y = a.topY - PH / 2, vy = v.vy;
    for (let s = 0; s < 960; s++) {
      const px = x, pb = y + PH / 2; const f = jump.advanceFlight(x, y, v.vx, vy, 1 / 240, W); x = f.x; y = f.y; vy = f.vy;
      if (vy > 0) { const c = land.findFootLanding(aday, px, x, pb, y + PH / 2, FOOT); if (c) { if (aday[c.index].id === i + 1) n++; break; } }
      if (y > 3000) break;
    }
  }
  return n;
}
const seeds = [1, 7, 12345, 987654321, 20261202, 424242, 99, 31337];
const r = { kalkis: [], inis: [], normal: [] }; let dukkanSay = 0;
for (const seed of seeds) {
  const list = course(seed, 125, true);
  for (let i = 0; i < 122; i++) for (const o of [0.15, 0.5, 0.85]) {
    const n = pencere(list, i, o);
    if (list[i].dukkan !== undefined) r.kalkis.push(n); else if (list[i + 1].dukkan !== undefined) r.inis.push(n); else r.normal.push(n);
  }
  dukkanSay += list.filter((p) => p.dukkan !== undefined).length;
}
const oz = (a) => ({ adet: a.length, enAz: Math.min(...a), ort: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1), sifir: a.filter((x) => x === 0).length });
console.log("ilk 40 kulede dükkânlar (tohum 1, 12345):", [1, 12345].map((sd) => course(sd, 41, true).filter((p) => p.dukkan !== undefined).map((p) => p.id).join(",")).join(" | "));
console.log("tohum:", seeds.length, "kule/tohum: 125, dükkân kulesi:", dukkanSay, "şarj adımı:", ADIM);
console.log("dükkândan kalkış (sonraki kuleye inen şarj adımı):", JSON.stringify(oz(r.kalkis)));
console.log("dükkâna iniş:", JSON.stringify(oz(r.inis)));
console.log("normal kule → normal kule:", JSON.stringify(oz(r.normal)));
