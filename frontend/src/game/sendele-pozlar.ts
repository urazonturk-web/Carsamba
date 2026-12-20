// OTOMATİK: scripts/sendele-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// SENDELEME-HEPSI (2026-12-20, kullanıcı "Evet, bağla"): kıl payı kenarda sendeleme, REACTION_POSES k 18–23 karşılığı.
import type { MafyaPoz } from "./mafya-pozlar";

/** mafya: ölçek 2.2917 (sayfa px → tuval px), pivot farkı 114. */
export const MAFYA_SENDELE: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-sendele-1.png"), w: 610, h: 1111, pivotX: 443, pivotY: 1102 },
  { source: require("@/assets/characters/mafya/mafya-sendele-2.png"), w: 745, h: 1105, pivotX: 364, pivotY: 1093 },
  { source: require("@/assets/characters/mafya/mafya-sendele-3.png"), w: 944, h: 1107, pivotX: 627, pivotY: 1098 },
  { source: require("@/assets/characters/mafya/mafya-sendele-4.png"), w: 850, h: 1102, pivotX: 713, pivotY: 1091 },
  { source: require("@/assets/characters/mafya/mafya-sendele-5.png"), w: 859, h: 1111, pivotX: 529, pivotY: 1100 },
  { source: require("@/assets/characters/mafya/mafya-sendele-6.png"), w: 616, h: 1125, pivotX: 456, pivotY: 1114 },
];

/** cadi: ölçek 2.3009 (sayfa px → tuval px), pivot farkı 160. */
export const CADI_SENDELE: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/cadi/cadi-sendele-1.png"), w: 601, h: 1114, pivotX: 453, pivotY: 1104 },
  { source: require("@/assets/characters/cadi/cadi-sendele-2.png"), w: 732, h: 1104, pivotX: 459, pivotY: 1093 },
  { source: require("@/assets/characters/cadi/cadi-sendele-3.png"), w: 900, h: 1118, pivotX: 652, pivotY: 1109 },
  { source: require("@/assets/characters/cadi/cadi-sendele-4.png"), w: 743, h: 1125, pivotX: 667, pivotY: 1116 },
  { source: require("@/assets/characters/cadi/cadi-sendele-5.png"), w: 792, h: 1134, pivotX: 556, pivotY: 1121 },
  { source: require("@/assets/characters/cadi/cadi-sendele-6.png"), w: 582, h: 1127, pivotX: 413, pivotY: 1116 },
];

/** korsan: ölçek 2.2497 (sayfa px → tuval px), pivot farkı 85. */
export const KORSAN_SENDELE: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/korsan/korsan-sendele-1.png"), w: 646, h: 1111, pivotX: 429, pivotY: 1100 },
  { source: require("@/assets/characters/korsan/korsan-sendele-2.png"), w: 803, h: 1114, pivotX: 394, pivotY: 1102 },
  { source: require("@/assets/characters/korsan/korsan-sendele-3.png"), w: 817, h: 1116, pivotX: 486, pivotY: 1105 },
  { source: require("@/assets/characters/korsan/korsan-sendele-4.png"), w: 751, h: 1118, pivotX: 569, pivotY: 1107 },
  { source: require("@/assets/characters/korsan/korsan-sendele-5.png"), w: 808, h: 1123, pivotX: 475, pivotY: 1111 },
  { source: require("@/assets/characters/korsan/korsan-sendele-6.png"), w: 574, h: 1123, pivotX: 424, pivotY: 1111 },
];

/** disko: ölçek 2.2692 (sayfa px → tuval px), pivot farkı 85. */
export const DISKO_SENDELE: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-sendele-1.png"), w: 556, h: 1119, pivotX: 378, pivotY: 1107 },
  { source: require("@/assets/characters/disko/disko-sendele-2.png"), w: 685, h: 1119, pivotX: 310, pivotY: 1107 },
  { source: require("@/assets/characters/disko/disko-sendele-3.png"), w: 783, h: 1121, pivotX: 449, pivotY: 1110 },
  { source: require("@/assets/characters/disko/disko-sendele-4.png"), w: 669, h: 1112, pivotX: 545, pivotY: 1101 },
  { source: require("@/assets/characters/disko/disko-sendele-5.png"), w: 765, h: 1110, pivotX: 459, pivotY: 1101 },
  { source: require("@/assets/characters/disko/disko-sendele-6.png"), w: 570, h: 1112, pivotX: 445, pivotY: 1101 },
];
