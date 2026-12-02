// DÜKKÂN KULESİ — gri kutu (2026-12-02, kullanıcı: "dükkan kulesi fikri fena değil ama puan kazanma olmasın
// sadece animasyon olarak oyuna renk katabilir hatta dükkan kuleleri biraz daha geniş teras gibi olsun").
// Yalnız tek kişilik koşuda (tohumsuz initWorld). Arada bir kule çaycı/simitçi/berber terası olur:
// kule üretildikten SONRA sağa doğru genişletilir (sol kenar, yani önceki boşluk aynı; sonraki kule
// genişletilmiş kuleden üretildiği için ulaşılabilirlik hesabı doğru kalır). procedural-course.ts,
// jump.ts, landing.ts, kamera ve puan DEĞİŞMEZ. Amca terasta bir süre durursa dükkân sahibi küçük bir
// canlandırma yapar (yalnız çizim). RNG akışına dokunmaz: ayrı karma.

export const DUKKAN_ON = true as boolean;
/** Kanıt videosu için: 2, 5, 8. kuleler sırayla çaycı/simitçi/berber. Yayında false. */
export const DUKKAN_TEST = false as boolean;

/** Teras genişliği (dünya birimi). En geniş normal kule 96. */
export const DUKKAN_GENISLIK_MIN = 190;
export const DUKKAN_GENISLIK_EK = 20;
/** Amca terasta bu kadar durursa canlandırma başlar. */
export const DUKKAN_BEKLE_MS = 1200;
/** Canlandırma süresi. */
export const DUKKAN_ANIM_MS = 2600;

export type DukkanTur = 0 | 1 | 2;
export const DUKKANLAR = [
  { ad: "Çaycı", tabela: "ÇAY OCAĞI", tente: "#b8322a", soz: "Taze demlendi, buyur!" },
  { ad: "Simitçi", tabela: "SİMİT", tente: "#d08a1e", soz: "Sıcak simit, susamlı!" },
  { ad: "Berber", tabela: "BERBER", tente: "#2f6db0", soz: "Sakal tıraşı da var!" },
] as const;

function hash(seed: number, id: number) {
  "worklet";
  let h = (seed ^ Math.imul(id + 0x51ed27, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

/** Her 10 kulelik blokta tek dükkân (blok içi 3..7. kule) → iki dükkân arası 6..14 kule. Durak kulesi (15'in katı) ve
 *  yanındakiler, ilk 6 kule dükkân olmaz. Dükkân değilse -1, dükkânsa türü. */
export function dukkanTuru(seed: number, id: number): number {
  "worklet";
  if (DUKKAN_TEST) return id >= 2 && id <= 8 && (id - 2) % 3 === 0 ? (id - 2) / 3 : -1;
  if (id < 6) return -1;
  const m = id % 15;
  if (m === 0 || m === 1 || m === 14) return -1;
  const blok = Math.floor(id / 10);
  const h = hash(seed, blok);
  if (id !== blok * 10 + 3 + (h % 5)) return -1;
  return (h >>> 8) % DUKKANLAR.length;
}

export function dukkanGenislik(seed: number, id: number, w: number) {
  "worklet";
  return Math.max(w, DUKKAN_GENISLIK_MIN + ((hash(seed, id) >>> 4) % (DUKKAN_GENISLIK_EK + 1)));
}
