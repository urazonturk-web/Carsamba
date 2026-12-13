// OTOMATİK: scripts/mafya-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// MAFYA-CANTA-2026-12-13 (kullanıcı: "Evet, 3 görsel üret"): şarj ve uçuş kareleri kelepçeli çantalı (scripts/mafya-canta-kes.py pivot düzeltmesi).
// MAFYA-POZ-2026-12-11 (kullanıcı: "Kutuyu düzelt, sonra koda geç"): Mafya Babası kareleri, Amca ile aynı pivot kuralları.
// Ölçek: şarj 2.3568, uçuş 2.2818, düşüş 2.0056 (sayfa pikseli -> oyun tuval pikseli).
export type MafyaPoz = { source: number; w: number; h: number; pivotX: number; pivotY: number };

/** CHARGE_POSES karşılığı (9 kare). */
export const MAFYA_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 559, h: 1115, pivotX: 350, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-sarj-1.png"), w: 540, h: 1063, pivotX: 332, pivotY: 1057 },
  { source: require("@/assets/characters/mafya/mafya-sarj-2.png"), w: 552, h: 1021, pivotX: 341, pivotY: 1015 },
  { source: require("@/assets/characters/mafya/mafya-sarj-3.png"), w: 561, h: 981, pivotX: 343, pivotY: 975 },
  { source: require("@/assets/characters/mafya/mafya-sarj-4.png"), w: 578, h: 943, pivotX: 357, pivotY: 937 },
  { source: require("@/assets/characters/mafya/mafya-sarj-5.png"), w: 573, h: 943, pivotX: 359, pivotY: 937 },
  { source: require("@/assets/characters/mafya/mafya-sarj-6.png"), w: 575, h: 898, pivotX: 359, pivotY: 892 },
  { source: require("@/assets/characters/mafya/mafya-sarj-7.png"), w: 587, h: 846, pivotX: 368, pivotY: 840 },
  { source: require("@/assets/characters/mafya/mafya-sarj-8.png"), w: 615, h: 780, pivotX: 400, pivotY: 774 },
];

/** REACTION_POSES k 1–17 karşılığı: 1 silkele, 2 denge, 3 oh be -> duruş/uzanma; 4–11 Amca ara kareleri -> en yakın uçuş karesi; 12–17 uçuş sayfası. */
export const MAFYA_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 559, h: 1115, pivotX: 350, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 694, h: 1041, pivotX: 467, pivotY: 1035 },
  { source: require("@/assets/characters/mafya/mafya-sarj-0.png"), w: 559, h: 1115, pivotX: 350, pivotY: 1109 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 779, h: 957, pivotX: 442, pivotY: 989 },
  { source: require("@/assets/characters/mafya/mafya-ucus-2.png"), w: 697, h: 1005, pivotX: 350, pivotY: 971 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 697, h: 1016, pivotX: 426, pivotY: 1011 },
  { source: require("@/assets/characters/mafya/mafya-ucus-1.png"), w: 662, h: 982, pivotX: 280, pivotY: 976 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 779, h: 957, pivotX: 442, pivotY: 989 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 697, h: 1016, pivotX: 426, pivotY: 1011 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 694, h: 1041, pivotX: 467, pivotY: 1035 },
  { source: require("@/assets/characters/mafya/mafya-ucus-6.png"), w: 728, h: 970, pivotX: 424, pivotY: 964 },
  { source: require("@/assets/characters/mafya/mafya-ucus-1.png"), w: 662, h: 982, pivotX: 280, pivotY: 976 },
  { source: require("@/assets/characters/mafya/mafya-ucus-2.png"), w: 697, h: 1005, pivotX: 350, pivotY: 971 },
  { source: require("@/assets/characters/mafya/mafya-ucus-3.png"), w: 779, h: 957, pivotX: 442, pivotY: 989 },
  { source: require("@/assets/characters/mafya/mafya-ucus-4.png"), w: 697, h: 1016, pivotX: 426, pivotY: 1011 },
  { source: require("@/assets/characters/mafya/mafya-ucus-5.png"), w: 694, h: 1041, pivotX: 467, pivotY: 1035 },
  { source: require("@/assets/characters/mafya/mafya-ucus-6.png"), w: 728, h: 970, pivotX: 424, pivotY: 964 },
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
