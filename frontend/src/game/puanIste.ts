// PUAN İSTE (2026-12-12, kullanıcı: "Evet, ekle"). Kaynak: reports/Oyun pazarlaması ve oyun içi satış.md,
// "Lansman öncesi" 8. madde: puan penceresi yeni rekordan sonra çıksın.
// Kural: Apple'ın kendi penceresi (AppStore.requestReview). Apple yılda en çok 3 kez gösterir ve TestFlight'ta göstermez.
// Biz ayrıca sınırlıyoruz: ilk oyunlarda sormayız (oyuncu henüz oyunu tanımıyor) ve iki istek arasında en az 120 gün bekleriz.
// Yalnız serbest modda, oyuncunun kendi rekorunu kırdığı oyun sonunda; sonuç ekranı otursun diye kısa gecikmeyle.
import { storage } from "@/src/utils/storage";
import * as GameCenter from "../../modules/byzantion-gamecenter/src";

const OYUN_KEY = "puan.oyunSayisi";
const SON_KEY = "puan.sonIstek";
// EXPO_PUBLIC_PUAN_TEST=1 yalnız simülatör kanıtı içindir (ilk rekorda sorar); TestFlight/Release paketinde tanımsız.
export const PUAN_EN_AZ_OYUN = process.env.EXPO_PUBLIC_PUAN_TEST === "1" ? 1 : 8;
export const PUAN_ARALIK_GUN = 120;
const GECIKME_MS = 1600;

/** Saf karar: verilen durumda puan istenir mi? (Test edilebilir; depolama yok.) */
export function puanIstensinMi(oyunSayisi: number, yeniRekor: boolean, sonIstekMs: number, simdiMs: number): boolean {
  if (!yeniRekor) return false;
  if (oyunSayisi < PUAN_EN_AZ_OYUN) return false;
  if (sonIstekMs > 0 && simdiMs - sonIstekMs < PUAN_ARALIK_GUN * 86_400_000) return false;
  return true;
}

/** Her oyun sonunda bir kez çağrılır. Oyunu sayar; koşul tutarsa Apple'ın puan penceresini ister. */
/** `halaSonucta`: gecikme bitince oyuncu hâlâ sonuç ekranındaysa true; yeni oyuna geçtiyse oyunun ortasında sorulmaz. */
export async function oyunBittiPuan(yeniRekor: boolean, halaSonucta: () => boolean = () => true): Promise<boolean> {
  const oyun = ((await storage.getItem(OYUN_KEY, 0)) as number) + 1;
  await storage.setItem(OYUN_KEY, oyun);
  const son = (await storage.getItem(SON_KEY, 0)) as number;
  const simdi = Date.now();
  if (!puanIstensinMi(oyun, yeniRekor, son, simdi)) return false;
  await new Promise((r) => setTimeout(r, GECIKME_MS));
  if (!halaSonucta()) return false; // bir sonraki rekorda yine denenir
  await storage.setItem(SON_KEY, simdi);
  return GameCenter.requestReview();
}
