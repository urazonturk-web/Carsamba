// Ses deneme modu (2026-12-13, kullanıcı: "oyunda sesleri duymak lazım ... bütün sesleri similatör üzerinde oyunda göster").
// Yalnız EXPO_PUBLIC_SES_DENEME=1 ile derlenen pakette açılır: üstteki panelden yuva + aday seçilir,
// oyun o olayda (iniş, cama çarpma, düşüş, tam isabet) seçili adayı çalar. Aday 0 = oyundaki şimdiki ses.
// shortcut: deneme mp3'leri (assets/sounds/deneme, ~1,6 MB) her pakete girer; kullanıcı seçince bu dosya ve klasör silinir.
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import { setSfxKanca } from "./sfx";

export const SES_DENEME = process.env.EXPO_PUBLIC_SES_DENEME === "1";

type Tur = "tam" | "gaz" | "kisik" | "inis" | "cama" | "dusus" | "kzipla" | "kasiri";
type Yuva = { ad: string; tur: Tur; adaylar: (number | number[])[]; k?: string };

export const YUVALAR: Yuva[] = [
  // 4. tur (2026-12-16): Mafya patron sesi, Dansçı aşırı basış çığlığı.
  { ad: "Mafya: patron kıkırtısı (zıplama)", tur: "kzipla", k: "mafya", adaylar: [[require("@/assets/sounds/deneme/mafya-patron-zipla-1-s.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-1-m.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/mafya-patron-zipla-2-s.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-2-m.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/mafya-patron-zipla-3-s.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-3-m.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/mafya-patron-zipla-4-s.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-4-m.mp3"), require("@/assets/sounds/deneme/mafya-patron-zipla-4-l.mp3")]] },
  { ad: "Mafya: şaşkın bağırış + öksürük (aşırı basış)", tur: "kasiri", k: "mafya", adaylar: [require("@/assets/sounds/deneme/mafya-patron-asiri-1.mp3"), require("@/assets/sounds/deneme/mafya-patron-asiri-2.mp3"), require("@/assets/sounds/deneme/mafya-patron-asiri-3.mp3"), require("@/assets/sounds/deneme/mafya-patron-asiri-4.mp3")] },
  { ad: "Dansçı: falsetto çığlık (aşırı basış)", tur: "kasiri", k: "disko", adaylar: [require("@/assets/sounds/deneme/disko-cigl-asiri-1.mp3"), require("@/assets/sounds/deneme/disko-cigl-asiri-2.mp3"), require("@/assets/sounds/deneme/disko-cigl-asiri-3.mp3"), require("@/assets/sounds/deneme/disko-cigl-asiri-4.mp3")] },
  // 3. tur (2026-12-15, kullanıcı yönü: "Ağızdan karakter sesi"): sözsüz karakter sesi; eski eşya sesleri aşağıda kalır.
  { ad: "Mafya: homurtu (zıplama)", tur: "kzipla", k: "mafya", adaylar: [[require("@/assets/sounds/deneme/mafya-agiz-zipla-1-s.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-1-m.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/mafya-agiz-zipla-2-s.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-2-m.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/mafya-agiz-zipla-3-s.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-3-m.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/mafya-agiz-zipla-4-s.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-4-m.mp3"), require("@/assets/sounds/deneme/mafya-agiz-zipla-4-l.mp3")]] },
  { ad: "Mafya: zorlanıp bağırır (aşırı basış)", tur: "kasiri", k: "mafya", adaylar: [require("@/assets/sounds/deneme/mafya-agiz-asiri-1.mp3"), require("@/assets/sounds/deneme/mafya-agiz-asiri-2.mp3"), require("@/assets/sounds/deneme/mafya-agiz-asiri-3.mp3"), require("@/assets/sounds/deneme/mafya-agiz-asiri-4.mp3")] },
  { ad: "Cadı: kıkırtı (zıplama)", tur: "kzipla", k: "cadi", adaylar: [[require("@/assets/sounds/deneme/cadi-agiz-zipla-1-s.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-1-m.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/cadi-agiz-zipla-2-s.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-2-m.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/cadi-agiz-zipla-3-s.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-3-m.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/cadi-agiz-zipla-4-s.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-4-m.mp3"), require("@/assets/sounds/deneme/cadi-agiz-zipla-4-l.mp3")]] },
  { ad: "Cadı: kahkaha + çığlık (aşırı basış)", tur: "kasiri", k: "cadi", adaylar: [require("@/assets/sounds/deneme/cadi-agiz-asiri-1.mp3"), require("@/assets/sounds/deneme/cadi-agiz-asiri-2.mp3"), require("@/assets/sounds/deneme/cadi-agiz-asiri-3.mp3"), require("@/assets/sounds/deneme/cadi-agiz-asiri-4.mp3")] },
  { ad: "Dansçı: vuu! (zıplama)", tur: "kzipla", k: "disko", adaylar: [[require("@/assets/sounds/deneme/disko-agiz-zipla-1-s.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-1-m.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/disko-agiz-zipla-2-s.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-2-m.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/disko-agiz-zipla-3-s.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-3-m.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/disko-agiz-zipla-4-s.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-4-m.mp3"), require("@/assets/sounds/deneme/disko-agiz-zipla-4-l.mp3")]] },
  { ad: "Dansçı: vuu-hu + panik (aşırı basış)", tur: "kasiri", k: "disko", adaylar: [require("@/assets/sounds/deneme/disko-agiz-asiri-1.mp3"), require("@/assets/sounds/deneme/disko-agiz-asiri-2.mp3"), require("@/assets/sounds/deneme/disko-agiz-asiri-3.mp3"), require("@/assets/sounds/deneme/disko-agiz-asiri-4.mp3")] },
  { ad: "Mafya: kelepçe zinciri (zıplama)", tur: "kzipla", k: "mafya", adaylar: [[require("@/assets/sounds/deneme/mafya-zipla-1-s.mp3"), require("@/assets/sounds/deneme/mafya-zipla-1-m.mp3"), require("@/assets/sounds/deneme/mafya-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/mafya-zipla-2-s.mp3"), require("@/assets/sounds/deneme/mafya-zipla-2-m.mp3"), require("@/assets/sounds/deneme/mafya-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/mafya-zipla-3-s.mp3"), require("@/assets/sounds/deneme/mafya-zipla-3-m.mp3"), require("@/assets/sounds/deneme/mafya-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/mafya-zipla-4-s.mp3"), require("@/assets/sounds/deneme/mafya-zipla-4-m.mp3"), require("@/assets/sounds/deneme/mafya-zipla-4-l.mp3")]] },
  { ad: "Mafya: çanta patlar (aşırı basış)", tur: "kasiri", k: "mafya", adaylar: [require("@/assets/sounds/deneme/mafya-asiri-1.mp3"), require("@/assets/sounds/deneme/mafya-asiri-2.mp3"), require("@/assets/sounds/deneme/mafya-asiri-3.mp3"), require("@/assets/sounds/deneme/mafya-asiri-4.mp3")] },
  { ad: "Cadı: süpürge hışırtısı (zıplama)", tur: "kzipla", k: "cadi", adaylar: [[require("@/assets/sounds/deneme/cadi-zipla-1-s.mp3"), require("@/assets/sounds/deneme/cadi-zipla-1-m.mp3"), require("@/assets/sounds/deneme/cadi-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/cadi-zipla-2-s.mp3"), require("@/assets/sounds/deneme/cadi-zipla-2-m.mp3"), require("@/assets/sounds/deneme/cadi-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/cadi-zipla-3-s.mp3"), require("@/assets/sounds/deneme/cadi-zipla-3-m.mp3"), require("@/assets/sounds/deneme/cadi-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/cadi-zipla-4-s.mp3"), require("@/assets/sounds/deneme/cadi-zipla-4-m.mp3"), require("@/assets/sounds/deneme/cadi-zipla-4-l.mp3")]] },
  { ad: "Cadı: çalı tutuşur (aşırı basış)", tur: "kasiri", k: "cadi", adaylar: [require("@/assets/sounds/deneme/cadi-asiri-1.mp3"), require("@/assets/sounds/deneme/cadi-asiri-2.mp3"), require("@/assets/sounds/deneme/cadi-asiri-3.mp3"), require("@/assets/sounds/deneme/cadi-asiri-4.mp3")] },
  { ad: "Dansçı: plak cızırtısı (zıplama)", tur: "kzipla", k: "disko", adaylar: [[require("@/assets/sounds/deneme/disko-zipla-1-s.mp3"), require("@/assets/sounds/deneme/disko-zipla-1-m.mp3"), require("@/assets/sounds/deneme/disko-zipla-1-l.mp3")], [require("@/assets/sounds/deneme/disko-zipla-2-s.mp3"), require("@/assets/sounds/deneme/disko-zipla-2-m.mp3"), require("@/assets/sounds/deneme/disko-zipla-2-l.mp3")], [require("@/assets/sounds/deneme/disko-zipla-3-s.mp3"), require("@/assets/sounds/deneme/disko-zipla-3-m.mp3"), require("@/assets/sounds/deneme/disko-zipla-3-l.mp3")], [require("@/assets/sounds/deneme/disko-zipla-4-s.mp3"), require("@/assets/sounds/deneme/disko-zipla-4-m.mp3"), require("@/assets/sounds/deneme/disko-zipla-4-l.mp3")]] },
  { ad: "Dansçı: net plak cızırtısı (zıplama)", tur: "kzipla", k: "disko", adaylar: [[require("@/assets/sounds/deneme/disko-plak2-1-s.mp3"), require("@/assets/sounds/deneme/disko-plak2-1-m.mp3"), require("@/assets/sounds/deneme/disko-plak2-1-l.mp3")], [require("@/assets/sounds/deneme/disko-plak2-2-s.mp3"), require("@/assets/sounds/deneme/disko-plak2-2-m.mp3"), require("@/assets/sounds/deneme/disko-plak2-2-l.mp3")], [require("@/assets/sounds/deneme/disko-plak2-3-s.mp3"), require("@/assets/sounds/deneme/disko-plak2-3-m.mp3"), require("@/assets/sounds/deneme/disko-plak2-3-l.mp3")], [require("@/assets/sounds/deneme/disko-plak2-4-s.mp3"), require("@/assets/sounds/deneme/disko-plak2-4-m.mp3"), require("@/assets/sounds/deneme/disko-plak2-4-l.mp3")]] },
  { ad: "Dansçı: topuk + pul parıltısı (zıplama)", tur: "kzipla", k: "disko", adaylar: [[require("@/assets/sounds/deneme/disko-topuk-1-s.mp3"), require("@/assets/sounds/deneme/disko-topuk-1-m.mp3"), require("@/assets/sounds/deneme/disko-topuk-1-l.mp3")], [require("@/assets/sounds/deneme/disko-topuk-2-s.mp3"), require("@/assets/sounds/deneme/disko-topuk-2-m.mp3"), require("@/assets/sounds/deneme/disko-topuk-2-l.mp3")], [require("@/assets/sounds/deneme/disko-topuk-3-s.mp3"), require("@/assets/sounds/deneme/disko-topuk-3-m.mp3"), require("@/assets/sounds/deneme/disko-topuk-3-l.mp3")], [require("@/assets/sounds/deneme/disko-topuk-4-s.mp3"), require("@/assets/sounds/deneme/disko-topuk-4-m.mp3"), require("@/assets/sounds/deneme/disko-topuk-4-l.mp3")]] },
  { ad: "Dansçı: peruk uçar (aşırı basış)", tur: "kasiri", k: "disko", adaylar: [require("@/assets/sounds/deneme/disko-asiri-1.mp3"), require("@/assets/sounds/deneme/disko-asiri-2.mp3"), require("@/assets/sounds/deneme/disko-asiri-3.mp3"), require("@/assets/sounds/deneme/disko-asiri-4.mp3")] },
  { ad: "Tam isabet", tur: "tam", adaylar: [
      [require("@/assets/sounds/deneme/tam-a1-1.mp3"), require("@/assets/sounds/deneme/tam-a1-2.mp3"), require("@/assets/sounds/deneme/tam-a1-3.mp3"), require("@/assets/sounds/deneme/tam-a1-4.mp3"), require("@/assets/sounds/deneme/tam-a1-5.mp3"), require("@/assets/sounds/deneme/tam-a1-6.mp3"), require("@/assets/sounds/deneme/tam-a1-7.mp3"), require("@/assets/sounds/deneme/tam-a1-8.mp3")],
      [require("@/assets/sounds/deneme/tam-a2-1.mp3"), require("@/assets/sounds/deneme/tam-a2-2.mp3"), require("@/assets/sounds/deneme/tam-a2-3.mp3"), require("@/assets/sounds/deneme/tam-a2-4.mp3"), require("@/assets/sounds/deneme/tam-a2-5.mp3"), require("@/assets/sounds/deneme/tam-a2-6.mp3"), require("@/assets/sounds/deneme/tam-a2-7.mp3"), require("@/assets/sounds/deneme/tam-a2-8.mp3")],
      [require("@/assets/sounds/deneme/tam-a3-1.mp3"), require("@/assets/sounds/deneme/tam-a3-2.mp3"), require("@/assets/sounds/deneme/tam-a3-3.mp3"), require("@/assets/sounds/deneme/tam-a3-4.mp3"), require("@/assets/sounds/deneme/tam-a3-5.mp3"), require("@/assets/sounds/deneme/tam-a3-6.mp3"), require("@/assets/sounds/deneme/tam-a3-7.mp3"), require("@/assets/sounds/deneme/tam-a3-8.mp3")],
      [require("@/assets/sounds/deneme/tam-a4-1.mp3"), require("@/assets/sounds/deneme/tam-a4-2.mp3"), require("@/assets/sounds/deneme/tam-a4-3.mp3"), require("@/assets/sounds/deneme/tam-a4-4.mp3"), require("@/assets/sounds/deneme/tam-a4-5.mp3"), require("@/assets/sounds/deneme/tam-a4-6.mp3"), require("@/assets/sounds/deneme/tam-a4-7.mp3"), require("@/assets/sounds/deneme/tam-a4-8.mp3")],
      [require("@/assets/sounds/deneme/tam-a5-1.mp3"), require("@/assets/sounds/deneme/tam-a5-2.mp3"), require("@/assets/sounds/deneme/tam-a5-3.mp3"), require("@/assets/sounds/deneme/tam-a5-4.mp3"), require("@/assets/sounds/deneme/tam-a5-5.mp3"), require("@/assets/sounds/deneme/tam-a5-6.mp3"), require("@/assets/sounds/deneme/tam-a5-7.mp3"), require("@/assets/sounds/deneme/tam-a5-8.mp3")],
    ] },
  { ad: "Papağan çığlığı (zıplama)", tur: "gaz", adaylar: [
      [require("@/assets/sounds/deneme/korsan-papagan-kisa-1.mp3"), require("@/assets/sounds/deneme/korsan-papagan-orta-1.mp3"), require("@/assets/sounds/deneme/korsan-papagan-uzun-1.mp3")],
      [require("@/assets/sounds/deneme/korsan-papagan-kisa-2.mp3"), require("@/assets/sounds/deneme/korsan-papagan-orta-2.mp3"), require("@/assets/sounds/deneme/korsan-papagan-uzun-2.mp3")],
      [require("@/assets/sounds/deneme/korsan-papagan-kisa-3.mp3"), require("@/assets/sounds/deneme/korsan-papagan-orta-3.mp3"), require("@/assets/sounds/deneme/korsan-papagan-uzun-3.mp3")],
      [require("@/assets/sounds/deneme/korsan-papagan-kisa-4.mp3"), require("@/assets/sounds/deneme/korsan-papagan-orta-4.mp3"), require("@/assets/sounds/deneme/korsan-papagan-uzun-4.mp3")],
    ] },
  { ad: "Papağan sesi kısılır (aşırı basış)", tur: "kisik", adaylar: [require("@/assets/sounds/deneme/korsan-papagan-kisik-1.mp3"), require("@/assets/sounds/deneme/korsan-papagan-kisik-2.mp3"), require("@/assets/sounds/deneme/korsan-papagan-kisik-3.mp3"), require("@/assets/sounds/deneme/korsan-papagan-kisik-4.mp3")] },
  { ad: "Altın sikkeler", tur: "inis", adaylar: [require("@/assets/sounds/deneme/korsan-altin-1.mp3"), require("@/assets/sounds/deneme/korsan-altin-2.mp3"), require("@/assets/sounds/deneme/korsan-altin-3.mp3"), require("@/assets/sounds/deneme/korsan-altin-4.mp3")] },
  { ad: "Gemi tahtası", tur: "inis", adaylar: [require("@/assets/sounds/deneme/korsan-gemi-1.mp3"), require("@/assets/sounds/deneme/korsan-gemi-2.mp3"), require("@/assets/sounds/deneme/korsan-gemi-3.mp3"), require("@/assets/sounds/deneme/korsan-gemi-4.mp3")] },
  { ad: "Kanca", tur: "inis", adaylar: [require("@/assets/sounds/deneme/korsan-kanca-1.mp3"), require("@/assets/sounds/deneme/korsan-kanca-2.mp3"), require("@/assets/sounds/deneme/korsan-kanca-3.mp3"), require("@/assets/sounds/deneme/korsan-kanca-4.mp3")] },
  { ad: "Dürbün", tur: "dusus", adaylar: [require("@/assets/sounds/deneme/korsan-durbun-1.mp3"), require("@/assets/sounds/deneme/korsan-durbun-2.mp3"), require("@/assets/sounds/deneme/korsan-durbun-3.mp3"), require("@/assets/sounds/deneme/korsan-durbun-4.mp3")] },
  { ad: "Rom şişesi", tur: "cama", adaylar: [require("@/assets/sounds/deneme/korsan-rom-1.mp3"), require("@/assets/sounds/deneme/korsan-rom-2.mp3"), require("@/assets/sounds/deneme/korsan-rom-3.mp3"), require("@/assets/sounds/deneme/korsan-rom-4.mp3")] },
  { ad: "Gemi çanı", tur: "cama", adaylar: [require("@/assets/sounds/deneme/korsan-can-1.mp3"), require("@/assets/sounds/deneme/korsan-can-2.mp3"), require("@/assets/sounds/deneme/korsan-can-3.mp3"), require("@/assets/sounds/deneme/korsan-can-4.mp3")] },
  { ad: "Çapa zinciri", tur: "dusus", adaylar: [require("@/assets/sounds/deneme/korsan-zincir-1.mp3"), require("@/assets/sounds/deneme/korsan-zincir-2.mp3"), require("@/assets/sounds/deneme/korsan-zincir-3.mp3"), require("@/assets/sounds/deneme/korsan-zincir-4.mp3")] },
];

