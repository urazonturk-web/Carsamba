// TEST BOTU (2026-12-17, kullanıcı: "test botunu oyuna ekle"). Yalnız EXPO_PUBLIC_TEST_BOT=1 ile derlenen pakette açık.
// Bot bir oyuncu gibi basılı tutup bırakır: ideal süreyi oyunun kendi fiziğinden (rehber.ts ortaSarj) bulur, üstüne
// ayarlanan sapmayı (normal dağılım, ms) ekler. Fizik, puan, kule üretimi DEĞİŞMEZ. Sonuçlar "[BOT]" satırlarıyla loglanır.
export const TEST_BOT_ON = process.env.EXPO_PUBLIC_TEST_BOT === "1";
/** Basma süresine eklenen sapmanın standart sapması (ms), virgülle birden çok: "0,20,40,80". 0 = kusursuz; 20 iyi, 40 orta, 80 acemi.
 *  Her değer için TEST_BOT_OYUN oyun sırayla oynanır. */
export const TEST_BOT_SAPMALAR = sapmaListesi(process.env.EXPO_PUBLIC_TEST_BOT_SAPMA);
/** Her sapma değeri için oynanacak oyun sayısı. */
export const TEST_BOT_OYUN = Number(process.env.EXPO_PUBLIC_TEST_BOT_OYUN ?? 5) || 5;
/** Bir oyunda en çok bu kadar zıplanır; sonra bot bilerek ıskalar (kusursuz bot sonsuza dek oynamasın). */
export const TEST_BOT_SINIR = Number(process.env.EXPO_PUBLIC_TEST_BOT_SINIR ?? 40) || 40;
/** >0 ise her N. zıplamada bot aşırı basar (peruk/çanta/papağan yolları). Görsel hata avı için. */
export const TEST_BOT_ASIRI = Number(process.env.EXPO_PUBLIC_TEST_BOT_ASIRI ?? 0) || 0;
/** Her oyundan sonra sırayla seçilecek karakterler ("mafya,disko,amca"); boş = değişmez. Görsel hata avı için. */
export const TEST_BOT_KARAKTERLER = (process.env.EXPO_PUBLIC_TEST_BOT_KARAKTER ?? "").split(",").map((x) => x.trim()).filter(Boolean);
/** >0 ise her N. zıplamada bot kenara iner (sırayla ön/arka kenar). Kıl payı tepkilerini (AMCA-SENDELEME) denemek için. */
// MEVSIM-KIYAFET: oyun sırasıyla Amca dışı karakterin takımı (kis,yagmur,pijama,normal); boşsa gerçek hava/mevsim.
export const TEST_BOT_MEVSIMLER = (process.env.EXPO_PUBLIC_TEST_BOT_MEVSIM ?? "").split(",").map((x) => x.trim()).filter(Boolean);
export const TEST_BOT_KENAR = Number(process.env.EXPO_PUBLIC_TEST_BOT_KENAR ?? 0) || 0;
/** İnişten sonra yeniden basmadan önce bekleme (ms). */
export const TEST_BOT_BEKLE_MS = Number(process.env.EXPO_PUBLIC_TEST_BOT_BEKLE ?? 600) || 600; // inişten sonra basmadan önce bekleme (ms)

export function sapmaListesi(v: string | undefined) {
  const l = (v ?? "0").split(",").map((x) => Number(x.trim())).filter((x) => Number.isFinite(x) && x >= 0);
  return l.length ? l : [0];
}

/** Ortalama 0, standart sapma s olan normal dağılımlı sayı (Box-Muller). rnd: 0..1 üreteci. */
export function normalSapma(s: number, rnd: () => number = Math.random) {
  if (s <= 0) return 0;
  const u = Math.max(1e-12, rnd());
  return s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}

export type BotOyun = { skor: number; zipla: number; dustu: boolean; sapmaOrt: number; sinir?: boolean };

/** Oyun sonu özet satırı. */
export function botOzet(oyunlar: BotOyun[], sapma: number) {
  const n = oyunlar.length;
  if (!n) return `[BOT] OZET sapma=${sapma}ms oyun=0`;
  const skorlar = oyunlar.map((o) => o.skor).sort((a, b) => a - b);
  const ort = skorlar.reduce((a, b) => a + b, 0) / n;
  const medyan = n % 2 ? skorlar[(n - 1) / 2] : (skorlar[n / 2 - 1] + skorlar[n / 2]) / 2;
  const zipla = oyunlar.reduce((a, o) => a + o.zipla, 0);
  const sinir = oyunlar.filter((o) => o.sinir).length;
  return `[BOT] OZET sapma=${sapma}ms oyun=${n} skor_ort=${ort.toFixed(1)} medyan=${medyan} en_az=${skorlar[0]} en_cok=${skorlar[n - 1]} zipla_ort=${(zipla / n).toFixed(1)} sinira_ulasan=${sinir}`;
}
