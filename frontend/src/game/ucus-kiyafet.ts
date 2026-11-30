// HAVA-KARE (2026-11-30, kullanıcı 17:00 videosu: "amca hareket etsin kazık gibi zıplamasın", Kıvılcım 2 çağrı onaylı):
// 6 uçuş sayfa karesinin (REACTION_POSES k 12–17) kışlık (bere + atkı) ve gece (gece külahı + terlik) hâlleri.
// scripts/ucus-sayfa-kiyafet-kes.py özgün kareye hizaladı (ai_review_evidence/UCUS-SAYFA-{KIS,PIJAMA}-2026-11-30/).
// Tuval özgünden büyük olabilir: üstten `ust`, soldan `sol` px taşar -> aynı kutuda left = −sol, top = −ust, w×h çizilir.
// Baskınlık (düşüş karelerindeki gibi): pijama > yağmur > kış; kar birikimi ve soğuk burnu uçuşta çizilmez.
import { RAIN_SAYFA_ON } from "./yagmur";

export type SayfaKare = { source: number; ust: number; sol?: number; w?: number; h: number };

export const KIS_SAYFA_ON = true as boolean; // 2026-11-30 kullanıcı: "Evet, bağla"
export const KIS_SAYFA: Record<number, SayfaKare> = {
  12: { source: require("@/assets/characters/kis/amca-sayfa-1-itis-kis.png"), ust: 53, sol: 2, w: 854, h: 1244 },
  13: { source: require("@/assets/characters/kis/amca-sayfa-2-yukselis-kis.png"), ust: 4, sol: 4, w: 823, h: 1228 },
  14: { source: require("@/assets/characters/kis/amca-sayfa-3-suzulme-kis.png"), ust: 3, sol: 0, w: 1030, h: 1166 },
  15: { source: require("@/assets/characters/kis/amca-sayfa-4-dusus-kis.png"), ust: 49, sol: 8, w: 1020, h: 1282 },
  16: { source: require("@/assets/characters/kis/amca-sayfa-5-uzanma-kis.png"), ust: 38, sol: 0, w: 892, h: 1307 },
  17: { source: require("@/assets/characters/kis/amca-sayfa-6-comelme-kis.png"), ust: 78, sol: 78, w: 887, h: 1252 },
};

export const PIJAMA_SAYFA_ON = true as boolean; // 2026-11-30 kullanıcı: "Evet, bağla"
export const PIJAMA_SAYFA: Record<number, SayfaKare> = {
  12: { source: require("@/assets/characters/pijama/amca-sayfa-1-itis-pijama.png"), ust: 20, sol: 0, w: 852, h: 1211 },
  13: { source: require("@/assets/characters/pijama/amca-sayfa-2-yukselis-pijama.png"), ust: 0, sol: 0, w: 819, h: 1224 },
  14: { source: require("@/assets/characters/pijama/amca-sayfa-3-suzulme-pijama.png"), ust: 0, sol: 0, w: 1030, h: 1163 },
  15: { source: require("@/assets/characters/pijama/amca-sayfa-4-dusus-pijama.png"), ust: 3, sol: 0, w: 1004, h: 1236 },
  16: { source: require("@/assets/characters/pijama/amca-sayfa-5-uzanma-pijama.png"), ust: 0, sol: 0, w: 892, h: 1269 },
  17: { source: require("@/assets/characters/pijama/amca-sayfa-6-comelme-pijama.png"), ust: 28, sol: 0, w: 809, h: 1202 },
};

/** Uçuş sayfa karesi (k 12–17) bu kıyafet bileşimiyle çizilebilir mi?
 *  diger = sayfası olmayan kıyafet/efekt (kir, şemsiye, özel gün şapkası); pj/rn/wn = pijama/yağmur/kış değerleri;
 *  pjVar/rnVar/wnVar = o kıyafetin sayfa kareleri bu katmanda var mı. Baskın kıyafetin sayfası yeter. */
export function sayfaGiyimUygun(k: number, outfit: number, diger: number, pj: number, rn: number, wn: number, pjVar: boolean, rnVar: boolean, wnVar: boolean) {
  "worklet";
  if (outfit <= 0.01) return true;
  if (k < 12 || k > 17 || diger > 0.01) return false;
  if (pj > 0.01) return pjVar;
  if (rn > 0.01) return rnVar && RAIN_SAYFA_ON;
  if (wn > 0.01) return wnVar;
  return true; // yalnız kar birikimi: eşofmanlı kare (kar topakları uçuşta çizilmez)
}
