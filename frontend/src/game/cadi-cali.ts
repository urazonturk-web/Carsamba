// OTOMATİK: scripts/cadi-cali-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// CADI-CALI-2026-12-13 (kullanıcı: senaryo "Evet, ilet", görsel "Evet, üret"): çalı karelerden silindi, ayrı parça olarak döner.
import type { MafyaPoz } from "./mafya-pozlar";

export type CaliParca = { source: number; w: number; h: number; ax: number; ay: number };
/** Çalı parçaları, oyun tuval pikseli. (ax, ay): bağlamanın bitip çöplerin başladığı nokta (alev: dibi, sap: sol ucu). Çizildiği gibi dik: bağlama üstte. */
export const CALI_KAPALI: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-kapali.png"), w: 141, h: 228, ax: 71, ay: 59 };
export const CALI_YARIM: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-yarim.png"), w: 225, h: 178, ax: 118, ay: 59 };
export const CALI_DISK: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-disk.png"), w: 275, h: 126, ax: 139, ay: 59 };
export const CALI_ALEV: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-alev.png"), w: 126, h: 103, ax: 65, ay: 97 };
export const CALI_YANIK: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-yanik.png"), w: 120, h: 221, ax: 59, ay: 149 };
export const CALI_SAP: CaliParca = { source: require("@/assets/characters/cadi/cadi-cali-sap.png"), w: 264, h: 54, ax: 6, ay: 27 };

/** Kare kaynağı -> sap ucu (kare pikseli). yatay: çalı sola uzanır (uçuş), değilse aşağı (şarj, kalkış, iniş). */
export const CALI_UC = new Map<number, { x: number; y: number; yatay: boolean }>([
  [require("@/assets/characters/cadi/cadi-sarj-0.png"), { x: 384, y: 919, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-1.png"), { x: 350, y: 885, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-2.png"), { x: 341, y: 853, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-3.png"), { x: 330, y: 827, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-4.png"), { x: 317, y: 772, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-5.png"), { x: 344, y: 777, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-6.png"), { x: 340, y: 737, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-7.png"), { x: 350, y: 704, yatay: false }],
  [require("@/assets/characters/cadi/cadi-sarj-8.png"), { x: 428, y: 653, yatay: false }],
  [require("@/assets/characters/cadi/cadi-ucus-1.png"), { x: 418, y: 825, yatay: false }],
  [require("@/assets/characters/cadi/cadi-ucus-2.png"), { x: 194, y: 688, yatay: true }],
  [require("@/assets/characters/cadi/cadi-ucus-3.png"), { x: 206, y: 626, yatay: true }],
  [require("@/assets/characters/cadi/cadi-ucus-4.png"), { x: 190, y: 626, yatay: true }],
  [require("@/assets/characters/cadi/cadi-ucus-5.png"), { x: 195, y: 674, yatay: true }],
  [require("@/assets/characters/cadi/cadi-ucus-6.png"), { x: 482, y: 775, yatay: false }],
  [require("@/assets/characters/cadi/cadi-diz.png"), { x: 141, y: 628, yatay: true }],
]);

/** CADI_TEPKI karşılığı (k 1–17): aşırı basışta havadaki kareler dizlerini karnına çekmiş cadı; null = normal kare. */
export const CADI_TEPKI_DIZ: readonly (MafyaPoz | null)[] = [
  null,
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  null,
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  null,
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  null,
  null,
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  { source: require("@/assets/characters/cadi/cadi-diz.png"), w: 860, h: 882, pivotX: 382, pivotY: 936 },
  null,
];
