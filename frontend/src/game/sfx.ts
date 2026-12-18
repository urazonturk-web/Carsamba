import { PERF_KAYIT_ON, perfIz } from "./perfKayit";
// FAZ2 (2026-11-11): game sound effects. All five sounds are synthesized
// in-house (no third-party samples, no licence cost). Players are created once
// and reused; playing restarts from 0. Respects the phone's silent switch and
// mixes with the user's own music. Calls are JS-thread only, at discrete events
// (press, release, landing, game over) -- nothing per frame.
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync, type AudioPlayer } from "expo-audio";
import { BULUT_ON } from "./BulutYildirim";
import { TEST_BOT_ON } from "./testBot";

export const SFX_ON = true as boolean;
export const TAM_SES_ON = true as boolean; // tam isabet ses merdiveni; ses 2026-12-17 kullanıcı seçimi "marimba 2" (ElevenLabs v3, TAM-ISABET-SES-2026-12-05/yeni-2026-12-16), 5'e kadar yükselir sonra sabit
const TAM_NOTALAR = ["tam_1", "tam_2", "tam_3", "tam_4", "tam_5", "tam_6", "tam_7", "tam_8"] as const;
export const MAHALLE_SES_YUKLE = false as boolean; // mahalle seslerinin oynatıcıları (MAHALLE_SES_ON ile birlikte açılır)

