// HAVA-KARE (2026-11-30, kullanıcı 17:00 videosu: "amca hareket etsin kazık gibi zıplamasın", Kıvılcım 2 çağrı onaylı):
// 6 uçuş sayfa karesinin (REACTION_POSES k 12–17) kışlık (bere + atkı) ve gece (gece külahı + terlik) hâlleri.
// scripts/ucus-sayfa-kiyafet-kes.py özgün kareye hizaladı (ai_review_evidence/UCUS-SAYFA-{KIS,PIJAMA}-2026-11-30/).
// Tuval özgünden büyük olabilir: üstten `ust`, soldan `sol` px taşar -> aynı kutuda left = −sol, top = −ust, w×h çizilir.
// Baskınlık (düşüş karelerindeki gibi): pijama > yağmur > kış; kar birikimi ve soğuk burnu uçuşta çizilmez.
import { RAIN_SAYFA_ON } from "./yagmur";

export type SayfaKare = { source: number; ust: number; sol?: number; w?: number; h: number };

export const KIS_SAYFA_ON = true as boolean; // 2026-11-30 kullanıcı: "Evet, bağla"
export const KIS_SAYFA: Record<number, SayfaKare> = {
  12: { source: require("@/assets/characters/kis/amca-sayfa-1-itis-kis.png"), ust: 53, sol: 2, w: 854, h: 1244 },
  13: { source: require("@/assets/characters/kis/amca-sayfa-2-yukselis-kis.png"), ust: 4, sol: 4, w: 823, h: 1228 },
  14: { source: require("@/assets/characters/kis/amca-sayfa-3-suzulme-kis.png"), ust: 3, sol: 0, w: 1030, h: 1166 },
  15: { source: require("@/assets/characters/kis/amca-sayfa-4-dusus-kis.png"), ust: 49, sol: 8, w: 1020, h: 1282 },
  16: { source: require("@/assets/characters/kis/amca-sayfa-5-uzanma-kis.png"), ust: 38, sol: 0, w: 892, h: 1307 },
  17: { source: require("@/assets/characters/kis/amca-sayfa-6-comelme-kis.png"), ust: 78, sol: 78, w: 887, h: 1252 },
};

export const PIJAMA_SAYFA_ON = true as boolean; // 2026-11-30 kullanıcı: "Evet, bağla"
export const PIJAMA_SAYFA: Record<number, SayfaKare> = {
  12: { source: require("@/assets/characters/pijama/amca-sayfa-1-itis-pijama.png"), ust: 20, sol: 0, w: 852, h: 1211 },
  13: { source: require("@/assets/characters/pijama/amca-sayfa-2-yukselis-pijama.png"), ust: 0, sol: 0, w: 819, h: 1224 },
  14: { source: require("@/assets/characters/pijama/amca-sayfa-3-suzulme-pijama.png"), ust: 0, sol: 0, w: 1030, h: 1163 },
  15: { source: require("@/assets/characters/pijama/amca-sayfa-4-dusus-pijama.png"), ust: 3, sol: 0, w: 1004, h: 1236 },
  16: { source: require("@/assets/characters/pijama/amca-sayfa-5-uzanma-pijama.png"), ust: 0, sol: 0, w: 892, h: 1269 },
  17: { source: require("@/assets/characters/pijama/amca-sayfa-6-comelme-pijama.png"), ust: 28, sol: 0, w: 809, h: 1202 },
};

/** Uçuş sayfa karesi (k 12–17) bu kıyafet bileşimiyle çizilebilir mi?
 *  diger = sayfası olmayan kıyafet/efekt (yalnız şemsiye; çamur ve özel gün şapkası bindirilir); pj/rn/wn = pijama/yağmur/kış değerleri;
 *  pjVar/rnVar/wnVar = o kıyafetin sayfa kareleri bu katmanda var mı. Baskın kıyafetin sayfası yeter. */
export function sayfaGiyimUygun(k: number, outfit: number, diger: number, pj: number, rn: number, wn: number, pjVar: boolean, rnVar: boolean, wnVar: boolean) {
  "worklet";
  if (outfit <= 0.01) return true;
  if (k < 12 || k > 17 || diger > 0.01) return false;
  if (pj > 0.01) return pjVar;
  if (rn > 0.01) return rnVar && RAIN_SAYFA_ON;
  if (wn > 0.01) return wnVar;
  return true; // yalnız kar birikimi: eşofmanlı kare (kar topakları uçuşta çizilmez)
}

