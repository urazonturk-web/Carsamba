// testBot.ts yardımcılarının öz-sınaması: node ai_review_evidence/TEST-BOT-2026-12-17/test_testBot.cjs
const ts = require("typescript"), fs = require("fs"), assert = require("assert");
const src = fs.readFileSync(__dirname + "/../../src/game/testBot.ts", "utf8");
const m = { exports: {} };
new Function("module", "exports", "process", ts.transpileModule(src, { compilerOptions: { module: 1 } }).outputText)(m, m.exports, { env: {} });
const t = m.exports;
assert.deepStrictEqual(t.sapmaListesi("0, 20,40,80"), [0, 20, 40, 80]);
assert.deepStrictEqual(t.sapmaListesi(undefined), [0]);
assert.deepStrictEqual(t.sapmaListesi("x,-5"), [0]);
assert.strictEqual(t.normalSapma(0), 0);
let s = 0, s2 = 0; const N = 50000;
for (let i = 0; i < N; i++) { const x = t.normalSapma(40); s += x; s2 += x * x; }
assert(Math.abs(s / N) < 1.5, "ortalama ~0");
assert(Math.abs(Math.sqrt(s2 / N) - 40) < 1.5, "std ~40");
const oz = t.botOzet([{ skor: 3, zipla: 4 }, { skor: 9, zipla: 10, sinir: true }, { skor: 5, zipla: 6 }], 40);
assert(oz.includes("skor_ort=5.7") && oz.includes("medyan=5") && oz.includes("sinira_ulasan=1"), oz);
console.log("tamam:", oz);