const SOURCES = {
  charge: require("@/assets/sounds/charge.wav"),
  land: require("@/assets/sounds/land.wav"),
  multi: require("@/assets/sounds/multi.wav"),
  record: require("@/assets/sounds/record.wav"),
  // YENİ REKOR (2026-12-18, kullanıcı: "Rekor A"): marimba 1-3-5-8 merdiveni + record.wav; yalnız oyun sonu yeni rekorda.
  rekor: require("@/assets/sounds/rekor.wav"),
  fall: require("@/assets/sounds/fall.wav"),
  // TERLİK ÇARPMA (2026-12-05, kullanıcı: "çarpma anına ses ekleyelim"): kodla sentez, terlik şaplağı + cam çatlağı.
  terlik: require("@/assets/sounds/terlik-carpma.wav"),
  // TAM İSABET MERDİVENİ (2026-12-06, kullanıcı: "5'e kadar, sonra sabit"): ElevenLabs A3 pizzicato iki yükselen nota,
  // 0,55 sn'ye kısaltıldı, 80 ms gecikmeyle "tak"ın üstüne biner. Basamaklar +0/+2/+4/+5/+7 yarım ton, 6-8 = +7 (sabit).
  // Seri bozulunca başa döner. Kaynak: ai_review_evidence/TAM-ISABET-SES-2026-12-05/elevenlabs/a3-seri
  // 2026-12-06 kullanıcı: "A tık" — ilk notaya kuru tahta blok tık eklendi (a3-tik/tik-sentez.wav, 0.55 kat, 78 ms).
  tam_1: require("@/assets/sounds/tam/tam-1.wav"),
  tam_2: require("@/assets/sounds/tam/tam-2.wav"),
  tam_3: require("@/assets/sounds/tam/tam-3.wav"),
  tam_4: require("@/assets/sounds/tam/tam-4.wav"),
  tam_5: require("@/assets/sounds/tam/tam-5.wav"),
  tam_6: require("@/assets/sounds/tam/tam-6.wav"),
  tam_7: require("@/assets/sounds/tam/tam-7.wav"),
  tam_8: require("@/assets/sounds/tam/tam-8.wav"),
  // İstanbul anlık olayı: uzaktan vapur düdüğü (aynı kayıt, çok kısık).
  horn_far: require("@/assets/sounds/record.wav"),
  // GAZ trial (2026-11-11): fart variants, short / medium / long. Since v3
  // these are real recordings: "Fart 3-8" by aPebble, Pixabay Content
  // License (free, commercial use, no attribution; see assets/sounds/LICENSE-PIXABAY.md),
  // trimmed and normalized. The first in-house synthesis was rejected by the user.
  // Korsan zıplama sesi (2026-12-13 kullanıcı: papağan 1. aday, "ne kadar basarsak papağan o kadar bağırsın"); ElevenLabs Starter.
  papagan_s: require("@/assets/sounds/papagan/papagan-kisa.wav"),
  papagan_m: require("@/assets/sounds/papagan/papagan-orta.wav"),
  papagan_l: require("@/assets/sounds/papagan/papagan-uzun.wav"),
  papagan_k: require("@/assets/sounds/papagan/papagan-kisik.wav"), // aşırı basış: ses kısılır (Amca'nın pislenmesinin karşılığı)
  // CADI (2026-12-16, kullanıcı ses denemesinden seçti: "cadı 3 ün 1. si, 4 ün de 1.si"): kıkırtı + kahkaha/çığlık (ElevenLabs).
  cadi_s: require("@/assets/sounds/cadi/cadi-zipla-s.mp3"),
  cadi_m: require("@/assets/sounds/cadi/cadi-zipla-m.mp3"),
  cadi_l: require("@/assets/sounds/cadi/cadi-zipla-l.mp3"),
  cadi_a: require("@/assets/sounds/cadi/cadi-asiri.mp3"),
  // DANSÇI (2026-12-16, kullanıcı: "dansçı için 5 in 1.si"): falsetto "vuu!". Aşırı basış sesi henüz yok (yeni tur üretilecek).
  // MAFYA (2026-12-16, kullanıcı: "para tabancası olsun yap"): zıplamada para tabancası "brrrt" (aday seçilince kalıcı).
  mafya_s: require("@/assets/sounds/mafya/mafya-zipla-s.mp3"),
  mafya_m: require("@/assets/sounds/mafya/mafya-zipla-m.mp3"),
  mafya_l: require("@/assets/sounds/mafya/mafya-zipla-l.mp3"),
  // Aşırı basış (2026-12-16, kullanıcı: "mafya uzun atlayış 1.si, dansçı çığlık 1.si").
  mafya_a: require("@/assets/sounds/mafya/mafya-asiri.mp3"),
  disko_a: require("@/assets/sounds/disko/disko-asiri.mp3"),
  disko_s: require("@/assets/sounds/disko/disko-zipla-s.mp3"),
  disko_m: require("@/assets/sounds/disko/disko-zipla-m.mp3"),
  disko_l: require("@/assets/sounds/disko/disko-zipla-l.mp3"),
  fart_s1: require("@/assets/sounds/fart-s1.wav"),
  fart_s2: require("@/assets/sounds/fart-s2.wav"),
  fart_m1: require("@/assets/sounds/fart-m1.wav"),
  fart_m2: require("@/assets/sounds/fart-m2.wav"),
  fart_l1: require("@/assets/sounds/fart-l1.wav"),
  fart_l2: require("@/assets/sounds/fart-l2.wav"),
  // MAHALLE SESLE KONUŞUR (2026-11-23): kodla sentez (ıslık, alkış, panjur, karga) ve yerel Chatterbox TTS
  // (ıııh, hööyt); indirme yok, lisans yok. Uzaktan gelir gibi süzgeç + yankı; düzeyler kısık.
  m_islik: require("@/assets/sounds/mahalle/islik.wav"),
  m_alkis: require("@/assets/sounds/mahalle/alkis.wav"),
  m_panjur: require("@/assets/sounds/mahalle/panjur.wav"),
  m_karga1: require("@/assets/sounds/mahalle/karga1.wav"),
  m_karga2: require("@/assets/sounds/mahalle/karga2.wav"),
  m_iiih: require("@/assets/sounds/mahalle/iiih.wav"),
  m_hooyt: require("@/assets/sounds/mahalle/hooyt.wav"),
  // BULUTLU KULE · YILDIRIM denemesi (2026-12-09, yalnız EXPO_PUBLIC_BULUT=1): kodla sentez çatırtı + gök gürültüsü
  // (ai_review_evidence/BULUT-YILDIRIM-DENEME-2026-12-09/sentez-bulut-ses.py); "pıt" mevcut kısa gaz kaydının kısık kopyası.
  y_catirti: require("@/assets/sounds/bulut-catirti.wav"),
  y_gurultu: require("@/assets/sounds/bulut-gurultu.wav"),
  y_pit: require("@/assets/sounds/fart-s1.wav"),
  // KÖMÜR AMCA (2026-12-10): doğrudan çarpma cızırtısı + "öhö" (ai_review_evidence/KOMUR-AMCA-2026-12-10/sentez-komur-ses.py).
  y_ciz: require("@/assets/sounds/bulut-ciz.wav"),
  y_ohu: require("@/assets/sounds/bulut-ohu.wav"),
} as const;

