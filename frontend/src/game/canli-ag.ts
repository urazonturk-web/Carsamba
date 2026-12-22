// CANLI YARIŞ 2. aşama (2026-11-29): Game Center GKMatch ağ protokolü + tek hakem.
// Saf dosya: React/Native yok; node testi (ai_review_evidence/CANLI-YARIS-2-2026-11-29/test_canli_ag.cjs) doğrudan yükler.
// Kurallar canli.ts'te; burada yalnız mesaj biçimi, gelen verinin denetimi ve hakem adımı var.
//
// Hakem (ev sahibi) = oyuncu kimliği sözlük sırasında küçük olan. İki taraf da kendi olaylarını (EV) gönderir;
// hakem ikisinin olaylarını da kurallara uygular ve her değişiklikten sonra DURUM yayar.
// DURUM her zaman hakemin bakışıyla yazılır: 0 = hakem, 1 = misafir. Misafir okurken çevirir.
import { BEN, RAKIP, KIMSE, canliInis, canliDusus, canliDogus, type CanliDurum, type Kim, type Sahip, type KediOlay } from "./canli";
import { EV_LAUNCH, EV_LAND, EV_FALL, EV_RESPAWN } from "./yaris";

export const AG_SURUM = 1;
/** Game Center playerGroup (TestFlight/simülatör). Mağaza kurulumu 0 kullanır; seçim yerel modülde (denemeKurulumu). */
export const AG_OYUNCU_GRUBU = 9001;
/** Rastgele rakip arama süresi. */
export const AG_ARAMA_MS = 30_000;
/** Misafir, hakemden doğuş/bitiş cevabını bu kadar bekler; gelmezse kendi hesabını kullanır. */
export const AG_HAKEM_BEKLE_MS = 1500;
/** Rakip bu kadar süre kopuk kalırsa "Rakip ayrıldı". */
export const AG_KOPMA_MS = 5000;
/** Geri sayım (hakem START'tan sonra bu kadar bekler; misafir RTT/2 kadar kısa bekler). */
export const AG_GERI_SAYIM_MS = 3000;

const MAKS_BASE64 = 4096;
const MAKS_T = 3_600_000; // 1 saat
const MAKS_KULE = 500;
const MAKS_AD = 32;

export type MsgHello = { k: "H"; v: number; ad: string };
export type MsgPing = { k: "P"; t: number };
export type MsgPong = { k: "Q"; t: number };
export type MsgStart = { k: "S"; tohum: number; ms: number };
/** Olay: hayalet kaydıyla aynı biçim [t, tür, kule, oran*1000]. */
export type MsgEv = { k: "E"; e: [number, number, number, number] };
/** Hakemin kararı (hakem bakışı). p: [hakem kule, misafir kule]; c: kedi; w: kazanan; b: bitti;
 *  dg: [düşen, doğuş kulesi, düşenin kaçıncı düşüşü]; o: [kim, olay kodu]. */
export type MsgDurum = { k: "D"; s: number; p: [number, number]; c: Sahip; w: Sahip; b: 0 | 1; dg?: [Kim, number, number]; o?: [Kim, number] };
export type MsgSon = { k: "B"; n: "bitti" | "vazgecti" };
export type Mesaj = MsgHello | MsgPing | MsgPong | MsgStart | MsgEv | MsgDurum | MsgSon;

