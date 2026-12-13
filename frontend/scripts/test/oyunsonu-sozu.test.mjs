// Oyun sonu sözü öz-denetimi: node scripts/test/oyunsonu-sozu.test.mjs
import assert from "node:assert/strict";
import { IGNE, REKOR, ARKADAS, oyunSonuSozu } from "../../src/game/copy.ts";

// İçerik kuralları (GAME_STUDIO): dini/Arapça ünlem, hakaret sözcüğü, küfür yok; kısa.
const yasak = /maşallah|inşallah|helal|nazar|allah|salak|aptal|gerizekal|lan\b/i;
for (const c of [...IGNE, ...REKOR, ...ARKADAS.map((f) => f("Ayşe"))]) {
  assert.ok(!yasak.test(c), `yasak sözcük: ${c}`);
  assert.ok(c.length <= 48, `uzun: ${c}`);
}
assert.equal(new Set(IGNE).size, IGNE.length, "tekrarlı iğne");

// Bağlam: arkadaş > rekor > iğne.
assert.ok(oyunSonuSozu(5, 3, "Ayşe").includes("Ayşe"));
assert.ok(REKOR.includes(oyunSonuSozu(9, 4)));
assert.ok(IGNE.includes(oyunSonuSozu(2, 4)));
assert.ok(IGNE.includes(oyunSonuSozu(3, 0)), "ilk oyun rekor sayılmaz");

// Tekrar: havuzun yarısı dolmadan aynı cümle gelmez.
const pencere = Math.floor(IGNE.length / 2);
const dizi = Array.from({ length: 500 }, () => oyunSonuSozu(1, 10));
for (let i = 0; i < dizi.length; i++)
  for (let j = Math.max(0, i - pencere); j < i; j++) assert.notEqual(dizi[i], dizi[j], `tekrar ${j}->${i}`);
assert.ok(new Set(dizi).size === IGNE.length, "havuzun hepsi dönmeli");
console.log(`ok: ${IGNE.length} iğne, ${REKOR.length} rekor, ${ARKADAS.length} arkadaş; 500 seçimde ${pencere} içinde tekrar yok`);