export type SfxName = keyof typeof SOURCES;

const VOLUME: Record<SfxName, number> = {
  // SES-DUZEY (2026-12-16, editör puanı): etkin düzey = dosya LUFS + 20·log10(düzey). Bant: zıplama kısa −21, orta −19,5,
  // uzun −18, aşırı basış −17 LU; düşüş/rekor −18, terlik −21, iniş −25 (en sık ses). Ölçüm: ai_review_evidence/SES-DUZEY-2026-12-16.
  charge: 0.28, land: 1.0, multi: 0.9, record: 0.47, rekor: 0.47, fall: 0.3, terlik: 1.0,
  tam_1: 0.7, tam_2: 0.7, tam_3: 0.7, tam_4: 0.7, tam_5: 0.7, tam_6: 0.7, tam_7: 0.7, tam_8: 0.7, horn_far: 0.14,
  papagan_s: 1.0, papagan_m: 0.87, papagan_l: 0.84, papagan_k: 1.0,
  cadi_s: 1.0, cadi_m: 1.0, cadi_l: 1.0, cadi_a: 0.75, disko_s: 0.86, disko_m: 0.78, disko_l: 0.73, disko_a: 0.82,
  mafya_s: 0.92, mafya_m: 1.0, mafya_l: 1.0, mafya_a: 0.91, // mafya_a: dosya −2,5 dB indirildi (kırpılma), düzey 0.68→0.91 ile aynı kaldı (GEMINI-SES-2026-12-17)
  fart_s1: 0.62, fart_s2: 0.45, fart_m1: 0.58, fart_m2: 0.52, fart_l1: 0.94, fart_l2: 0.84,
  m_islik: 0.35, m_alkis: 0.35, m_panjur: 0.4, m_karga1: 0.3, m_karga2: 0.3, m_iiih: 0.35, m_hooyt: 0.3,
  y_catirti: 0.6, y_gurultu: 0.4, y_pit: 0.22, y_ciz: 0.4, y_ohu: 0.5,
};
const FARTS: SfxName[] = ["fart_s1", "fart_s2", "fart_m1", "fart_m2", "fart_l1", "fart_l2", "papagan_s", "papagan_m", "papagan_l", "cadi_s", "cadi_m", "cadi_l", "cadi_a", "disko_s", "disko_m", "disko_l", "mafya_s", "mafya_m", "mafya_l", "mafya_a", "disko_a"];

// 2026-11-11 phone test (ScreenRecording 14-39-15): ~1 in 4 landing/fall
// sounds were silent. play() was called before the un-awaited seekTo(0) had
// finished, so a player that had already reached its end could stay silent.
// Now: two players per sound (round robin, so a re-trigger never fights a
// still-playing copy) and play() only after the seek resolves.
const POOL = 2;
let players: Partial<Record<SfxName, AudioPlayer[]>> | null = null;
const turn: Partial<Record<SfxName, number>> = {};

export function initSfx() {
  if (!SFX_ON || players) return;
  // 2026-11-12 kullanıcı: "ses tuşu önce telefonun sesini, sonra oyunun sesini açıp kısıyor".
  // expo-audio her ses bitince iOS ses oturumunu kapatıyordu; oturum kapalıyken
  // donanım ses tuşları zil sesini değiştirir. Oturum oyun boyunca açık tutulur
  // (keepAudioSessionActive + setIsAudioActiveAsync), tuşlar hep oyun sesini değiştirir.
  setAudioModeAsync({ playsInSilentMode: false, interruptionMode: "mixWithOthers" })
    .then(() => setIsAudioActiveAsync(true))
    .catch(() => {});
  players = {};
  for (const k of Object.keys(SOURCES) as SfxName[]) {
    // Mahalle sesleri kapalıyken oynatıcıları hiç oluşturulmaz (kullanıcı takılma hissetti; 14 ek oynatıcı yüklenmesin).
    if (k.startsWith("m_") && !MAHALLE_SES_YUKLE) continue;
    if (k.startsWith("tam_") && !TAM_SES_ON) continue; // kapalıyken 8 ek oynatıcı yüklenmesin
    if (k.startsWith("y_") && !BULUT_ON) continue; // yıldırım denemesi kapalıyken oynatıcı yok
    const list: AudioPlayer[] = [];
    for (let i = 0; i < (k === "charge" || k.startsWith("tam_") ? 1 : POOL); i++) {
      try {
        const p = createAudioPlayer(SOURCES[k], { keepAudioSessionActive: true });
        p.volume = VOLUME[k];
        list.push(p);
      } catch {
        // a missing player only means silence for that event
      }
    }
    players[k] = list;
  }
}

