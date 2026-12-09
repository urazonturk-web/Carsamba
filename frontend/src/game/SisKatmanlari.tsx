// YENİ SİS (2026-12-09, kullanıcı: "Evet, bağla"; plan ai_review_evidence/SIS-KIVILCIM-2026-12-09/BAGLAMA-PLANI.md).
// Kıvılcım çizimi 3 katman (arka/orta/ön), mevsim sürümleri "ayarlı" (yoğunluk normalle aynı).
// YALNIZ ÇİZİM: fizik, kamera, çarpışma, puan, kule üretimi değişmez. Görünme/kaybolma fenerOp ile (17–20. kuleler).
// Dünya kapsayıcısının içinde (kamera ölçeği s) kuleler ile Amca arasında çizilir: Amca sisin önünde kalır.
// Maske kütüphanesi yok: sıradaki çatı, katmanlar o çatının yüksekliğine bağlanarak okunur tutulur (yoğun kısım
// çatı yüzeyinin altında); "nefes" basılı tutarken ön/orta katmanın incelip hafif kayması ile yapılır.
import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, { Easing, SharedValue, useAnimatedReaction, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { NoClipImage as Image } from "./NoClipImage";

export const SIS_YENI_ON = true as boolean;

const SIS = {
  normal: [require("@/assets/environment/sis/sis-arka-normal.png"), require("@/assets/environment/sis/sis-orta-normal.png"), require("@/assets/environment/sis/sis-on-normal.png")],
  kis: [require("@/assets/environment/sis/sis-arka-kis.png"), require("@/assets/environment/sis/sis-orta-kis.png"), require("@/assets/environment/sis/sis-on-kis.png")],
  kar: [require("@/assets/environment/sis/sis-arka-kar.png"), require("@/assets/environment/sis/sis-orta-kar.png"), require("@/assets/environment/sis/sis-on-kar.png")],
  sonbahar: [require("@/assets/environment/sis/sis-arka-sonbahar.png"), require("@/assets/environment/sis/sis-orta-sonbahar.png"), require("@/assets/environment/sis/sis-on-sonbahar.png")],
  yagmur: [require("@/assets/environment/sis/sis-arka-yagmur.png"), require("@/assets/environment/sis/sis-orta-yagmur.png"), require("@/assets/environment/sis/sis-on-yagmur.png")],
} as const;
export type SisMevsim = keyof typeof SIS;

// Ekran ölçüleri (W, H oranı) — maket (kivilcim-sis-maket.mp4) ile aynı yerleşim.
// gen: döşeme genişliği / W; boy: katman yüksekliği / H; dy: sıradaki çatı yüzeyine göre katman merkezi / H
// (+ aşağı); hiz: pt/sn; op: en yüksek opaklık; nefes: tam şarjda opaklık düşüşü.
// par: kamera ile kayma oranı (SIS-DUNYA 2026-12-09, kullanıcı: "ekranda kalmış bir tabaka gibi"): sis dünyayla
// birlikte kayar; uzak katman yavaş (0,35), ön katman kulelerden biraz hızlı (1,15) → derinlik.
const KATMAN = [
  // SIS-YOGUN (2026-12-09, kullanıcı: "Daha yoğun olsun"): boylar büyüdü, ön tül koyulaştı,
  // kulelerin önüne çatı hizasının altında ikinci bir küme katmanı (k=3, orta görseli) eklendi.
  { img: 0, gen: 2.0, boy: 0.36, dy: -0.2, hiz: 7, op: 1.0, nefes: 0.3, par: 0.35 },
  { img: 1, gen: 1.8, boy: 0.34, dy: 0.06, hiz: 12, op: 1.0, nefes: 0.55, par: 0.9 },
  { img: 2, gen: 1.6, boy: 0.32, dy: 0.27, hiz: 20, op: 0.9, nefes: 0.65, par: 1.15 },
  { img: 1, gen: 2.3, boy: 0.30, dy: 0.17, hiz: 9, op: 0.9, nefes: 0.6, par: 1.0 },
] as const;

function hedefCati(list: any[], id: number) {
  "worklet";
  for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return undefined;
}

type P = {
  W: number; H: number; s: number; mevsim: SisMevsim;
  camX: SharedValue<number>; camY: SharedValue<number>; op: SharedValue<number>;
  platforms: SharedValue<any[]>; standingId: SharedValue<number>;
  charge: SharedValue<number>; phase: SharedValue<number>; chargingPhase: number;
  /** Hangi katmanlar çizilsin (0 arka, 1 orta, 2 ön tül, 3 ön küme). SIS-DERINLIK: arka+orta kulelerin arkasında, ön kulelerin önünde. */
  katmanlar: number[];
};

function Katman({ k, p, cY, nefes, ilerle }: { k: number; p: P; cY: SharedValue<number>; nefes: SharedValue<number>; ilerle: SharedValue<number> }) {
  const L = KATMAN[k];
  const tw = (L.gen * p.W) / p.s; // dünya birimi (döşeme)
  const th = (L.boy * p.H) / p.s;
  const stil = useAnimatedStyle(() => {
    const o = p.op.value;
    if (o < 0.005) return { opacity: 0, transform: [{ translateX: -999999 }, { translateY: -999999 }] };
    const ch = p.phase.value === p.chargingPhase ? Math.max(0, Math.min(1, p.charge.value)) : 0;
    const tws = L.gen * p.W; // ekran pt
    const offS = (((p.camX.value * p.s * L.par + ilerle.value * tws + k * 211) % tws) + tws) % tws;
    const off = offS / p.s; // dünya birimi
    const itme = (ch * 40) / p.s; // nefes: ön/orta katman hafif sağa itilir
    const x = p.camX.value - off + (k > 0 ? itme : 0);
    const y = cY.value + (L.dy * p.H) / p.s - th / 2 + (Math.sin(nefes.value * Math.PI * 2 + k) * 8) / p.s;
    const br = 0.88 + 0.12 * Math.sin(nefes.value * Math.PI * 2 + k);
    return { opacity: o * L.op * br * (1 - L.nefes * ch), transform: [{ translateX: x }, { translateY: y }] };
  });
  const src = SIS[p.mevsim][L.img];
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: tw * 2, height: th, flexDirection: "row" }, stil]}>
      <Image source={src} style={{ width: tw, height: th }} resizeMode="stretch" fadeDuration={0} />
      <Image source={src} style={{ width: tw, height: th }} resizeMode="stretch" fadeDuration={0} />
    </Animated.View>
  );
}

