// OTOMATİK: scripts/mafya-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// MAFYA-POZ-2026-12-11 (kullanıcı: "Kutuyu düzelt, sonra koda geç"): Mafya Babası kareleri, Amca ile aynı pivot kuralları.
// Ölçek: şarj 2.3619, uçuş 2.2722, düşüş 2.0056 (sayfa pikseli -> oyun tuval pikseli).
export type MafyaPoz = { source: number; w: number; h: number; pivotX: number; pivotY: number };

/** CHARGE_POSES karşılığı (9 kare). */
export const MAFYA_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 555, h: 1115, pivotX: 349, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-sarj-1.png"), w: 536, h: 1061, pivotX: 330, pivotY: 1055 },
  { source: require("@/assets/characters/mafya/mafya-sarj-2.png"), w: 529, h: 1018, pivotX: 318, pivotY: 1012 },
  { source: require("@/assets/characters/mafya/mafya-sarj-3.png"), w: 626, h: 978, pivotX: 324, pivotY: 972 },
  { source: require("@/assets/characters/mafya/mafya-sarj-4.png"), w: 628, h: 940, pivotX: 334, pivotY: 934 },
  { source: require("@/assets/characters/mafya/mafya-sarj-5.png"), w: 624, h: 938, pivotX: 352, pivotY: 932 },
  { source: require("@/assets/characters/mafya/mafya-sarj-6.png"), w: 636, h: 893, pivotX: 356, pivotY: 887 },
  { source: require("@/assets/characters/mafya/mafya-sarj-7.png"), w: 643, h: 843, pivotX: 368, pivotY: 837 },
  { source: require("@/assets/characters/mafya/mafya-sarj-8.png"), w: 685, h: 777, pivotX: 404, pivotY: 771 },
];

/** REACTION_POSES k 1–17 karşılığı: 1 silkele, 2 denge, 3 oh be -> duruş/uzanma; 4–11 Amca ara kareleri -> en yakın uçuş karesi; 12–17 uçuş sayfası. */
export const MAFYA_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 555, h: 1115, pivotX: 349, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 882, h: 1032, pivotX: 570, pivotY: 1026 },
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 555, h: 1115, pivotX: 349, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 984, h: 944, pivotX: 586, pivotY: 980 },
  { source: require("@/assets/characters/mafya/mafya-ucus-2.png"), w: 812, h: 996, pivotX: 458, pivotY: 964 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 973, h: 1009, pivotX: 605, pivotY: 1007 },
  { source: require("@/assets/characters/mafya/mafya-ucus-1.png"), w: 766, h: 975, pivotX: 384, pivotY: 969 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 984, h: 944, pivotX: 586, pivotY: 980 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 973, h: 1009, pivotX: 605, pivotY: 1007 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 882, h: 1032, pivotX: 570, pivotY: 1026 },
  { source: require("@/assets/characters/mafya/mafya-ucus-6.png"), w: 919, h: 962, pivotX: 542, pivotY: 956 },
  { source: require("@/assets/characters/mafya/mafya-ucus-1.png"), w: 766, h: 975, pivotX: 384, pivotY: 969 },
  { source: require("@/assets/characters/mafya/mafya-ucus-2.png"), w: 812, h: 996, pivotX: 458, pivotY: 964 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 984, h: 944, pivotX: 586, pivotY: 980 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 973, h: 1009, pivotX: 605, pivotY: 1007 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 882, h: 1032, pivotX: 570, pivotY: 1026 },
  { source: require("@/assets/characters/mafya/mafya-ucus-6.png"), w: 919, h: 962, pivotX: 542, pivotY: 956 },
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const MAFYA_DUSUS: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-dusus-1.png"), w: 842, h: 898, pivotX: 472, pivotY: 1110 },
  { source: require("@/assets/characters/mafya/mafya-dusus-2.png"), w: 886, h: 898, pivotX: 555, pivotY: 1110 },
];

/** Düşüş sahnesi: camı silen adam (2 kare) ve bekleyen adam; uçan parçalar sayfası. */
export const MAFYA_ADAM_SIL = [require("@/assets/characters/mafya/mafya-adam-sil-1.png"), require("@/assets/characters/mafya/mafya-adam-sil-2.png")] as const;
export const MAFYA_ADAM_SIL_ORAN = 495 / 232;
export const MAFYA_ADAM_SIL2_ORAN = 494 / 272;
export const MAFYA_ADAM_BEKLE = require("@/assets/characters/mafya/mafya-adam-bekle.png");
export const MAFYA_ADAM_BEKLE_ORAN = 495 / 143;
/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const MAFYA_ETIKET = require("@/assets/characters/mafya/mafya-etiket.png");
/** Düşüşte ekrana fırlayan keman kutusu (parçalar hücresinin en büyük parçası). */
export const MAFYA_KUTU = require("@/assets/characters/mafya/mafya-parca-1.png");
export const MAFYA_KUTU_ORAN = 158 / 292;
