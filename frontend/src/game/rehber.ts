// PEŞİMDEKİ KEDİ — gri kutu (2026-11-28, kullanıcı: "peşimdeki kedi ile devam edelim"; anket 7 editör, kedi 17 puan).
// Bir tekir kedi amcanın önünde, iki kule ileride bekler. Oraya bir zıplayışta (aradaki kuleyi atlayarak) inmek
// "kediyi izlemek"tir; kolay yol bir sonraki kule. REHBER_N kez izleyince kedi ışıklı bir pencereye götürür.
// Zıplama fiziği, kamera, kule üretimi ve puan kuralı DEĞİŞMEZ: kedi yalnız VAR OLAN kuleleri seçer ve yalnız
// gerçek fizikle (jump.ts + landing.ts) en az REHBER_PENCERE_MIN genişlikte bir basış aralığı onu oraya indiriyorsa
// iki ileri gider; yoksa bir sonraki kulede bekler (haksız zorluk yok). Kaçırmanın cezası yok.
import { CONFIG } from "./config";
import { advanceFlight, jumpVelocity } from "./jump";
import { findFootLanding } from "./landing";

export const REHBER_ON = true as boolean;
/** TUTTUM! kurtarışı (2026-11-29, kullanıcı: "düşen amcaya kedi bir hak tanıyor o özelliği kapatalım, amca düşmüşse oyun biter"). Kedi peşinden gelmeye devam eder, düşeni tutmaz. */
export const KEDI_TUTTUM_ON = false as boolean;
/** Kaç kez izleyince pencere finali. */
export const REHBER_N = 4;
/** Kedinin iki kule ileri gitmesi için hedefe indiren şarj aralığının en az genişliği (0..1; 1 = 0,45 sn tam basış). */
export const REHBER_PENCERE_MIN = 0.05;
/** Şarj taraması adım sayısı. */
const ADIM = 200;

type P = { id: number; x: number; topY: number; width: number };

