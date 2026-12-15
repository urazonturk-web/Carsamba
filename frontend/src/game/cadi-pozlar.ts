// OTOMATİK: scripts/karakter-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// CADI-POZ-2026-12-12 (kullanıcı: "Koda geç"): Süpürgeli Cadı kareleri, Amca/Mafya ile aynı pivot kuralları.
// Ölçek: şarj 2.3619, uçuş 2.0807, düşüş 1.8081 (sayfa pikseli -> oyun tuval pikseli).
import type { MafyaPoz } from "./mafya-pozlar";

/** CHARGE_POSES karşılığı (9 kare). */
export const CADI_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/cadi/cadi-sarj-0.png"), w: 517, h: 1115, pivotX: 375, pivotY: 1109 },
  { source: require("@/assets/characters/cadi/cadi-sarj-1.png"), w: 529, h: 1077, pivotX: 340, pivotY: 1071 },
  { source: require("@/assets/characters/cadi/cadi-sarj-2.png"), w: 548, h: 1032, pivotX: 330, pivotY: 1026 },
  { source: require("@/assets/characters/cadi/cadi-sarj-3.png"), w: 555, h: 999, pivotX: 324, pivotY: 993 },
  { source: require("@/assets/characters/cadi/cadi-sarj-4.png"), w: 569, h: 935, pivotX: 312, pivotY: 929 },
  { source: require("@/assets/characters/cadi/cadi-sarj-5.png"), w: 581, h: 933, pivotX: 352, pivotY: 927 },
  { source: require("@/assets/characters/cadi/cadi-sarj-6.png"), w: 579, h: 881, pivotX: 354, pivotY: 875 },
  { source: require("@/assets/characters/cadi/cadi-sarj-7.png"), w: 595, h: 836, pivotX: 358, pivotY: 830 },
  { source: require("@/assets/characters/cadi/cadi-sarj-8.png"), w: 643, h: 773, pivotX: 373, pivotY: 767 },
];

/** REACTION_POSES k 1–17 karşılığı (MAFYA_TEPKI ile aynı eşleme). */
export const CADI_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/cadi/cadi-sarj-0.png"), w: 517, h: 1115, pivotX: 375, pivotY: 1109 },
  { source: require("@/assets/characters/cadi/cadi-ucus-5.png"), w: 784, h: 963, pivotX: 434, pivotY: 957 },
  { source: require("@/assets/characters/cadi/cadi-sarj-0.png"), w: 517, h: 1115, pivotX: 375, pivotY: 1109 },
  { source: require("@/assets/characters/cadi/cadi-ucus-3.png"), w: 832, h: 788, pivotX: 540, pivotY: 938 },
  { source: require("@/assets/characters/cadi/cadi-ucus-2.png"), w: 724, h: 817, pivotX: 437, pivotY: 940 },
  { source: require("@/assets/characters/cadi/cadi-ucus-4.png"), w: 780, h: 882, pivotX: 431, pivotY: 933 },
  { source: require("@/assets/characters/cadi/cadi-ucus-1.png"), w: 624, h: 1002, pivotX: 386, pivotY: 996 },
  { source: require("@/assets/characters/cadi/cadi-ucus-3.png"), w: 832, h: 788, pivotX: 540, pivotY: 938 },
  { source: require("@/assets/characters/cadi/cadi-ucus-4.png"), w: 780, h: 882, pivotX: 431, pivotY: 933 },
  { source: require("@/assets/characters/cadi/cadi-ucus-5.png"), w: 784, h: 963, pivotX: 434, pivotY: 957 },
  { source: require("@/assets/characters/cadi/cadi-ucus-6.png"), w: 692, h: 938, pivotX: 432, pivotY: 932 },
  { source: require("@/assets/characters/cadi/cadi-ucus-1.png"), w: 624, h: 1002, pivotX: 386, pivotY: 996 },
  { source: require("@/assets/characters/cadi/cadi-ucus-2.png"), w: 724, h: 817, pivotX: 437, pivotY: 940 },
  { source: require("@/assets/characters/cadi/cadi-ucus-3.png"), w: 832, h: 788, pivotX: 540, pivotY: 938 },
  { source: require("@/assets/characters/cadi/cadi-ucus-4.png"), w: 780, h: 882, pivotX: 431, pivotY: 933 },
  { source: require("@/assets/characters/cadi/cadi-ucus-5.png"), w: 784, h: 963, pivotX: 434, pivotY: 957 },
  { source: require("@/assets/characters/cadi/cadi-ucus-6.png"), w: 692, h: 938, pivotX: 432, pivotY: 932 },
];

/** Ters düşüş (CADI-DUSUS-2026-12-15): 1 süpürgenin altında asılı, 2-3 baş aşağı çırpınma döngüsü. */
export const CADI_DUSUS: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/cadi/cadi-dusus-1.png"), w: 645, h: 1044, pivotX: 322, pivotY: 1201 },
  { source: require("@/assets/characters/cadi/cadi-dusus-2.png"), w: 507, h: 1085, pivotX: 253, pivotY: 1242 },
  { source: require("@/assets/characters/cadi/cadi-dusus-3.png"), w: 531, h: 1096, pivotX: 265, pivotY: 1253 },
];

/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const CADI_ETIKET = require("@/assets/characters/cadi/cadi-etiket.png");
/** Düşüş sahnesi parçaları. */
export const CADI_SUPURGE = require("@/assets/characters/cadi/cadi-supurge.png");
export const CADI_SUPURGE_ORAN = 463 / 329;
export const CADI_SAPKA = require("@/assets/characters/cadi/cadi-sapka.png");
export const CADI_SAPKA_ORAN = 342 / 414;
