// OTOMATİK: scripts/karakter-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// KORSAN-POZ-2026-12-12 (kullanıcı: "Koda geç"): Korsan kareleri, Amca/Mafya ile aynı pivot kuralları.
// Ölçek: şarj 2.3823, uçuş 2.1598, düşüş 2.1598 (sayfa pikseli -> oyun tuval pikseli).
import type { MafyaPoz } from "./mafya-pozlar";

/** CHARGE_POSES karşılığı (9 kare). */
export const KORSAN_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/korsan/korsan-sarj-0.png"), w: 515, h: 1115, pivotX: 346, pivotY: 1109 },
  { source: require("@/assets/characters/korsan/korsan-sarj-1.png"), w: 505, h: 1058, pivotX: 326, pivotY: 1052 },
  { source: require("@/assets/characters/korsan/korsan-sarj-2.png"), w: 519, h: 1015, pivotX: 328, pivotY: 1009 },
  { source: require("@/assets/characters/korsan/korsan-sarj-3.png"), w: 577, h: 972, pivotX: 346, pivotY: 966 },
  { source: require("@/assets/characters/korsan/korsan-sarj-4.png"), w: 624, h: 941, pivotX: 382, pivotY: 935 },
  { source: require("@/assets/characters/korsan/korsan-sarj-5.png"), w: 665, h: 946, pivotX: 423, pivotY: 940 },
  { source: require("@/assets/characters/korsan/korsan-sarj-6.png"), w: 653, h: 893, pivotX: 411, pivotY: 887 },
  { source: require("@/assets/characters/korsan/korsan-sarj-7.png"), w: 670, h: 824, pivotX: 416, pivotY: 818 },
  { source: require("@/assets/characters/korsan/korsan-sarj-8.png"), w: 698, h: 748, pivotX: 460, pivotY: 742 },
];

/** REACTION_POSES k 1–17 karşılığı (MAFYA_TEPKI ile aynı eşleme). */
export const KORSAN_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/korsan/korsan-sarj-0.png"), w: 515, h: 1115, pivotX: 346, pivotY: 1109 },
  { source: require("@/assets/characters/korsan/korsan-ucus-5.png"), w: 802, h: 1025, pivotX: 471, pivotY: 1019 },
  { source: require("@/assets/characters/korsan/korsan-sarj-0.png"), w: 515, h: 1115, pivotX: 346, pivotY: 1109 },
  { source: require("@/assets/characters/korsan/korsan-ucus-3.png"), w: 839, h: 956, pivotX: 414, pivotY: 998 },
  { source: require("@/assets/characters/korsan/korsan-ucus-2.png"), w: 677, h: 1018, pivotX: 336, pivotY: 1004 },
  { source: require("@/assets/characters/korsan/korsan-ucus-4.png"), w: 841, h: 1025, pivotX: 457, pivotY: 1006 },
  { source: require("@/assets/characters/korsan/korsan-ucus-1.png"), w: 684, h: 1016, pivotX: 312, pivotY: 1010 },
  { source: require("@/assets/characters/korsan/korsan-ucus-3.png"), w: 839, h: 956, pivotX: 414, pivotY: 998 },
  { source: require("@/assets/characters/korsan/korsan-ucus-4.png"), w: 841, h: 1025, pivotX: 457, pivotY: 1006 },
  { source: require("@/assets/characters/korsan/korsan-ucus-5.png"), w: 802, h: 1025, pivotX: 471, pivotY: 1019 },
  { source: require("@/assets/characters/korsan/korsan-ucus-6.png"), w: 768, h: 975, pivotX: 374, pivotY: 969 },
  { source: require("@/assets/characters/korsan/korsan-ucus-1.png"), w: 684, h: 1016, pivotX: 312, pivotY: 1010 },
  { source: require("@/assets/characters/korsan/korsan-ucus-2.png"), w: 677, h: 1018, pivotX: 336, pivotY: 1004 },
  { source: require("@/assets/characters/korsan/korsan-ucus-3.png"), w: 839, h: 956, pivotX: 414, pivotY: 998 },
  { source: require("@/assets/characters/korsan/korsan-ucus-4.png"), w: 841, h: 1025, pivotX: 457, pivotY: 1006 },
  { source: require("@/assets/characters/korsan/korsan-ucus-5.png"), w: 802, h: 1025, pivotX: 471, pivotY: 1019 },
  { source: require("@/assets/characters/korsan/korsan-ucus-6.png"), w: 768, h: 975, pivotX: 374, pivotY: 969 },
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const KORSAN_DUSUS: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/korsan/korsan-dusus-1.png"), w: 932, h: 954, pivotX: 487, pivotY: 1108 },
  { source: require("@/assets/characters/korsan/korsan-dusus-2.png"), w: 1038, h: 936, pivotX: 599, pivotY: 1108 },
];

/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const KORSAN_ETIKET = require("@/assets/characters/korsan/korsan-etiket.png");
/** Düşüş sahnesi parçaları. */
export const KORSAN_HARITA = require("@/assets/characters/korsan/korsan-harita.png");
export const KORSAN_HARITA_ORAN = 333 / 397;
export const KORSAN_PAPAGAN_1 = require("@/assets/characters/korsan/korsan-papagan-1.png");
export const KORSAN_PAPAGAN_1_ORAN = 372 / 347;
export const KORSAN_PAPAGAN_2 = require("@/assets/characters/korsan/korsan-papagan-2.png");
export const KORSAN_PAPAGAN_2_ORAN = 271 / 374;
export const KORSAN_SAPKA = require("@/assets/characters/korsan/korsan-sapka.png");
export const KORSAN_SAPKA_ORAN = 255 / 411;