// ---- base64 + UTF-8 (Hermes'te atob/TextDecoder'a güvenmeden) ----
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function utf8Bayt(s: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c >= 0xd800 && c < 0xdc00 && i + 1 < s.length) {
      const c2 = s.charCodeAt(i + 1);
      if (c2 >= 0xdc00 && c2 < 0xe000) { c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00); i++; }
    }
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}
function utf8Metin(b: number[]): string | null {
  let s = "";
  for (let i = 0; i < b.length;) {
    const x = b[i];
    let c: number, n: number;
    if (x < 0x80) { c = x; n = 0; } else if ((x & 0xe0) === 0xc0) { c = x & 31; n = 1; } else if ((x & 0xf0) === 0xe0) { c = x & 15; n = 2; } else if ((x & 0xf8) === 0xf0) { c = x & 7; n = 3; } else return null;
    if (i + n >= b.length + (n ? 0 : 1)) return null;
    for (let j = 1; j <= n; j++) { const y = b[i + j]; if (y === undefined || (y & 0xc0) !== 0x80) return null; c = (c << 6) | (y & 63); }
    i += n + 1;
    if (c >= 0x10000) { c -= 0x10000; s += String.fromCharCode(0xd800 + (c >> 10), 0xdc00 + (c & 1023)); } else s += String.fromCharCode(c);
  }
  return s;
}
export function base64Yaz(s: string): string {
  const b = utf8Bayt(s);
  let o = "";
  for (let i = 0; i < b.length; i += 3) {
    const n = (b[i] << 16) | ((b[i + 1] ?? 0) << 8) | (b[i + 2] ?? 0);
    o += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : "=") + (i + 2 < b.length ? B64[n & 63] : "=");
  }
  return o;
}
export function base64Oku(s: string): string | null {
  if (typeof s !== "string" || s.length === 0 || s.length > MAKS_BASE64 || s.length % 4 !== 0) return null;
  const b: number[] = [];
  for (let i = 0; i < s.length; i += 4) {
    const v = [0, 1, 2, 3].map((j) => (s[i + j] === "=" ? -2 : B64.indexOf(s[i + j])));
    if (v[0] < 0 || v[1] < 0 || v.some((x) => x === -1)) return null;
    if (v[2] === -2 && v[3] !== -2) return null;
    if ((v[2] === -2 || v[3] === -2) && i + 4 !== s.length) return null;
    const n = (v[0] << 18) | (v[1] << 12) | ((v[2] < 0 ? 0 : v[2]) << 6) | (v[3] < 0 ? 0 : v[3]);
    b.push((n >> 16) & 255);
    if (v[2] >= 0) b.push((n >> 8) & 255);
    if (v[3] >= 0) b.push(n & 255);
  }
  return utf8Metin(b);
}

// ---- Denetim yardımcıları (gelen veri güvenilmez) ----
function tamsayi(x: unknown, min: number, max: number): x is number {
  return typeof x === "number" && Number.isInteger(x) && x >= min && x <= max;
}
function sahipMi(x: unknown): x is Sahip { return x === KIMSE || x === BEN || x === RAKIP; }
function kimMi(x: unknown): x is Kim { return x === BEN || x === RAKIP; }
/** Oyuncu adını güvenli kısaltır: denetim karakterleri atılır, en çok 32 karakter. */
export function adTemizle(ad: unknown): string {
  if (typeof ad !== "string") return "";
  return Array.from(ad.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e]/g, "").trim()).slice(0, MAKS_AD).join("");
}

/** Mesajı gönderilecek base64'e çevirir. */
export function mesajYaz(m: Mesaj): string {
  return base64Yaz(JSON.stringify(m));
}

/** Gelen base64'ü çözer ve denetler; bozuk/aralık dışı her şey null. */
export function mesajCoz(veri: unknown): Mesaj | null {
  if (typeof veri !== "string") return null;
  const metin = base64Oku(veri);
  if (metin == null) return null;
  let o: any;
  try { o = JSON.parse(metin); } catch { return null; }
  if (!o || typeof o !== "object" || Array.isArray(o)) return null;
  switch (o.k) {
    case "H":
      if (!tamsayi(o.v, 0, 1000)) return null;
      return { k: "H", v: o.v, ad: adTemizle(o.ad) };
    case "P":
    case "Q":
      if (typeof o.t !== "number" || !Number.isFinite(o.t)) return null;
      return { k: o.k, t: o.t };
    case "S":
      if (!tamsayi(o.tohum, 0, 0xffffffff) || !tamsayi(o.ms, 0, 10_000)) return null;
      return { k: "S", tohum: o.tohum, ms: o.ms };
    case "E": {
      const e = o.e;
      if (!Array.isArray(e) || e.length !== 4) return null;
      if (!tamsayi(e[0], 0, MAKS_T) || !tamsayi(e[1], EV_LAUNCH, EV_RESPAWN) || !tamsayi(e[2], 0, MAKS_KULE) || !tamsayi(e[3], -1000, 2000)) return null;
      return { k: "E", e: [e[0], e[1], e[2], e[3]] };
    }
    case "D": {
      if (!tamsayi(o.s, 0, 1_000_000) || !Array.isArray(o.p) || o.p.length !== 2 || !tamsayi(o.p[0], 0, MAKS_KULE) || !tamsayi(o.p[1], 0, MAKS_KULE)) return null;
      if (!sahipMi(o.c) || !sahipMi(o.w) || (o.b !== 0 && o.b !== 1)) return null;
      const m: MsgDurum = { k: "D", s: o.s, p: [o.p[0], o.p[1]], c: o.c, w: o.w, b: o.b };
      if (o.dg !== undefined) {
        if (!Array.isArray(o.dg) || o.dg.length !== 3 || !kimMi(o.dg[0]) || !tamsayi(o.dg[1], 0, MAKS_KULE) || !tamsayi(o.dg[2], 1, 100_000)) return null;
        m.dg = [o.dg[0], o.dg[1], o.dg[2]];
      }
      if (o.o !== undefined) {
        if (!Array.isArray(o.o) || o.o.length !== 2 || !kimMi(o.o[0]) || !tamsayi(o.o[1], 1, 3)) return null;
        m.o = [o.o[0], o.o[1]];
      }
      return m;
    }
    case "B":
      if (o.n !== "bitti" && o.n !== "vazgecti") return null;
      return { k: "B", n: o.n };
    default:
      return null;
  }
}

