// Ses deneme modu (2026-12-13, kullanıcı: "oyunda sesleri duymak lazım ... bütün sesleri similatör üzerinde oyunda göster").
// Yalnız EXPO_PUBLIC_SES_DENEME=1 ile derlenen pakette açılır: üstteki panelden yuva + aday seçilir,
// oyun o olayda (iniş, cama çarpma, düşüş, tam isabet) seçili adayı çalar. Aday 0 = oyundaki şimdiki ses.
// shortcut: deneme mp3'leri (assets/sounds/deneme, ~1,6 MB) her pakete girer; kullanıcı seçince bu dosya ve klasör silinir.
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import { setSfxKanca, type SfxName } from "./sfx";

export const SES_DENEME = process.env.EXPO_PUBLIC_SES_DENEME === "1";

type Tur = "tam" | "gaz" | "kisik" | "inis" | "cama" | "dusus";
type Yuva = { ad: string; tur: Tur; adaylar: (number | number[])[] };

export const YUVALAR: Yuva[] = [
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
function kanca(name: SfxName): boolean {
  const y = YUVALAR[secim.yuva];
  if (!y || secim.aday === 0) return false;
  const a = y.adaylar[secim.aday - 1];
  if (y.tur === "tam" && name.startsWith("tam_")) { cal((a as number[])[Number(name.slice(4)) - 1]); return true; }
  // gaz: osuruk yerine papağan; fart_s* kısa, fart_m* orta, fart_l* uzun
  if (y.tur === "gaz" && (name.startsWith("fart_") || /^papagan_[sml]$/.test(name))) { cal((a as number[])["sml".indexOf(name.split("_")[1][0])]); return true; }
  if (y.tur === "kisik" && name === "papagan_k") { cal(a as number); return true; }
  if (y.tur === "inis" && name === "land") { cal(a as number); return true; }
  if (y.tur === "cama" && name === "terlik") { cal(a as number); return true; }
  if (y.tur === "dusus" && (name === "fall" || name === "record")) { cal(a as number, 250); return false; }
  return false;
}

export function sesDenemeBaslat() {
  if (SES_DENEME) setSfxKanca(kanca);
}
