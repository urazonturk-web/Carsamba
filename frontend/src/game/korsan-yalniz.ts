// OTOMATİK: scripts/korsan-yalniz-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// KORSAN-YALNIZ-2026-12-13 (kullanıcı: "Evet, üret"): papağansız uçuş kareleri; aşırı basışta papağan uçar.
import type { MafyaPoz } from "./mafya-pozlar";

/** KORSAN_TEPKI karşılığı (k 1–17); null = papağanlı kare kalır. */
export const KORSAN_TEPKI_YALNIZ: readonly (MafyaPoz | null)[] = [
  null,
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-5.png"), w: 818, h: 1034, pivotX: 484, pivotY: 1028 },
  null,
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-3.png"), w: 852, h: 960, pivotX: 415, pivotY: 1005 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-2.png"), w: 697, h: 1023, pivotX: 348, pivotY: 1008 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-4.png"), w: 859, h: 1029, pivotX: 466, pivotY: 1013 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-1.png"), w: 697, h: 1023, pivotX: 320, pivotY: 1016 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-3.png"), w: 852, h: 960, pivotX: 415, pivotY: 1005 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-4.png"), w: 859, h: 1029, pivotX: 466, pivotY: 1013 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-5.png"), w: 818, h: 1034, pivotX: 484, pivotY: 1028 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-6.png"), w: 800, h: 984, pivotX: 402, pivotY: 978 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-1.png"), w: 697, h: 1023, pivotX: 320, pivotY: 1016 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-2.png"), w: 697, h: 1023, pivotX: 348, pivotY: 1008 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-3.png"), w: 852, h: 960, pivotX: 415, pivotY: 1005 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-4.png"), w: 859, h: 1029, pivotX: 466, pivotY: 1013 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-5.png"), w: 818, h: 1034, pivotX: 484, pivotY: 1028 },
  { source: require("@/assets/characters/korsan/korsan-yalniz-ucus-6.png"), w: 800, h: 984, pivotX: 402, pivotY: 978 },
];