function bul(list: readonly P[], id: number): P | null {
  for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

/**
 * fromId kulesinde, ayak merkezi startX'te duran amca için: hangi şarj oranları (0..1) gerçek uçuşla targetId'ye indirir?
 * Dönüş: indiren şarjların oranı (ADIM taramasında) — "basış penceresi" genişliği.
 */
export function inisPenceresi(list: readonly P[], fromId: number, startX: number, targetId: number, screenW: number, footW: number) {
  const a = bul(list, fromId);
  const b = bul(list, targetId);
  if (!a || !b) return 0;
  const aday: P[] = [];
  for (let id = fromId; id <= targetId; id++) {
    const q = bul(list, id);
    if (q) aday.push(q);
  }
  const PH = CONFIG.playerHeight;
  const dt = 1 / 120;
  let hit = 0;
  for (let k = 1; k <= ADIM; k++) {
    const v = jumpVelocity(k / ADIM, screenW);
    let x = startX, y = a.topY - PH / 2, vy = v.vy;
    for (let s = 0; s < 120 * 4; s++) {
      const prevX = x, prevBottom = y + PH / 2;
      const f = advanceFlight(x, y, v.vx, vy, dt, screenW);
      x = f.x; y = f.y; vy = f.vy;
      if (vy > 0) {
        const c = findFootLanding(aday, prevX, x, prevBottom, y + PH / 2, footW);
        if (c) { if (aday[c.index].id === targetId) hit++; break; }
      }
      if (y > 3000) break;
    }
  }
  return hit / ADIM;
}

/** Kedinin bekleyeceği kule: iki ileri adil ise oraya, değilse bir sonraki kuleye. */
export function rehberHedef(list: readonly P[], landedId: number, startX: number, screenW: number, footW: number) {
  if (bul(list, landedId + 2) && inisPenceresi(list, landedId, startX, landedId + 2, screenW, footW) >= REHBER_PENCERE_MIN) return landedId + 2;
  return bul(list, landedId + 1) ? landedId + 1 : -1;
}

/** YALNIZ KANIT VİDEOSU: otomatik pilot (telefona giden sürümde false). Hedef kuleye inen şarj aralığının ortasıyla zıplar. */
export const REHBER_OTO = false as boolean;
export function ortaSarj(list: readonly P[], fromId: number, startX: number, targetId: number, screenW: number, footW: number, secim = 0.5) {
  const a = bul(list, fromId);
  if (!a || !bul(list, targetId)) return -1;
  const aday: P[] = [];
  for (let id = fromId; id <= targetId; id++) { const q = bul(list, id); if (q) aday.push(q); }
  const PH = CONFIG.playerHeight, dt = 1 / 120;
  const isabet: number[] = [];
  for (let k = 1; k <= ADIM; k++) {
    const v = jumpVelocity(k / ADIM, screenW);
    let x = startX, y = a.topY - PH / 2, vy = v.vy;
    for (let s = 0; s < 480; s++) {
      const prevX = x, prevBottom = y + PH / 2;
      const f = advanceFlight(x, y, v.vx, vy, dt, screenW);
      x = f.x; y = f.y; vy = f.vy;
      if (vy > 0) { const c = findFootLanding(aday, prevX, x, prevBottom, y + PH / 2, footW); if (c) { if (aday[c.index].id === targetId) isabet.push(k / ADIM); break; } }
      if (y > 3000) break;
    }
  }
  // secim: 0,5 orta (varsayılan), 0 en kısa isabet (arka kenar), 1 en uzun (ön kenar); yalnız test botu değiştirir.
  return isabet.length ? isabet[Math.min(isabet.length - 1, Math.floor(isabet.length * secim))] : -1;
}

// TUTTUM! (2026-11-28, kullanıcı: "peşinden gelebilir, düşmek üzereyken ... kurtarabilmek"; 6 editör, şerit + poz onaylı).
// Kedi amcanın PEŞİNDEN gelir (indiği kulenin arka ucuna sıçrar). Düşüş kesinleşince, hakkı varsa amcayı kendi kulesine
// (amcanın zıpladığı kule) geri çeker: koşu sürer, puan yok. Sonra uyur; KEDI_UYKU_N iniş sonra uyanıp öne geçer,
// onun kulesine inersen hak geri gelir ("pati borcu"). Fizik, kamera, kule üretimi, puan DEĞİŞMEZ.
/** Kedi uyandıktan önce geçmesi gereken iniş sayısı. */
export const KEDI_UYKU_N = 5;

/** YALNIZ KANIT VİDEOSU: fromId'den hiçbir aday kuleye (from..from+2) inmeyen, from+1'e inen ilk şarjdan küçük bir şarj. */
export function iskaSarj(list: readonly P[], fromId: number, startX: number, screenW: number, footW: number, uzun = false) {
  const a = bul(list, fromId);
  if (!a) return -1;
  const aday: P[] = [];
  for (let id = fromId; id <= fromId + (uzun ? 10 : 2); id++) { const q = bul(list, id); if (q) aday.push(q); }
  const PH = CONFIG.playerHeight, dt = 1 / 120;
  const bos: number[] = [];
  let ilkIsabet = false;
  for (let k = 1; k <= ADIM; k++) {
    const v = jumpVelocity(k / ADIM, screenW);
    let x = startX, y = a.topY - PH / 2, vy = v.vy, sonuc = -1;
    for (let s = 0; s < 480; s++) {
      const prevX = x, prevBottom = y + PH / 2;
      const f = advanceFlight(x, y, v.vx, vy, dt, screenW);
      x = f.x; y = f.y; vy = f.vy;
      if (vy > 0) { const c = findFootLanding(aday, prevX, x, prevBottom, y + PH / 2, footW); if (c) { sonuc = aday[c.index].id; break; } }
      if (y > 3000) break;
    }
    if (!uzun && sonuc === fromId + 1) break;
    if (sonuc >= fromId + 2) ilkIsabet = true;
    // Uzun ıska: en az iki kule öteye inen bir şarjdan SONRA gelen boşluk (amca uzağa uçup aradan düşer).
    if (sonuc < 0 && (!uzun || ilkIsabet)) bos.push(k / ADIM);
  }
  return bos.length ? bos[Math.floor(bos.length / 2)] : -1;
}