export function SisKatmanlari(p: P) {
  // Katmanların dikey dayanağı: sıradaki çatının üst yüzeyi (yumuşak geçiş).
  const cY = useSharedValue(0);
  const ilk = useSharedValue(1);
  useAnimatedReaction(
    () => hedefCati(p.platforms.value, p.standingId.value + 1)?.topY ?? hedefCati(p.platforms.value, p.standingId.value)?.topY ?? 0,
    (y) => {
      if (ilk.value || p.op.value < 0.01) { cY.value = y; ilk.value = 0; return; }
      cY.value = withTiming(y, { duration: 2600, easing: Easing.inOut(Easing.sin) }); // yavaş: sis çatıdan çatıya zıplamasın
    },
  );
  const nefes = useSharedValue(0);
  const i0 = useSharedValue(0), i1 = useSharedValue(0), i2 = useSharedValue(0), i3 = useSharedValue(0);
  useEffect(() => {
    nefes.value = withRepeat(withTiming(1, { duration: 10000, easing: Easing.linear }), -1, false);
    [i0, i1, i2, i3].forEach((v, k) => {
      const L = KATMAN[k];
      v.value = withRepeat(withTiming(1, { duration: ((L.gen * p.W) / L.hiz) * 1000, easing: Easing.linear }), -1, false);
    });
  }, []);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0 }}>
      {p.katmanlar.includes(0) && <Katman k={0} p={p} cY={cY} nefes={nefes} ilerle={i0} />}
      {p.katmanlar.includes(1) && <Katman k={1} p={p} cY={cY} nefes={nefes} ilerle={i1} />}
      {p.katmanlar.includes(3) && <Katman k={3} p={p} cY={cY} nefes={nefes} ilerle={i3} />}
      {p.katmanlar.includes(2) && <Katman k={2} p={p} cY={cY} nefes={nefes} ilerle={i2} />}
    </View>
  );
}