// HAVA-KARE çamur + özel gün şapkası (2026-11-30, kullanıcı: "çamur ve özel gün şapkasını da düzelt"):
// yeni görsel yok; mevcut şapka görselleri ve çamur lekeleri uçuş sayfa karelerine bindirilir.
// Şapka kutuları: scripts/ucus-bas-konum.py duruştaki başı (charge-000) her kareye şablon eşlemeyle yerleştirdi
// (ölçek ~0,89, açı derece, kutu merkezine göre; sayfa karesi tuval pikseli). Anahtar = EventHat.dusus.
// Çamur: scripts/ucus-camur-konum.py duruştaki 7 lekeyi kare eşofmanına taşıdı (x,y = leke merkezi, d = genişlik, piksel).
export type SayfaKutu = { x: number; y: number; w: number; h: number; rot: number };
export const SAPKA_SAYFA: Record<number, Record<string, SayfaKutu>> = {
  12: { "yilbasi": { x: 297, y: -94, w: 515, h: 277, rot: -3 }, "cadilar": { x: 295, y: -154, w: 515, h: 332, rot: -3 }, "paskalya": { x: 397, y: -136, w: 331, h: 298, rot: -3 }, "bahar": { x: 310, y: 21, w: 497, h: 186, rot: -3 }, "23nisan": { x: 308, y: -58, w: 515, h: 259, rot: -3 }, "sevgili-gozluk": { x: 565, y: 188, w: 276, h: 97, rot: -3 } }, // ölçek 0.92, açı 3
  13: { "yilbasi": { x: 262, y: -88, w: 498, h: 268, rot: -3 }, "cadilar": { x: 260, y: -146, w: 498, h: 321, rot: -3 }, "paskalya": { x: 358, y: -129, w: 320, h: 288, rot: -3 }, "bahar": { x: 274, y: 23, w: 481, h: 180, rot: -3 }, "23nisan": { x: 272, y: -53, w: 498, h: 250, rot: -3 }, "sevgili-gozluk": { x: 521, y: 185, w: 267, h: 93, rot: -3 } }, // ölçek 0.89, açı 3
  14: { "yilbasi": { x: 351, y: -92, w: 498, h: 268, rot: -3 }, "cadilar": { x: 349, y: -150, w: 498, h: 321, rot: -3 }, "paskalya": { x: 447, y: -133, w: 320, h: 288, rot: -3 }, "bahar": { x: 363, y: 19, w: 481, h: 180, rot: -3 }, "23nisan": { x: 361, y: -57, w: 498, h: 250, rot: -3 }, "sevgili-gozluk": { x: 610, y: 181, w: 267, h: 93, rot: -3 } }, // ölçek 0.89, açı 3
  15: { "yilbasi": { x: 303, y: -98, w: 498, h: 268, rot: -3 }, "cadilar": { x: 301, y: -156, w: 498, h: 321, rot: -3 }, "paskalya": { x: 399, y: -139, w: 320, h: 288, rot: -3 }, "bahar": { x: 315, y: 13, w: 481, h: 180, rot: -3 }, "23nisan": { x: 313, y: -63, w: 498, h: 250, rot: -3 }, "sevgili-gozluk": { x: 562, y: 175, w: 267, h: 93, rot: -3 } }, // ölçek 0.89, açı 3
  16: { "yilbasi": { x: 242, y: -88, w: 498, h: 268, rot: -3 }, "cadilar": { x: 240, y: -146, w: 498, h: 321, rot: -3 }, "paskalya": { x: 338, y: -129, w: 320, h: 288, rot: -3 }, "bahar": { x: 254, y: 23, w: 481, h: 180, rot: -3 }, "23nisan": { x: 252, y: -53, w: 498, h: 250, rot: -3 }, "sevgili-gozluk": { x: 501, y: 185, w: 267, h: 93, rot: -3 } }, // ölçek 0.89, açı 3
  17: { "yilbasi": { x: 180, y: -87, w: 498, h: 268, rot: 0 }, "cadilar": { x: 180, y: -145, w: 498, h: 321, rot: 0 }, "paskalya": { x: 278, y: -127, w: 320, h: 288, rot: 0 }, "bahar": { x: 189, y: 24, w: 481, h: 180, rot: 0 }, "23nisan": { x: 189, y: -51, w: 498, h: 250, rot: 0 }, "sevgili-gozluk": { x: 429, y: 194, w: 267, h: 93, rot: 0 } }, // ölçek 0.89, açı 0
};
export const CAMUR_SAYFA: Record<number, { x: number; y: number; d: number }[]> = {
  12: [{ x: 404, y: 652, d: 110 }, { x: 298, y: 810, d: 81 }, { x: 473, y: 921, d: 88 }, { x: 342, y: 1014, d: 66 }, { x: 503, y: 337, d: 59 }, { x: 274, y: 554, d: 73 }, { x: 449, y: 312, d: 51 }],
  13: [{ x: 389, y: 652, d: 110 }, { x: 289, y: 809, d: 81 }, { x: 319, y: 882, d: 88 }, { x: 279, y: 960, d: 66 }, { x: 510, y: 315, d: 59 }, { x: 276, y: 553, d: 73 }, { x: 476, y: 169, d: 51 }],
  14: [{ x: 479, y: 641, d: 110 }, { x: 347, y: 790, d: 81 }, { x: 593, y: 897, d: 88 }, { x: 366, y: 928, d: 66 }, { x: 653, y: 401, d: 59 }, { x: 281, y: 525, d: 73 }, { x: 510, y: 302, d: 51 }],
  15: [{ x: 444, y: 649, d: 110 }, { x: 345, y: 801, d: 81 }, { x: 529, y: 916, d: 88 }, { x: 424, y: 1020, d: 66 }, { x: 591, y: 364, d: 59 }, { x: 246, y: 527, d: 73 }, { x: 536, y: 258, d: 51 }],
  16: [{ x: 397, y: 696, d: 110 }, { x: 297, y: 852, d: 81 }, { x: 476, y: 977, d: 88 }, { x: 347, y: 1081, d: 66 }, { x: 532, y: 367, d: 59 }, { x: 232, y: 585, d: 73 }, { x: 477, y: 271, d: 51 }],
  17: [{ x: 362, y: 649, d: 110 }, { x: 258, y: 804, d: 81 }, { x: 420, y: 912, d: 88 }, { x: 303, y: 1009, d: 66 }, { x: 516, y: 316, d: 59 }, { x: 204, y: 526, d: 73 }, { x: 399, y: 195, d: 51 }],
};
