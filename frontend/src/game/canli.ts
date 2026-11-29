// CANLI YARIŞ (2026-11-29) — 1. aşama: kurallar + yalnız geliştirmede "test rakibi".
// Kurallar: GAME_STUDIO.md "KARAR — Canlı yarış kuralları". Saf fonksiyonlar; index.tsx yalnız çağırır.
// Rakip girişi bir olay akışıdır ([t, tür, kule, oran*1000], bkz. yaris.ts). 1. aşamada akışı test rakibi
// doldurur; 2. aşamada aynı akışı Game Center GKMatch mesajları dolduracak.
import { EV_LAUNCH, EV_LAND, EV_FALL, EV_RESPAWN, pushEvent, type RaceLog } from "./yaris";

declare const __DEV__: boolean;

/** Menüde "Canlı yarış" düğmesi. TestFlight iki telefon denemesi için yayın paketinde de açık. */
export const CANLI_ON = true as boolean;
/** 2. aşama: "Test rakibi (tek telefon)" seçeneği yalnız geliştirme paketinde görünür; yayında gerçek
 *  Game Center rakibi kullanılır. "TEST RAKİBİ" yazısı yarışa göre çalışma anında belirlenir (bot var mı). */
export const CANLI_TEST_RAKIP_IZIN: boolean = typeof __DEV__ !== "undefined" && __DEV__;
/** Yalnız simülatör kanıtı için otomatik pilot (oyuncu yerine zıplar, 8. ve 16. adımda bilerek düşer). Kapalı kalır. */
export const CANLI_OTO = false as boolean;

export const CANLI_BITIS = 25; // 25. kuleye ilk inen kazanır (başlangıç kulesi 0)
/** "Kedi kimin?" (2026-11-29, kullanıcı: "bu online oyun için kediye ihtiyaç yok gibi"): kapalı. Kurallar hesaplanır ama gösterilmez. */
export const CANLI_KEDI_ON = false as boolean;
export const CANLI_KEDI_KULE = 4;
export const CANLI_BALIK = [9, 13, 17, 21] as const;
/** Rakip olayları sabit gecikmeyle oynatılır (araştırma önerisi). */
export const CANLI_GECIKME_MS = 800;
/** Kıl payı iniş: index.tsx iniş sınıflandırmasıyla aynı eşik (oran ≤ 0.12 veya ≥ 0.88 → "kenar"). */
export const KIL_PAYI_ALT = 0.12;
export const KIL_PAYI_UST = 0.88;

export const KIMSE = -1;
export const BEN = 0;
export const RAKIP = 1;
export type Kim = 0 | 1;
export type Sahip = -1 | 0 | 1;
export type KediOlay = "aldi" | "caldi" | "gecti" | null;

/** Düşen, ikinizden geride olanın bir kule gerisinden başlar. */
export function dogusKulesi(dusenKule: number, rakipKule: number): number {
  return Math.max(0, Math.min(dusenKule, rakipKule) - 1);
}
export function kilPayi(oran: number): boolean {
  return oran <= KIL_PAYI_ALT || oran >= KIL_PAYI_UST;
}
export function balikKulesi(id: number): boolean {
  return (CANLI_BALIK as readonly number[]).indexOf(id) >= 0;
}
export function kazandiMi(kule: number): boolean {
  return kule >= CANLI_BITIS;
}

/** İnişte kedi: sahipsizse 4. kuleye ilk inen alır; sahibi olmayan balık tabelalı kuleye kıl payı inerse çalar. */
export function kediInis(sahip: Sahip, kim: Kim, kule: number, oran: number): { sahip: Sahip; olay: KediOlay } {
  if (sahip === KIMSE) return kule === CANLI_KEDI_KULE ? { sahip: kim, olay: "aldi" } : { sahip, olay: null };
  if (sahip !== kim && balikKulesi(kule) && kilPayi(oran)) return { sahip: kim, olay: "caldi" };
  return { sahip, olay: null };
}
/** Sahibi düşerse kedi rakibe geçer. */
export function kediDusus(sahip: Sahip, kim: Kim): { sahip: Sahip; olay: KediOlay } {
  if (sahip === kim) return { sahip: (1 - kim) as Kim, olay: "gecti" };
  return { sahip, olay: null };
}

