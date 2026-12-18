// Gerçek kod: lakap() yeni havuzlardan, yer öneki yok; hava satırı; ipucu; paylaşım mesajı; yasaklı kelime taraması.
const ts = require("typescript"), vm = require("vm"), fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, "../..");
const load = (f, req) => { const out = ts.transpileModule(fs.readFileSync(path.join(root, f), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.React } }).outputText; const m = { exports: {} }; vm.runInNewContext(out, { module: m, exports: m.exports, require: (r) => req[r] ?? {}, console }); return m.exports; };
const stops = load("src/game/stops.ts", {});
const A = load("src/game/amcaSesi.ts", { "./stops": stops });
const st = (o) => Object.assign(A.newRunStats(), o);
const bek = {
  amca: { kapida: ["Paspas", "Kapıda kalan"], rekor: ["Rekortmen", "Usta"], keyifli: ["Keyifçi", "Ağır abi"] },
  mafya: { kapida: ["Enselenen"], rekor: ["Baba"], keyifli: ["Sakin baba"] },
  cadi: { kapida: ["Acemi cadı"], rekor: ["Baş cadı"], keyifli: ["Keyifli cadı"] },
  korsan: { kapida: ["Karaya oturan"], rekor: ["Kaptan"], keyifli: ["Tayfa"] },
  disko: { kapida: ["Ritimsiz"], rekor: ["Dans kralı"], keyifli: ["Dansçı"] } };
const durum = { kapida: [st({}), 0, 0, false], rekor: [st({ landings: 12 }), 12, 0, true], keyifli: [st({ landings: 3 }), 3, 0, false] };
let n = 0;
for (const [kr, k2] of Object.entries(bek)) for (const [k, havuz] of Object.entries(k2)) for (let i = 0; i < 10; i++) {
  const [s, sc, stp, rec] = durum[k]; const l = A.lakap(s, sc, stp, rec, kr); assert(havuz.includes(l), `${kr}/${k}: ${l}`); n++; }
assert.strictEqual(A.lakap(st({ landings: 40 }), 40, 5, false, "amca").match(/^(Gezgin|Durakçı)$/) !== null, true);
assert(/^(Nişancı|Cetvel)$/.test(A.lakap(st({ landings: 10, perfect: 6 }), 10, 0, false, "korsan")));
const I = load("src/game/istanbul.ts", {});
const hava = [I.weatherLine({ kind: "acik" }, false, false), I.weatherLine({ kind: "acik" }, true, true), I.weatherLine({ kind: "sis" }, false, false)];
assert.deepStrictEqual(hava, ["Hava açık.", "Bu gece dolunay.", "Sis var."]);
const S = load("src/game/ShareCard.tsx", { "react-native": { Platform: { OS: "ios" }, StyleSheet: { create: (x) => x } }, react: {} });
const msg = S.shareMessage(12, "Harem'e kadar geldim", "Gezgin");
assert(msg.startsWith("Byzantion'da 12 yaptım, Harem'e kadar geldim. Lakabım: Gezgin. Geç bakalım: "), msg);
// açık metin dosyalarında yasaklı/yapay kalıp kalmasın
for (const f of ["src/game/postcards.ts", "src/game/istanbul.ts", "src/game/ipucu.ts", "src/game/fener.ts"]) {
  const t = fs.readFileSync(path.join(root, f), "utf8").split("\n").filter((l) => !l.trim().startsWith("//")).join("\n"); for (const y of ["martı", "vapurlar", "yakamoz", "ömrüme", "eşofman dayanmıyor", "aydınlansın"]) assert(!t.includes(y), `${f}: ${y}`); }
console.log("PASS", n, "lakap çağrısı;", hava.join(" | "), "|", msg);
