// OTOMATİK: scripts/karakter-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// DISKO-POZ-2026-12-12 (kullanıcı: "Evet, 3'ünü çizdir" + "işin tamamını yap"): Dansçı kareleri, Amca/Mafya ile aynı pivot kuralları.
// Ölçek: şarj 2.3518, uçuş 2.3234, düşüş 2.3234 (sayfa pikseli -> oyun tuval pikseli).
import type { MafyaPoz } from "./mafya-pozlar";
// DISKO-PIST-2026-12-15: oyunda DISKO_SARJ/TEPKI/DUSUS yerine disko-pist.ts kullanılır (kareler kareli yeniden yazıldı).

/** CHARGE_POSES karşılığı (9 kare). */
export const DISKO_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1115, pivotX: 384, pivotY: 1108 },
  { source: require("@/assets/characters/disko/disko-sarj-1.png"), w: 553, h: 1075, pivotX: 367, pivotY: 1069 },
  { source: require("@/assets/characters/disko/disko-sarj-2.png"), w: 553, h: 1044, pivotX: 362, pivotY: 1038 },
  { source: require("@/assets/characters/disko/disko-sarj-3.png"), w: 525, h: 1019, pivotX: 342, pivotY: 1013 },
  { source: require("@/assets/characters/disko/disko-sarj-4.png"), w: 544, h: 990, pivotX: 350, pivotY: 984 },
  { source: require("@/assets/characters/disko/disko-sarj-5.png"), w: 515, h: 957, pivotX: 342, pivotY: 951 },
  { source: require("@/assets/characters/disko/disko-sarj-6.png"), w: 539, h: 925, pivotX: 337, pivotY: 919 },
  { source: require("@/assets/characters/disko/disko-sarj-7.png"), w: 539, h: 887, pivotX: 334, pivotY: 881 },
  { source: require("@/assets/characters/disko/disko-sarj-8.png"), w: 572, h: 830, pivotX: 344, pivotY: 824 },
];

/** REACTION_POSES k 1–17 karşılığı (MAFYA_TEPKI ile aynı eşleme). */
export const DISKO_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1115, pivotX: 384, pivotY: 1108 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1074, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1115, pivotX: 384, pivotY: 1108 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1025, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-2.png"), w: 711, h: 1041, pivotX: 360, pivotY: 1018 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1060, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-1.png"), w: 637, h: 1027, pivotX: 312, pivotY: 1021 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1025, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1060, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1074, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-ucus-6.png"), w: 709, h: 1009, pivotX: 322, pivotY: 1003 },
  { source: require("@/assets/characters/disko/disko-ucus-1.png"), w: 637, h: 1027, pivotX: 312, pivotY: 1021 },
  { source: require("@/assets/characters/disko/disko-ucus-2.png"), w: 711, h: 1041, pivotX: 360, pivotY: 1018 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1025, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1060, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1074, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-ucus-6.png"), w: 709, h: 1009, pivotX: 322, pivotY: 1003 },
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const DISKO_DUSUS: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-dusus-1.png"), w: 960, h: 1146, pivotX: 563, pivotY: 1108 },
  { source: require("@/assets/characters/disko/disko-dusus-2.png"), w: 1004, h: 1157, pivotX: 641, pivotY: 1108 },
];

/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const DISKO_ETIKET = require("@/assets/characters/disko/disko-etiket.png");
/** Düşüş sahnesi parçaları. */
export const DISKO_TOP_1 = require("@/assets/characters/disko/disko-top-1.png");
export const DISKO_TOP_1_ORAN = 410 / 279;
export const DISKO_TOP_2 = require("@/assets/characters/disko/disko-top-2.png");
export const DISKO_TOP_2_ORAN = 411 / 279;
export const DISKO_GOZLUK = require("@/assets/characters/disko/disko-gozluk.png");
export const DISKO_GOZLUK_ORAN = 142 / 429;
