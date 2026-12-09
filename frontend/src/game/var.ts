// V.A.R. MONİTÖRE GİT · 1 günlük deneme (2026-12-09, kullanıcı: "Evet, VAR'ı dene").
// Kaynak: ai_review_evidence/GELIR-VAR-2026-12-09/SENTEZ.md "## 0", tur1-var.md "İlk 1 günlük deneme planı".
// Kullanıcı (2026-12-09): VAR yalnız kendi telefonunda açılsın, TestFlight testçilerine hiçbir zaman gitmesin.
// Bu yüzden kaynakta true/false sabit yok: bayrak yalnız paket üretilirken EXPO_PUBLIC_VAR_MASA=1 verilirse açılır
// (ör. `EXPO_PUBLIC_VAR_MASA=1 npx expo start`). Ortam değişkeni verilmeyen her Release/TestFlight paketinde kapalı.
// YALNIZ ÇİZİM: fizik, kamera, çarpışma, puan, rekor, kule üretimi değişmez. Tekrar ayrı bir çizim katmanıdır;
// halka arabellek yalnız oyun döngüsünde zaten hesaplanan değerleri kopyalar, fiziğe hiçbir şey yazmaz.
export const VAR_MASA_ON = process.env.EXPO_PUBLIC_VAR_MASA === "1";
/** Kanıt videosu otomatik pilotu (menüyü geçer, 3 düşüş oynar, masayı senaryoyla kullanır). Yalnız simülatör kaydı. */
export const VAR_OTO = VAR_MASA_ON && process.env.EXPO_PUBLIC_VAR_OTO === "1";

/** Arabellek: 50 ms'de bir örnek, son 2 sn (40 örnek). */
export const VAR_ORNEK_MS = 50;
export const VAR_ORNEK_N = 40;
/** Düşüşten (terlik fırlatma başlangıcı) sonra ipucunun görünmesi; pencere TERLIK_KART_MS içinde kalır. */
export const VAR_IPUCU_MS = 400;

// Örnek dizisinin alanları (dünya koordinatı; ekrana çevirme tekrar katmanında yapılır).
export const O_T = 0, O_PX = 1, O_PY = 2, O_CX = 3, O_CY = 4, O_FAZ = 5, O_DUS = 6,
  O_K0X = 7, O_K0Y = 8, O_K0W = 9, O_K1X = 10, O_K1Y = 11, O_K1W = 12, O_K2X = 13, O_K2Y = 14, O_K2W = 15;
export type VarOrnek = number[];

export const VAR_METIN = {
  ipucu: "Monitöre gitmek için çiz.",
  dugme: "MONİTÖR",
  bant: "V.A.R. · POZİSYONU İZLİYORUZ",
  altBant: "Video Amca Radarı",
  fisilti1: "Hocam bir bak istersen. Bence bir şey var.",
  fisilti2: "Dur. Orada dur.",
  fisilti3: "Bunu canlıda görmedik.",
  cizgi: "Çizgiyi bıyığa çek",
  kalibrasyon: "Kalibrasyon otomatik düzeltildi. Senin aleyhine.",
  teyze: "Hakem satılmış!",
  kamuoyu: "Kamuoyu %50 → %3",
  ofsayt: "Ofsayt çatıya. Düşüş Amca'ya.",
  dusus: "Doğru karar. Kimse fark etmedi.",
  ihrac: "Kule ihraç edildi. Amca yine de düştü. Bunu kimse açıklayamıyor.",
  skor: (n: number) => `Karar skoru etkilemez. Skor: ${n}. Değişmedi.`,
} as const;

export type VarKarar = "dusus" | "dusus_degil" | "ofsayt" | "ihrac";
export const VAR_KARARLAR: { k: VarKarar; ad: string }[] = [
  { k: "dusus", ad: "DÜŞÜŞ" },
  { k: "dusus_degil", ad: "DÜŞÜŞ DEĞİL" },
  { k: "ofsayt", ad: "ÇATIYA OFSAYT" },
  { k: "ihrac", ad: "KULEYİ İHRAÇ ET" },
];

/** Kaba dikdörtgen jesti: çizginin kutusu yeterince büyük, yol kutunun çevresine yakın, uç başa yakın. */
export function dikdortgenMi(noktalar: { x: number; y: number }[]) {
  if (noktalar.length < 8) return false;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, yol = 0;
  for (let i = 0; i < noktalar.length; i++) {
    const p = noktalar[i];
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
    if (i > 0) yol += Math.hypot(p.x - noktalar[i - 1].x, p.y - noktalar[i - 1].y);
  }
  const w = x1 - x0, h = y1 - y0;
  if (w < 70 || h < 50) return false;
  const cevre = 2 * (w + h);
  if (yol < cevre * 0.6) return false;
  const a = noktalar[0], b = noktalar[noktalar.length - 1];
  return Math.hypot(a.x - b.x, a.y - b.y) <= Math.max(w, h) * 0.55;
}
