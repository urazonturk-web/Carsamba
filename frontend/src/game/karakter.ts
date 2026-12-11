// SATILIK KARAKTER (2026-12-11, kullanıcı: Mafya Babası seçildi, "Kutuyu düzelt, sonra koda geç").
// Yalnız görünüş: fizik, çarpışma, puan aynı. Kalıcı (tüketilmeyen) ürün; telefon değişince "geri yükle" ile döner.
// Ürün kimliği App Store Connect'te AYNEN oluşturulmalı (çay ürünleriyle aynı yol, ai_review_evidence/CAY-2026-11-25/APP-STORE-CONNECT.md).
export const KARAKTER_ON = true as boolean;

export type Karakter = "amca" | "mafya";
export const MAFYA_URUN = "byzantion.karakter.mafya";
/** Seçili karakter (yerel); sahiplik Apple kayıtlarından gelir, ama önbelleği de burada tutulur. */
export const KARAKTER_KEY = "carsamba.karakter.v1";
export const KARAKTER_SAHIP_KEY = "carsamba.karakter.sahip.v1";
/** Test: paketi EXPO_PUBLIC_MAFYA_ACIK=1 ile üretince satın almadan seçilebilir (simülatörde mağaza yok). */
export const MAFYA_TEST_ACIK = process.env.EXPO_PUBLIC_MAFYA_ACIK === "1";

export const KARAKTERLER: readonly { id: Karakter; ad: string; aciklama: string; gorsel: number; urun?: string }[] = [
  { id: "amca", ad: "Amca", aciklama: "Bildiğin Amca. Eşofman, bıyık, gaz.", gorsel: require("@/assets/characters/charge-000-r12.png") },
  { id: "mafya", ad: "Mafya Babası", aciklama: "Düşerse adamları camı siler. Kimse bir şey görmedi.", gorsel: require("@/assets/characters/mafya/mafya-sarj-0.png"), urun: MAFYA_URUN },
];

/** Düşüşte iki adamın repliği. */
export const MAFYA_REPLIK = "Biz bir şey görmedik.";
