// OTOMATİK: scripts/disko-pist-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// DISKO-PIST-2026-12-15 (kullanıcı: "Dansçı için pist karesi olsun bi bakalım", görsel "Evet, üret").
import type { MafyaPoz } from "./mafya-pozlar";

/** Şarj: 0 duruş (ayakta karesiyle), 1-3 topuk kalkık, 4-6 diz kalkık, 7-8 diz göğüste. */
export const DISKO_PIST_SARJ: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1161, pivotX: 384, pivotY: 1153 },
  { source: require("@/assets/characters/disko/disko-pist-1.png"), w: 505, h: 1024, pivotX: 453, pivotY: 1016 },
  { source: require("@/assets/characters/disko/disko-pist-1.png"), w: 505, h: 1024, pivotX: 453, pivotY: 1016 },
  { source: require("@/assets/characters/disko/disko-pist-1.png"), w: 505, h: 1024, pivotX: 453, pivotY: 1016 },
  { source: require("@/assets/characters/disko/disko-pist-2.png"), w: 577, h: 1016, pivotX: 380, pivotY: 1008 },
  { source: require("@/assets/characters/disko/disko-pist-2.png"), w: 577, h: 1016, pivotX: 380, pivotY: 1008 },
  { source: require("@/assets/characters/disko/disko-pist-2.png"), w: 577, h: 1016, pivotX: 380, pivotY: 1008 },
  { source: require("@/assets/characters/disko/disko-pist-3.png"), w: 645, h: 1047, pivotX: 468, pivotY: 1038 },
  { source: require("@/assets/characters/disko/disko-pist-3.png"), w: 645, h: 1047, pivotX: 468, pivotY: 1038 },
];

/** DISKO_TEPKI karşılığı (kare işlenmiş duruş ve uçuş kareleri). */
export const DISKO_PIST_TEPKI: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1161, pivotX: 384, pivotY: 1153 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1149, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-sarj-0.png"), w: 551, h: 1161, pivotX: 384, pivotY: 1153 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1062, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-2.png"), w: 740, h: 1063, pivotX: 389, pivotY: 1018 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1108, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-1.png"), w: 637, h: 1091, pivotX: 312, pivotY: 1082 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1062, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1108, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1149, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-ucus-6.png"), w: 709, h: 1070, pivotX: 322, pivotY: 1062 },
  { source: require("@/assets/characters/disko/disko-ucus-1.png"), w: 637, h: 1091, pivotX: 312, pivotY: 1082 },
  { source: require("@/assets/characters/disko/disko-ucus-2.png"), w: 740, h: 1063, pivotX: 389, pivotY: 1018 },
  { source: require("@/assets/characters/disko/disko-ucus-3.png"), w: 811, h: 1062, pivotX: 397, pivotY: 1031 },
  { source: require("@/assets/characters/disko/disko-ucus-4.png"), w: 809, h: 1108, pivotX: 426, pivotY: 1042 },
  { source: require("@/assets/characters/disko/disko-ucus-5.png"), w: 762, h: 1149, pivotX: 461, pivotY: 1068 },
  { source: require("@/assets/characters/disko/disko-ucus-6.png"), w: 709, h: 1070, pivotX: 322, pivotY: 1062 },
];

/** Aşırı basış: iki ayak aynı karede (havadaki tepki karelerinin yerine). */
export const DISKO_TEPKI_YAPISIK: readonly (MafyaPoz | null)[] = [
  null,
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  null,
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  null,
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  null,
  null,
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  { source: require("@/assets/characters/disko/disko-yapisik.png"), w: 626, h: 1035, pivotX: 344, pivotY: 1026 },
  null,
];

/** Düşüş: kareyi göğsüne bastırmış, 2 çırpınma karesi. */
export const DISKO_PIST_DUSUS: readonly MafyaPoz[] = [
  { source: require("@/assets/characters/disko/disko-dusus-1.png"), w: 765, h: 1022, pivotX: 316, pivotY: 1110 },
  { source: require("@/assets/characters/disko/disko-dusus-2.png"), w: 750, h: 997, pivotX: 389, pivotY: 1111 },
];