// FAZ2 kapanış (2026-11-12): oyuncu ses aç/kapa düğmesi. Kapalıyken hiçbir
// ses başlamaz ve çalanlar durur. Tercih index.tsx'te kalıcı saklanır.
let muted = false;
export function setSfxMuted(m: boolean) {
  muted = m;
  if (m && players) for (const k of Object.keys(players) as SfxName[]) stopSfx(k);
}

export function playSfx(name: SfxName) {
  if (!PERF_KAYIT_ON) return playSfxIc(name);
  const t = performance.now();
  playSfxIc(name);
  perfIz(`ses-${name}`, performance.now() - t);
}
function playSfxIc(name: SfxName) {
  if (muted) return;
  const list = players?.[name];
  if (!list || list.length === 0) return;
  const i = (turn[name] ?? 0) % list.length;
  turn[name] = i + 1;
  const p = list[i];
  if (TEST_BOT_ON) console.log(`[BOT] ses ${name}#${i}`); // tanıtım videosu için sesler sonradan bu kayda göre eşlenir
  try {
    if (p.playing) p.pause();
    p.seekTo(0)
      .then(() => p.play())
      .catch(() => {
        try {
          p.play();
        } catch {}
      });
  } catch {}
}

export function stopSfx(name: SfxName) {
  for (const p of players?.[name] ?? []) {
    if (TEST_BOT_ON && p.playing) console.log(`[BOT] dur ${name}`);
    try {
      p.pause();
    } catch {}
  }
}

// GAZ trial: size follows the released charge (short tap = small "pıt", full
// charge = the long one); never the same variant twice in a row.
let lastFart: SfxName | null = null;
// Zıplama sesi karaktere göre: osuruk yalnız Amca'da (2026-12-15 kullanıcı: "osuruk sadece amcaya özgü").
// Korsan'da papağan; paketi henüz olmayan karakter sessiz zıplar.
let gazKarakter = "amca";
export function setGazKarakter(k: string) {
  gazKarakter = k;
}
export function playFart(charge: number, asiri = false) {
  if (gazKarakter === "korsan") return playSfx(asiri ? "papagan_k" : charge < 0.35 ? "papagan_s" : charge < 0.85 ? "papagan_m" : "papagan_l");
  if (gazKarakter === "cadi") return playSfx(asiri ? "cadi_a" : charge < 0.35 ? "cadi_s" : charge < 0.85 ? "cadi_m" : "cadi_l");
  if (gazKarakter === "mafya") return playSfx(asiri ? "mafya_a" : charge < 0.35 ? "mafya_s" : charge < 0.85 ? "mafya_m" : "mafya_l");
  if (gazKarakter === "disko") return playSfx(asiri ? "disko_a" : charge < 0.35 ? "disko_s" : charge < 0.85 ? "disko_m" : "disko_l");
  if (gazKarakter !== "amca") return; // paketi henüz olmayan karakter sessiz zıplar
  const group: SfxName[] = charge < 0.35 ? ["fart_s1", "fart_s2"] : charge < 0.85 ? ["fart_m1", "fart_m2"] : ["fart_l1", "fart_l2"];
  const choices = group.filter((n) => n !== lastFart);
  const pick = choices[Math.floor(Math.random() * choices.length)] ?? group[0];
  lastFart = pick;
  playSfx(pick);
}

export function stopFart() {
  for (const n of FARTS) stopSfx(n);
}

/** Tam isabet merdiveni: seri = art arda kaçıncı tam isabet (1'den başlar). 8'den sonra tavanda kalır. */
export function playTam(seri: number) {
  if (!TAM_SES_ON || seri < 1) return;
  playSfx(TAM_NOTALAR[Math.min(seri, TAM_NOTALAR.length) - 1]);
}
