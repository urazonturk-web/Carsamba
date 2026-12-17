// Oyundaki her React Native görseli NoClipImage'den geçmeli (bayat iç maske hatası, bkz. src/game/NoClipImage.tsx).
// Çalıştır: node ai_review_evidence/DANSCI-MAFYA-KAYBOLMA-2026-12-17/test_noclip.cjs
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../..");
const files = [];
(function gez(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
  if (e.isDirectory()) gez(p); else if (/\.tsx?$/.test(e.name)) files.push(p); } })(path.join(root, "app"));
(function gez(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
  if (e.isDirectory()) gez(p); else if (/\.tsx?$/.test(e.name)) files.push(p); } })(path.join(root, "src"));
const hata = [];
for (const f of files) {
  if (f.endsWith("NoClipImage.tsx")) continue;
  const s = fs.readFileSync(f, "utf8");
  for (const m of s.matchAll(/import\s*\{([^}]*)\}\s*from\s*"react-native"/g))
    if (m[1].split(",").map((x) => x.trim().split(/\s+as\s+/)[0]).includes("Image")) hata.push(`${path.relative(root, f)}: react-native Image içe aktarılmış`);
  if (/<Animated\.Image\b/.test(s)) hata.push(`${path.relative(root, f)}: Animated.Image kullanılmış (AnimatedNoClipImage kullan)`);
}
// Kendi kendini sına: kural gerçekten yakalıyor mu?
const ornek = 'import { Image, View } from "react-native";';
const yakaladi = [...ornek.matchAll(/import\s*\{([^}]*)\}\s*from\s*"react-native"/g)].some((m) => m[1].split(",").map((x) => x.trim()).includes("Image"));
if (!yakaladi) { console.log("KALDI: kural örneği yakalamadı"); process.exit(1); }
if (hata.length) { console.log("KALDI\n" + hata.join("\n")); process.exit(1); }
console.log(`GECTI: ${files.length} dosya, doğrudan react-native Image / Animated.Image yok`);
