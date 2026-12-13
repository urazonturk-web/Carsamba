// OTOMATİK: scripts/mafya-canta-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// MAFYA-CANTA-2026-12-13 (kullanıcı: "Evet, ilerle" + "Evet, 3 görsel üret"): aşırı basışta çanta patlar, patron boş kelepçeyle paraya uzanır.
import type { MafyaPoz } from "./mafya-pozlar";

/** MAFYA_TEPKI karşılığı (k 1–17), çantasız 'para kapan' kareleri; null = normal kare. */
export const MAFYA_TEPKI_CANTASIZ: readonly (MafyaPoz | null)[] = [
  null,
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  null,
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-1.png"), w: 1224, h: 1085, pivotX: 513, pivotY: 1082 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
  { source: require("@/assets/characters/mafya/mafya-para-kapan-2.png"), w: 1279, h: 1099, pivotX: 558, pivotY: 1086 },
];

export const MAFYA_CANTA_PATLAK = require("@/assets/characters/mafya/mafya-canta-patlak.png");
export const MAFYA_CANTA_PATLAK_ORAN = 479 / 368;
export const MAFYA_BANKNOT_1 = require("@/assets/characters/mafya/mafya-banknot-1.png");
export const MAFYA_BANKNOT_1_ORAN = 195 / 320;
export const MAFYA_BANKNOT_2 = require("@/assets/characters/mafya/mafya-banknot-2.png");
export const MAFYA_BANKNOT_2_ORAN = 203 / 282;
