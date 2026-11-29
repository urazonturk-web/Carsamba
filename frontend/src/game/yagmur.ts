// YAĞMUR KIYAFETİ (2026-11-17, kullanıcı: "şemsiye iptal, şapka takıp mont giyinsin" -> "Evet, gönder"
// -> "Evet, 7 pozu iste" -> "Evet, bağla"; ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/).
// İstanbul'da yağmur yağarken (rüzgâr fark etmez) amca kasket + zeytin yeşili mont giyer.
// Mont: Kıvılcım'ın 9 poz çizimi; scripts/yagmur-mont-birlestir.py özgün pozun üstüne yalnız montu bindirdi,
// yüz/çene/yumruk/eşofman altı/ayakkabı piksel olarak özgün -> tuval, pivot, iniş değişmez.
// Kıyafet koşu başında belirlenir, koşu ortasında değişmez. Gece külahı kasketi gizler.

export const YAGMUR_ON = true as boolean;

// CHARGE_POSES sırasıyla (000, 012, 025, 037, 050, 062, 075, 087, 100); tuval boyutları özgün pozla aynı.
export const RAIN_POSE_SOURCES = [
  require("@/assets/characters/yagmur/charge-000-yagmur.png"),
  require("@/assets/characters/yagmur/charge-012-yagmur.png"),
  require("@/assets/characters/yagmur/charge-025-yagmur.png"),
  require("@/assets/characters/yagmur/charge-037-yagmur.png"),
  require("@/assets/characters/yagmur/charge-050-yagmur.png"),
  require("@/assets/characters/yagmur/charge-062-yagmur.png"),
  require("@/assets/characters/yagmur/charge-075-yagmur.png"),
  require("@/assets/characters/yagmur/charge-087-yagmur.png"),
  require("@/assets/characters/yagmur/charge-100-yagmur.png"),
];

export const RAIN_CAP_SOURCE = require("@/assets/characters/yagmur/yagmur-kasket.png");
// Poz tuvali pikselinde (516 px genişlik). Baş 9 pozda aynı yerde -> tek kutu.
export const RAIN_CAP_BOX = { x: -22, y: -103, w: 564, h: 338 };

// UCUS-SAYFA-YAGMUR (2026-11-29, kullanıcı kabul: "Evet, bağla"; ai_review_evidence/UCUS-SAYFA-YAGMUR-2026-11-29/):
// tek sayfa 6 uçuş karesinin (REACTION_POSES k 12–17) yağmurluk + kasketli hâli. Kıvılcım mevcut sayfayı aynı pozlarla
// yeniden çizdi; scripts/ucus-sayfa-yagmur-kes.py bacak/ayakkabı bölgesinden özgün kareye hizaladı.
// Tuval özgün karenin tuvali; kasket taştığı karelerde tuval üstten `ust` px büyük -> aynı kutuda top = −ust çizilir.
// Yalnız yağmur kıyafetinde (kış, pijama, kir, şemsiye, kar, özel gün şapkası açıkken eski davranış: uçuş karesi yok).
export const RAIN_SAYFA_ON = true as boolean;
export const RAIN_SAYFA: Record<number, { source: number; ust: number; h: number }> = {
  12: { source: require("@/assets/characters/yagmur/amca-sayfa-1-itis-yagmur.png"), ust: 37, h: 1228 },
  13: { source: require("@/assets/characters/yagmur/amca-sayfa-2-yukselis-yagmur.png"), ust: 0, h: 1224 },
  14: { source: require("@/assets/characters/yagmur/amca-sayfa-3-suzulme-yagmur.png"), ust: 0, h: 1163 },
  15: { source: require("@/assets/characters/yagmur/amca-sayfa-4-dusus-yagmur.png"), ust: 0, h: 1233 },
  16: { source: require("@/assets/characters/yagmur/amca-sayfa-5-uzanma-yagmur.png"), ust: 7, h: 1276 },
  17: { source: require("@/assets/characters/yagmur/amca-sayfa-6-comelme-yagmur.png"), ust: 46, h: 1220 },
};

/** Uçuş sayfa karesi (k 12–17) kıyafete rağmen çizilebilir mi? Yalnız yağmur kıyafeti varken (diğer kıyafet/efekt yok). */
export function sayfaYagmurda(k: number, diger: number) {
  "worklet";
  return RAIN_SAYFA_ON && k >= 12 && k <= 17 && diger <= 0.01;
}