export const secim = { yuva: 0, aday: 1, oto: true };
const cache = new Map<number, AudioPlayer>();

function cal(src: number, gecikme = 0) {
  let p = cache.get(src);
  if (!p) {
    try { p = createAudioPlayer(src, { keepAudioSessionActive: true }); p.volume = 0.7; cache.set(src, p); } catch { return; }
  }
  const oyna = () => { try { if (p!.playing) p!.pause(); p!.seekTo(0).then(() => p!.play()).catch(() => p!.play()); } catch {} };
  gecikme ? setTimeout(oyna, gecikme) : oyna();
}

/** true dönerse oyunun kendi sesi çalmaz. */
function kanca(name: string): boolean {
  const y = YUVALAR[secim.yuva];
  if (!y || secim.aday === 0) return false;
  const a = y.adaylar[secim.aday - 1];
  if (y.tur === "tam" && name.startsWith("tam_")) { cal((a as number[])[Number(name.slice(4)) - 1]); return true; }
  // gaz: osuruk yerine papağan; fart_s* kısa, fart_m* orta, fart_l* uzun
  if (y.tur === "gaz" && (name.startsWith("fart_") || /^papagan_[sml]$/.test(name))) { cal((a as number[])["sml".indexOf(name.split("_")[1][0])]); return true; }
  // karakter paketi (Mafya/Cadı/Dansçı): sfx.ts playFart "gaz_s|m|l|a" adını gönderir; hangi karakterle oynanırsa oynansın çalar
  if (y.tur === "kzipla" && /^gaz_[sml]$/.test(name)) { cal((a as number[])["sml".indexOf(name.slice(-1))]); return true; }
  if (y.tur === "kasiri" && name === "gaz_a") { cal(a as number); return true; }
  if (y.tur === "kisik" && name === "papagan_k") { cal(a as number); return true; }
  if (y.tur === "inis" && name === "land") { cal(a as number); return true; }
  if (y.tur === "cama" && name === "terlik") { cal(a as number); return true; }
  if (y.tur === "dusus" && (name === "fall" || name === "record")) { cal(a as number, 250); return false; }
  return false;
}

export function sesDenemeBaslat() {
  if (SES_DENEME) setSfxKanca(kanca);
}
