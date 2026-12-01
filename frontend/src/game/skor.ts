// ARKADAŞ SKOR TABLOSU (2026-12-01, kullanıcı: "arkadaşlar aralarında oynadığı oyunların skorboard u olsun
// kim kaç kere oyun kazanmış yazsın"). Canlı yarış sonuçları telefonda, rakibin Game Center kimliğine göre tutulur.
// Saf dosya: React/Native yok. "Rakip ayrıldı" ile biten yarış sayılmaz (yarım kalan oyun).

export const SKOR_ON = true as boolean;
export const SKOR_KEY = "byzantion.canliSkor.v1";
const MAKS_KAYIT = 50;

/** g: benim galibiyetim, m: rakibin galibiyeti, t: son oyun zamanı (ms). */
export type SkorSatir = { ad: string; g: number; m: number; t: number };
export type SkorTablo = Record<string, SkorSatir>;

function sayi(x: unknown): number {
  return typeof x === "number" && Number.isFinite(x) && x >= 0 ? Math.floor(x) : 0;
}

export function skorOku(raw: string | null | undefined): SkorTablo {
  if (!raw) return {};
  let o: unknown;
  try { o = JSON.parse(raw); } catch { return {}; }
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  const out: SkorTablo = {};
  for (const [id, v] of Object.entries(o as Record<string, any>)) {
    if (!id || !v || typeof v !== "object") continue;
    out[id] = { ad: typeof v.ad === "string" && v.ad ? v.ad.slice(0, 32) : "Rakip", g: sayi(v.g), m: sayi(v.m), t: sayi(v.t) };
  }
  return out;
}

/** Bir yarış sonucunu ekler; yeni tablo döner (eskisi değişmez). En eski kayıtlar 50'yi aşınca atılır. */
export function skorEkle(s: SkorTablo, id: string, ad: string, kazandim: boolean, simdi: number): SkorTablo {
  const eski = s[id] ?? { ad: ad || "Rakip", g: 0, m: 0, t: 0 };
  const yeni: SkorTablo = { ...s, [id]: { ad: ad || eski.ad, g: eski.g + (kazandim ? 1 : 0), m: eski.m + (kazandim ? 0 : 1), t: simdi } };
  const ids = Object.keys(yeni);
  if (ids.length > MAKS_KAYIT) {
    ids.sort((a, b) => yeni[a].t - yeni[b].t).slice(0, ids.length - MAKS_KAYIT).forEach((k) => delete yeni[k]);
  }
  return yeni;
}

/** Son oynanan önce. */
export function skorListe(s: SkorTablo): (SkorSatir & { id: string })[] {
  return Object.entries(s).map(([id, v]) => ({ id, ...v })).sort((a, b) => b.t - a.t);
}
