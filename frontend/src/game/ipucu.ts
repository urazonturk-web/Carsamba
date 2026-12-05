// OYNANIS-2026-11-26 ilk paket (kullanıcı: "İlk paketi yap"): düşüşün türüne göre oyun sonu ipucu.
// Yalnız ilk IPUCU_MAX oyun sonunda (cihazda sayılır); fizik/çarpışma okunur, değiştirilmez.
export const IPUCU_ON = true as boolean;
export const IPUCU_MAX = 5;
export const IPUCU_KEY = "carsamba.ipucu.v3";
export type IpucuTur = "kisa" | "uzun" | "patladi";
// Metin: "evlat" seti (IPUCU-METIN-2026-11-26; diyalog editörü favorisi, kullanıcı: "\"Evlat\" seti").
// Her durumda iki satır sırayla çıkar; ilk satır favori.
export const IPUCU_METIN: Record<IpucuTur, readonly string[]> = {
  kisa: ["Az bastın evlat! Biraz daha tut.", "Bu dizlere güven evlat, daha uzun bas."],
  // EDITOR-INCELEME TUR 4: "Fren de var" ayrı bir fren düğmesi sanıldı (3/4 editör).
  uzun: ["Fazla bastın evlat, biraz erken bırak.", "Kuleyi aştın evlat, daha kısa bas."],
  patladi: ["Bırak artık evlat, eşofman dayanmıyor!", "Çok bekletme evlat, gaz birikiyor!"],
};
/** EDITOR-INCELEME TUR 6: ilk IPUCU_MAX oyundan sonra kartta kalan kısa neden satırı. */
export const IPUCU_KISA: Record<IpucuTur, string> = { kisa: "Az bastın.", uzun: "Fazla bastın.", patladi: "Çok beklettin." };
/** Hızlı yeniden başlama: kart açıldıktan bu kadar sonra boş yere dokunmak "Bir daha" sayılır. */
export const HIZLI_TEKRAR_MS = 400;
/** 2026-12-05 kullanıcı: "yazıyı kaldır" — düşüşte "Az bastın!/Fazla bastın!" balonu ve kartta kalan kısa neden satırı kapalı.
 *  (İlk IPUCU_MAX oyundaki öğretici "evlat" ipuçları bundan etkilenmez.) */
export const DUSUS_YAZI_ON = false as boolean;
