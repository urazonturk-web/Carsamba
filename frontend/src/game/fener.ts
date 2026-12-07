// KIZARAN YÜZ FENER (2026-11-26, kullanıcı: "Yes, build it"; rapor ai_review_evidence/YARATICI-OLAY-2026-11-26/RAPOR.md).
// Harem'den sonra sis basar: kuleler kararır. Basılı tutunca amcanın kızaran yüzünden ışık yayılır,
// şarj arttıkça büyür. Uzağı görmek için uzun basmak gerekir ama uzun basmak uzağa fırlatır.
// YALNIZ ÇİZİM: fizik, kamera, çarpışma, puan, kule üretimi değişmez. Kuleler sisin altında da yerinde;
// bekleme (şarjsız) hâlinde bile yakın çevre açık, sonraki kule silik görünür (haksız düşüş olmasın).
export const FENER_ON = true as boolean;
/** GEÇİCİ deneme: ilk 6 kulede sis (simülatör). Teslimde false. */
export const FENER_TEST = false as boolean;
/** Sisli bölüm: bu kule kimlikleri arasında (Harem 15. kule; 17'ye inince başlar, 23'e inince dağılır). */
export const FENER_BAS = 17;
// SIS-DUZELTME (2026-12-04, kullanıcı: "sis etabını düzeltelim"; editör tur 4: sis uzun/karanlık, 3/4):
// 6 kule → 4 kule (17–20). Eski: FENER_SON = 23.
export const FENER_SON = 21;
/** Sis katmanının toplam opaklık çarpanı: görselin en koyu yeri %90 → ~%75. */
export const FENER_OPAK = 0.83;
/** Sıradaki çatının kenarında sisin üstünde ince sıcak ışık çizgisi (yalnız çizim). */
export const SIS_KENAR_ON = true as boolean;
/** Sis görselinin dünya birimi kenar uzunluğu (kamera 0,40 → ~3200 pt). Açık delik yarıçapı ≈ %3,5. */
export const FENER_BOY = 8000;
/** Işık ölçeği: şarjsız 0,45 (açık ~50 pt, sonraki kule silik), tam şarj 1,8 (açık ~200 pt, geçiş ~575 pt).
 *  Simülatör denemesi: 2,6'da ekranın tamamı aydınlanıyordu, ikilem kayboluyordu. */
export const FENER_MIN = 0.45;
// EDITOR-DUZELTME-2 (2026-12-03): 1,8'de uçuş boyunca ekranın çoğu açık kalıyor, sis "alacakaranlık" gibi
// yalnız üstte okunuyordu. Tam şarjda açık ~130 pt, sis ~340 pt'de tam; kuleler halka dışında kaybolur.
// Sis görselinin en koyu yeri %90 opak: bir sonraki çatının kenarı çok hafif seçilir.
export const FENER_MAX = 1.8;
// KASILMA-2026-12-07: FENER_OPAK (0,83) PNG alfasına gömüldü (fener-sis-83.png). Görünüm aynı; katman
// opaklığı sabit sisde tam 1 kalır ve iOS'ta her karede ekran dışı grup-opaklık geçişi açılmaz.
export const FENER_KAYNAK = require("@/assets/environment/fener-sis-83.png");
// EDITOR-DUZELTME (2026-12-03): kural bildirimleri ≤6 kelime.
// EDITOR-DUZELTME-2: emoji (🌫️) iPhone'da boş kare çiziliyordu; kaldırıldı. Kural bandı başlık + alt satır.
export const FENER_BASLIK = "Sis bastı!";
export const FENER_ALT = "Basılı tut, yol aydınlansın.";
export const FENER_MESAJ = `${FENER_BASLIK} ${FENER_ALT}`;

export function fenerAktif(id: number) {
  "worklet";
  return FENER_TEST ? id < 6 : id >= FENER_BAS && id < FENER_SON;
}
