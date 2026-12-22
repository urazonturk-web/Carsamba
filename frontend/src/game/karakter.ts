// SATILIK KARAKTER (2026-12-11, kullanıcı: Mafya Babası seçildi, "Kutuyu düzelt, sonra koda geç").
// Yalnız görünüş: fizik, çarpışma, puan aynı. Kalıcı (tüketilmeyen) ürün; telefon değişince "geri yükle" ile döner.
// Ürün kimliği App Store Connect'te AYNEN oluşturulmalı (çay ürünleriyle aynı yol, ai_review_evidence/CAY-2026-11-25/APP-STORE-CONNECT.md).
export const KARAKTER_ON = true as boolean;

export type Karakter = "amca" | "mafya" | "cadi" | "korsan" | "disko";
export const MAFYA_URUN = "byzantion.karakter.mafya";
// CADI-KOD-2026-12-12 (kullanıcı: Süpürgeli Cadı, "Koda geç"): ikinci satılık karakter, aynı yol.
export const CADI_URUN = "byzantion.karakter.cadi";
// KORSAN-KOD-2026-12-12 (kullanıcı: Korsan, "Koda geç"): üçüncü satılık karakter, aynı yol.
export const KORSAN_URUN = "byzantion.karakter.korsan";
// DISKO-KOD-2026-12-12 (kullanıcı: "Diskodan Çıkamayan Dansçı olsun", "işin tamamını yap"): dördüncü satılık karakter, aynı yol.
export const DISKO_URUN = "byzantion.karakter.disko";
export const GOLGE_URUN = "byzantion.dusus.golge";
/** Seçili karakter (yerel); sahiplik Apple kayıtlarından gelir, ama önbelleği de burada tutulur. */
export const KARAKTER_KEY = "carsamba.karakter.v1";
export const KARAKTER_SAHIP_KEY = "carsamba.karakter.sahip.v1";
/** Test: paketi EXPO_PUBLIC_MAFYA_ACIK=1 ile üretince satılık karakterlerin hepsi satın almadan seçilebilir (simülatörde mağaza yok). */
export const MAFYA_TEST_ACIK = process.env.EXPO_PUBLIC_MAFYA_ACIK === "1";

export const KARAKTERLER: readonly { id: Karakter; ad: string; aciklama: string; gorsel: number; urun?: string }[] = [
  { id: "amca", ad: "Amca", aciklama: "Bildiğin Amca. Eşofman, bıyık, terlik.", gorsel: require("@/assets/characters/charge-000-r12.png") },
  { id: "mafya", ad: "Mafya Babası", aciklama: "Çantası bileğine kelepçeli. Düşerse paralar cama yapışır, polis gelir.", gorsel: require("@/assets/characters/mafya/mafya-sarj-0.png"), urun: MAFYA_URUN },
  { id: "cadi", ad: "Süpürgeli Cadı", aciklama: "Basılı tutunca çalısı döner. Fazla basarsan ekranı büyüler.", gorsel: require("@/assets/characters/cadi/cadi-liste.png"), urun: CADI_URUN },
  { id: "korsan", ad: "Korsan", aciklama: "Düşerse hazine haritası cama yapışır. X tam düştüğü yerde.", gorsel: require("@/assets/characters/korsan/korsan-sarj-0.png"), urun: KORSAN_URUN },
  { id: "disko", ad: "Diskodan Çıkamayan Dansçı", aciklama: "Afrosu takma. Fazla basarsan peruk havada kalır.", gorsel: require("@/assets/characters/disko/disko-sarj-0.png"), urun: DISKO_URUN },
];
/** Satılık karakter ürünleri (sahiplik süzgeci). */
export const KARAKTER_URUNLER: readonly string[] = [...KARAKTERLER.flatMap((k) => (k.urun ? [k.urun] : [])), GOLGE_URUN];

// GÖLGE İŞİ BIRAKTI (2026-12-22): düşüş kozmetiği, kalıcı ürün, 39,99 TL. Amca ile oynar (terliğin yerine).
// Sahiplik karakterlerle aynı listede tutulur (aynı geri yükleme / iade yolu).
/** Sahip olan oyuncu kartta kapatabilir; varsayılan açık. */
export const GOLGE_ACIK_KEY = "carsamba.golge.acik.v1";

/** Düşüşte gelen polisin repliği (MAFYA-POLIS 2026-12-16; önceden iki adam: "Biz bir şey görmedik."). */
export const MAFYA_REPLIK = "Tutuklusun!";
