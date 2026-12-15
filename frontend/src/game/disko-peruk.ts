// OTOMATİK: scripts/disko-peruk-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// DISKO-PERUK-2026-12-15 (kullanıcı: "Peruk", "Evet, üret", "Evet, bağla"): kel kareler ve peruk.
import type { MafyaPoz } from "./mafya-pozlar";

/** DISKO_TEPKI karşılığı (k 1–17): aşırı basışta peruk kalır, kel uçar; null = normal kare. */
export const DISKO_TEPKI_KEL: readonly (MafyaPoz | null)[] = [
  null,
  { source: require("@/assets/characters/disko/disko-kel-ucus-5.png"), w: 773, h: 848, pivotX: 443, pivotY: 901 },
  null,
  { source: require("@/assets/characters/disko/disko-kel-ucus-3.png"), w: 854, h: 842, pivotX: 415, pivotY: 905 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-2.png"), w: 733, h: 860, pivotX: 362, pivotY: 893 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-4.png"), w: 848, h: 869, pivotX: 427, pivotY: 895 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-1.png"), w: 673, h: 873, pivotX: 334, pivotY: 900 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-3.png"), w: 854, h: 842, pivotX: 415, pivotY: 905 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-4.png"), w: 848, h: 869, pivotX: 427, pivotY: 895 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-5.png"), w: 773, h: 848, pivotX: 443, pivotY: 901 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-6.png"), w: 715, h: 845, pivotX: 336, pivotY: 868 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-1.png"), w: 673, h: 873, pivotX: 334, pivotY: 900 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-2.png"), w: 733, h: 860, pivotX: 362, pivotY: 893 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-3.png"), w: 854, h: 842, pivotX: 415, pivotY: 905 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-4.png"), w: 848, h: 869, pivotX: 427, pivotY: 895 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-5.png"), w: 773, h: 848, pivotX: 443, pivotY: 901 },
  { source: require("@/assets/characters/disko/disko-kel-ucus-6.png"), w: 715, h: 845, pivotX: 336, pivotY: 868 },
];

/** Kel düşüş (FALL_POSES karşılığı, 2 kare): peruk cama yapışır. */
export const DISKO_DUSUS_KEL: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-kel-dusus-1.png"), w: 986, h: 968, pivotX: 567, pivotY: 922 },
  { source: require("@/assets/characters/disko/disko-kel-dusus-2.png"), w: 1021, h: 982, pivotX: 648, pivotY: 956 },
];

/** Peruk (yandan) ve cama yapışmış peruk; EN = genişlik / duruş boyu. */
export const DISKO_PERUK = require("@/assets/characters/disko/disko-peruk.png");
export const DISKO_PERUK_ORAN = 0.9101;
export const DISKO_PERUK_EN = 0.4787;
export const DISKO_PERUK_CAM = require("@/assets/characters/disko/disko-peruk-cam.png");
export const DISKO_PERUK_CAM_ORAN = 0.8540;

/** Şarj karesi -> o karenin afrosu (kare tuvalinde kutu). */
export const DISKO_AFRO = new Map<number, { source: number; x: number; y: number; w: number; h: number }>([
  [require("@/assets/characters/disko/disko-sarj-0.png"), { source: require("@/assets/characters/disko/disko-afro-0.png"), x: 9, y: 11, w: 381, h: 405 }],
  [require("@/assets/characters/disko/disko-sarj-1.png"), { source: require("@/assets/characters/disko/disko-afro-1.png"), x: 8, y: 15, w: 403, h: 389 }],
  [require("@/assets/characters/disko/disko-sarj-2.png"), { source: require("@/assets/characters/disko/disko-afro-2.png"), x: 7, y: 14, w: 442, h: 367 }],
  [require("@/assets/characters/disko/disko-sarj-3.png"), { source: require("@/assets/characters/disko/disko-afro-3.png"), x: 10, y: 20, w: 479, h: 351 }],
  [require("@/assets/characters/disko/disko-sarj-4.png"), { source: require("@/assets/characters/disko/disko-afro-4.png"), x: 23, y: 18, w: 479, h: 352 }],
  [require("@/assets/characters/disko/disko-sarj-5.png"), { source: require("@/assets/characters/disko/disko-afro-5.png"), x: 8, y: 20, w: 476, h: 346 }],
  [require("@/assets/characters/disko/disko-sarj-6.png"), { source: require("@/assets/characters/disko/disko-afro-6.png"), x: 9, y: 21, w: 510, h: 359 }],
  [require("@/assets/characters/disko/disko-sarj-7.png"), { source: require("@/assets/characters/disko/disko-afro-7.png"), x: 11, y: 24, w: 494, h: 360 }],
  [require("@/assets/characters/disko/disko-sarj-8.png"), { source: require("@/assets/characters/disko/disko-afro-8.png"), x: 16, y: 15, w: 516, h: 372 }],
]);