/** Kim hakem? Kimliği sözlük sırasında küçük olan (iki telefonda aynı sonuç). */
export function hakemMi(benimId: string, rakipId: string): boolean {
  return benimId < rakipId;
}
/** Misafirin hakemden beklediği geri sayım: hakem 3000 ms bekler, misafire 3000 − RTT/2 söyler. */
export function misafirGeriSayim(rttMs: number): number {
  const r = Number.isFinite(rttMs) && rttMs > 0 ? Math.min(rttMs, 2000) : 0;
  return Math.max(500, Math.round(AG_GERI_SAYIM_MS - r / 2));
}

const OLAY_KOD: Record<string, number> = { aldi: 1, caldi: 2, gecti: 3 };
const KOD_OLAY: KediOlay[] = [null, "aldi", "caldi", "gecti"];
function cevir<T extends number>(x: T): T { return (x === BEN ? RAKIP : x === RAKIP ? BEN : x) as T; }

// ---- HAKEM (ev sahibi) ----
export type Hakem = { d: CanliDurum; s: number; dusus: [number, number] };
export function hakemYeni(d: CanliDurum): Hakem {
  return { d, s: 0, dusus: [0, 0] };
}
/**
 * Hakem bir olayı uygular (kim: hakem bakışı, BEN = hakem, RAKIP = misafir).
 * Dönüş: yayılacak DURUM (fırlatışta null), kedi olayı ve düşüşte doğuş kulesi.
 */
export function hakemAdim(h: Hakem, kim: Kim, tur: number, kule: number, oran: number): { durum: MsgDurum | null; olay: KediOlay; dogus: number } {
  let olay: KediOlay = null;
  let dogus = 0;
  let dg: [Kim, number, number] | undefined;
  if (tur === EV_LAND) {
    olay = canliInis(h.d, kim, kule, oran);
  } else if (tur === EV_FALL) {
    const r = canliDusus(h.d, kim);
    olay = r.olay;
    dogus = r.kule;
    h.dusus[kim] += 1;
    dg = [kim, dogus, h.dusus[kim]];
  } else if (tur === EV_RESPAWN) {
    canliDogus(h.d, kim, kule);
  } else {
    return { durum: null, olay: null, dogus: 0 };
  }
  h.s += 1;
  const durum: MsgDurum = { k: "D", s: h.s, p: [h.d.ben, h.d.rakip], c: h.d.kedi, w: h.d.kazanan, b: h.d.bitti ? 1 : 0 };
  if (dg) durum.dg = dg;
  if (olay) durum.o = [kim, OLAY_KOD[olay]];
  return { durum, olay, dogus };
}

// ---- MİSAFİR ----
export type MisafirSonuc = { olay: { kim: Kim; olay: KediOlay } | null; dogus: number | null; bitti: boolean };
/**
 * Misafir hakemin DURUM'unu kendi yerel durumuna uygular (bakış çevrilir).
 * Kedi sahibi, kazanan ve kendi doğuş kulesi hakemden gelir; konumlar yerelde kalır.
 * sonS: en son uygulanan DURUM sırası (eski/yinelenen mesaj atlanır). dususSay: misafirin kendi düşüş sayısı.
 */
export function misafirUygula(d: CanliDurum, m: MsgDurum, sonS: number, dususSay: number): MisafirSonuc | null {
  if (m.s <= sonS) return null;
  d.kedi = cevir(m.c);
  if (m.b === 1) { d.bitti = true; d.kazanan = cevir(m.w); }
  let dogus: number | null = null;
  if (m.dg && cevir(m.dg[0]) === BEN && m.dg[2] === dususSay) dogus = m.dg[1];
  const olay = m.o ? { kim: cevir(m.o[0]), olay: KOD_OLAY[m.o[1]] ?? null } : null;
  return { olay, dogus, bitti: m.b === 1 };
}
