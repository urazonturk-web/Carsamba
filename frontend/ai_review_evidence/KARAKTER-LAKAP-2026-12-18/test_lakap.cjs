// lakap() gerçek koddan: her karakter + küme için çıkan sıfat o karakterin havuzunda mı, Amca eski havuzda mı.
const ts = require("typescript"), vm = require("vm"), fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, "../..");
const load = (f, req) => { const out = ts.transpileModule(fs.readFileSync(path.join(root, f), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText; const m = { exports: {} }; vm.runInNewContext(out, { module: m, exports: m.exports, require: (r) => req[r] ?? {}, console }); return m.exports; };
const stops = load("src/game/stops.ts", {});
const A = load("src/game/amcaSesi.ts", { "./stops": stops });
const src = fs.readFileSync(path.join(root, "src/game/amcaSesi.ts"), "utf8");
const lak = src.slice(src.indexOf("const LAKAP:"), src.indexOf("export function lakap"));
assert(!/vapur/i.test(lak), "lakapta vapur kaldı");
const st = (o) => Object.assign(A.newRunStats(), o);
const durum = { kapida: [st({}), 0, false], rekor: [st({ landings: 12 }), 12, true], keyifli: [st({ landings: 3 }), 3, false] };
const bek = { mafya: { kapida: ["kapıda enselenen", "ilk işte yanan"], rekor: ["bölgeyi kapatan", "işi bağlayan"], keyifli: ["ceketi kırışmayan", "hesabı temiz"] },
  cadi: { kapida: ["süpürgesi çalışmayan", "büyüsü tutmayan"], rekor: ["süpürgesi turbo", "kazanı kaynayan"], keyifli: ["kıkırdayan", "çalısı taranmış"] },
  korsan: { kapida: ["limandan çıkamayan", "demir alamayan"], rekor: ["çatıları yağmalayan", "hazineyi bulan"], keyifli: ["rotası sağlam", "papağanı susmayan"] },
  disko: { kapida: ["pistte donan", "ilk adımda kayan"], rekor: ["pisti kapatan", "afrosu yerinde"], keyifli: ["ritmi kaçırmayan", "gömleği parlayan"] },
  amca: { kapida: ["paspasta kalan", "terliği ısınmayan"], rekor: ["efsane bıyık", "mahallenin manşeti"], keyifli: ["ıslık çalan", "eşofmanı ütülü"] } };
let n = 0;
for (const [kr, kumeler] of Object.entries(bek)) for (const [k, havuz] of Object.entries(kumeler)) for (let i = 0; i < 20; i++) {
  const [s, sc, rec] = durum[k]; const l = A.lakap(s, sc, 0, rec, kr);
  assert(havuz.some((h) => l.endsWith(" " + h)), `${kr}/${k}: ${l}`); n++;
}
// nişancı gibi ortak kümeler karakterden bağımsız kalır
assert(/cetvel ayaklı|terzi ölçülü/.test(A.lakap(st({ landings: 10, perfect: 6 }), 10, 0, false, "korsan")));
console.log("PASS", n, "çağrı; örnek:", A.lakap(st({}), 0, 0, false, "korsan"), "|", A.lakap(st({ landings: 12 }), 12, 0, true, "cadi"));