// ---- Yarış durumu (iki oyuncu) ----
export type CanliDurum = { ben: number; rakip: number; kedi: Sahip; bitti: boolean; kazanan: Sahip };
export function canliYeni(): CanliDurum {
  return { ben: 0, rakip: 0, kedi: KIMSE, bitti: false, kazanan: KIMSE };
}
function kuleAyarla(d: CanliDurum, kim: Kim, kule: number) {
  if (kim === BEN) d.ben = kule; else d.rakip = kule;
}
export function canliInis(d: CanliDurum, kim: Kim, kule: number, oran: number): KediOlay {
  if (d.bitti) return null;
  kuleAyarla(d, kim, kule);
  const k = kediInis(d.kedi, kim, kule, oran);
  d.kedi = k.sahip;
  if (kazandiMi(kule)) { d.bitti = true; d.kazanan = kim; }
  return k.olay;
}
/** Düşüş: kedi el değiştirir; dönüş = düşenin yeniden başlayacağı kule. */
export function canliDusus(d: CanliDurum, kim: Kim): { kule: number; olay: KediOlay } {
  const k = kediDusus(d.kedi, kim);
  if (!d.bitti) d.kedi = k.sahip;
  const kule = kim === BEN ? dogusKulesi(d.ben, d.rakip) : dogusKulesi(d.rakip, d.ben);
  return { kule, olay: k.olay };
}
export function canliDogus(d: CanliDurum, kim: Kim, kule: number) {
  if (!d.bitti) kuleAyarla(d, kim, kule);
}
export function kediSonucMetni(sahip: Sahip): string {
  return sahip === BEN ? "Kedi sende bitirdi" : sahip === RAKIP ? "Kedi rakipte kaldı" : "Kedi kimsede değil";
}

// ---- TEST RAKİBİ (yalnız geliştirme) ----
// Fizik çalıştırmaz; makul zamanlamalarla olay üretir. Olaylar zaman sırasıyla log'a eklenir.
export type TestRakip = {
  kule: number;
  durum: 0 | 1 | 2 | 3; // 0 bekliyor, 1 havada, 2 düştü (doğuş bekliyor), 3 bitti
  sonraki: number; // sıradaki adımın zamanı (yarış ms)
  dus: boolean;
  hedef: number;
  oran: number;
  rng: number;
};
function rnd(b: TestRakip): number {
  // mulberry32
  let t = (b.rng = (b.rng + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export function testRakipYeni(tohum: number, t0 = 0): TestRakip {
  const b: TestRakip = { kule: 0, durum: 0, sonraki: 0, dus: false, hedef: 0, oran: 0.5, rng: tohum >>> 0 };
  b.sonraki = t0 + 900 + 600 * rnd(b);
  return b;
}
/** now'a kadar olan adımları üretip log'a ekler. oyuncuKule/oyuncudaKedi: oyuncunun şu anki durumu. */
export function testRakipAdim(b: TestRakip, now: number, log: RaceLog, oyuncuKule: number, oyuncudaKedi: boolean) {
  let guvenlik = 20;
  while (b.durum !== 3 && now >= b.sonraki && guvenlik-- > 0) {
    const t = b.sonraki;
    if (b.durum === 0) {
      pushEvent(log, t, EV_LAUNCH, b.kule, 0);
      b.dus = rnd(b) < 0.15;
      b.hedef = b.kule + 1;
      const calma = oyuncudaKedi && balikKulesi(b.hedef) && rnd(b) < 0.6;
      b.oran = calma ? 0.92 : 0.3 + 0.4 * rnd(b);
      b.durum = 1;
      b.sonraki = t + (b.dus ? 400 + 200 * rnd(b) : 600 + 300 * rnd(b));
    } else if (b.durum === 1) {
      if (b.dus) {
        pushEvent(log, t, EV_FALL, b.kule, 0);
        b.durum = 2;
        b.sonraki = t + 700;
      } else {
        b.kule = b.hedef;
        pushEvent(log, t, EV_LAND, b.kule, b.oran);
        if (kazandiMi(b.kule)) { b.durum = 3; return; }
        b.durum = 0;
        b.sonraki = t + 500 + 800 * rnd(b);
      }
    } else {
      b.kule = dogusKulesi(b.kule, oyuncuKule);
      pushEvent(log, t, EV_RESPAWN, b.kule, 0.5);
      b.durum = 0;
      b.sonraki = t + 500 + 800 * rnd(b);
    }
  }
}
