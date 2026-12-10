// KÖMÜR AMCA (2026-12-10, kullanıcı: "amca biraz daha kararsın kömür rengine dönsün" → "hepsini yap").
// Yalnız EXPO_PUBLIC_BULUT=1 paketinde. Bulutlu kulede ~2,9 sn kalan Amca'ya ikinci şimşek DOĞRUDAN çarpar:
// kömür rengi gövde (ChargePoses içinde tintColor kopyası), beyaz gözler + bir kırpma, saçtan tüten duman,
// "öhö" ile ağızdan is bulutu, çatıda Amca biçimli is izi; ilk zıplayışta is silkelenip dökülür.
// YALNIZ ÇİZİM/SES: fizik, kamera, çarpışma, puan, rekor, kule üretimi değişmez; oyun bitmez.
import React from "react";
import { View } from "react-native";
import Animated, { SharedValue, useAnimatedStyle } from "react-native-reanimated";
import { NoClipImage as Image } from "./NoClipImage";

export const KOMUR_RENK = "#241b16";
/** Bulutlu kuleye inişten bu kadar ms sonra hâlâ oradaysa ikinci şimşek çarpar (ilk ıska 850 ms; flaş arası ≥ 2000 ms). */
export const KOMUR_VUR_MS = 2900;

// charge-000 poz pikseli (516×1103, ayak pivotu 308,1103); gözler bas.png ölçümü (ai_review_evidence/KOMUR-AMCA-2026-12-10).
const GOZ = { x: 330, y: 226, w: 86, h: 46 };
const GOZ2 = { x: 428, y: 212, w: 26, h: 32 };
const AGIZ = { x: 480, y: 440 };
const DUMAN_KOK: [number, number][] = [[175, 70], [255, 40], [335, 52]];

function kutu(px: SharedValue<number>, py: SharedValue<number>, poseCharge: SharedValue<number>, scale: number, feetCenterOffset: number, feetHalf: number) {
  "worklet";
  const c = Math.max(0, Math.min(1, poseCharge.value));
  const kisalma = Math.round(c * 8) * 26.4; // şarj pozları kısalır (DikenKatman ile aynı)
  return { x: px.value + feetCenterOffset - 308 * scale, y: py.value + feetHalf - 1103 * scale + kisalma * scale };
}

type YuzP = {
  px: SharedValue<number>; py: SharedValue<number>; poseCharge: SharedValue<number>; saat: SharedValue<number>;
  komur: SharedValue<number>; komurAt: SharedValue<number>; duman: SharedValue<number>; tepki?: SharedValue<number>;
  scale: number; feetCenterOffset: number; feetHalf: number;
};

/** Beyaz gözler (kırpma), saçtan tüten duman, "öhö" is bulutu. Amca kutusu (516×1103 poz pikseli) ile birlikte kayar. */
export function KomurYuz({ px, py, poseCharge, saat, komur, komurAt, duman, tepki, scale, feetCenterOffset, feetHalf }: YuzP) {
  const kap = useAnimatedStyle(() => {
    const o = Math.max(komur.value, duman.value);
    if (o <= 0.01) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }, { scale }] };
    const k = kutu(px, py, poseCharge, scale, feetCenterOffset, feetHalf);
    return { opacity: 1, transform: [{ translateX: k.x }, { translateY: k.y }, { scale }] };
  });
  // Gözler: yalnız kömürken ve tepki pozu yokken (tepki pozlarında yüz başka yerde).
  const goz = useAnimatedStyle(() => {
    const t = saat.value - komurAt.value;
    const kirp = t > 520 && t < 640 ? 0.12 : 1; // tek kırpma
    const tk = tepki ? tepki.value : 0;
    // Duruş ve şarj pozlarının Kıvılcım kömür çizimlerinin kendi gözleri var: kod gözleri artık hiç görünmez (tepki pozlarında zaten kapalı).
    const idx = Math.round(Math.max(0, Math.min(1, poseCharge.value)) * 8);
    return { opacity: tk === 0 && idx > 8 ? komur.value : 0, transform: [{ scaleY: kirp }] };
  });
  const ohu = useAnimatedStyle(() => {
    const t = saat.value - komurAt.value - 760;
    if (t < 0 || t > 900 || komur.value < 0.5) return { opacity: 0, transform: [{ translateX: 0 }, { scale: 0.3 }] };
    const u = t / 900;
    return { opacity: 0.85 * (1 - u), transform: [{ translateX: 160 * u }, { scale: 0.5 + 1.6 * u }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 516, height: 1103, transformOrigin: "0% 0%" }, kap]}>
      {DUMAN_KOK.map(([x, y], i) => <Duman key={i} i={i} x={x} y={y} saat={saat} duman={duman} />)}
      <Animated.View style={[{ position: "absolute", left: GOZ.x - GOZ.w / 2, top: GOZ.y - GOZ.h / 2, width: GOZ.w, height: GOZ.h, borderRadius: GOZ.h, backgroundColor: "#fffaf0" }, goz]}>
        <View style={{ position: "absolute", left: GOZ.w * 0.52, top: GOZ.h * 0.28, width: 20, height: 20, borderRadius: 10, backgroundColor: "#120d0a" }} />
      </Animated.View>
      <Animated.View style={[{ position: "absolute", left: GOZ2.x - GOZ2.w / 2, top: GOZ2.y - GOZ2.h / 2, width: GOZ2.w, height: GOZ2.h, borderRadius: GOZ2.w, backgroundColor: "#fffaf0" }, goz]} />
      <Animated.View style={[{ position: "absolute", left: AGIZ.x, top: AGIZ.y - 50, width: 100, height: 100, borderRadius: 50, backgroundColor: "#3a302b" }, ohu]}>
        <View style={{ position: "absolute", left: 40, top: -30, width: 70, height: 70, borderRadius: 35, backgroundColor: "#4a3f39" }} />
      </Animated.View>
    </Animated.View>
  );
}

function Duman({ i, x, y, saat, duman }: { i: number; x: number; y: number; saat: SharedValue<number>; duman: SharedValue<number> }) {
  const s = useAnimatedStyle(() => {
    const d = duman.value;
    if (d <= 0.01) return { opacity: 0 };
    const f = ((saat.value / 1500 + i / 3) % 1 + 1) % 1;
    const sal = Math.sin(saat.value / 300 + i * 2) * 14 * f;
    return { opacity: d * 0.6 * (1 - f) * Math.min(1, f * 6), transform: [{ translateX: sal }, { translateY: -280 * f }, { scale: 0.5 + 1.3 * f }] };
  });
  return <Animated.View style={[{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, backgroundColor: "#8d8580" }, s]} />;
}

const SILK = Array.from({ length: 10 }, (_, k) => {
  const a = (k / 10) * Math.PI * 2 + 0.3;
  return { dx: Math.cos(a), dy: Math.sin(a) * 0.7 + 0.35, r: 7 + (k % 3) * 4 };
});
/** Kalkışta dökülen is (dünya koordinatı, Amca'nın kalkış noktasında kalır, aşağı savrulur). */
export function KomurSilkme({ silkT, silkX, silkY }: { silkT: SharedValue<number>; silkX: SharedValue<number>; silkY: SharedValue<number> }) {
  return <>{SILK.map((q, k) => <SilkTane key={k} q={q} silkT={silkT} silkX={silkX} silkY={silkY} />)}</>;
}
function SilkTane({ q, silkT, silkX, silkY }: { q: (typeof SILK)[number]; silkT: SharedValue<number>; silkX: SharedValue<number>; silkY: SharedValue<number> }) {
  const s = useAnimatedStyle(() => {
    const t = silkT.value;
    if (t <= 0 || t >= 1) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }, { scale: 1 }] };
    const yay = 70 * t;
    const dus = 160 * t * t;
    return {
      opacity: 0.9 * (1 - t),
      transform: [{ translateX: silkX.value + q.dx * yay - q.r }, { translateY: silkY.value + q.dy * yay + dus - q.r }, { scale: 1 + t }],
    };
  });
  return <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: q.r * 2, height: q.r * 2, borderRadius: q.r, backgroundColor: KOMUR_RENK }, s]} />;
}

/** Çatıda Amca biçimli is izi (dünya koordinatı): duruş pozunun kömür renkli kopyası yere yatırılıp basıklaştırılır. */
export function KomurIz({ izX, izY, izOp, kaynak, scale }: { izX: SharedValue<number>; izY: SharedValue<number>; izOp: SharedValue<number>; kaynak: any; scale: number }) {
  const iw = 516 * scale * 0.6, ih = 1103 * scale * 0.6; // poz kutusu (iz gövdeden küçük: sivri çatıdan havaya taşmasın)
  const Lw = ih, Lh = iw * 0.3; // yatırılmış + basık iz kutusu
  const s = useAnimatedStyle(() => {
    if (izOp.value <= 0.01) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }] };
    return { opacity: izOp.value, transform: [{ translateX: izX.value - Lw / 2 }, { translateY: izY.value - Lh * 0.45 }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: Lw, height: Lh }, s]}>
      <View style={{ position: "absolute", left: (Lw - iw) / 2, top: (Lh - ih) / 2, width: iw, height: ih, transform: [{ scaleY: 0.3 }, { rotate: "-90deg" }] }}>
        <Image source={kaynak} tintColor={KOMUR_RENK} resizeMode="stretch" fadeDuration={0} style={{ width: iw, height: ih }} />
      </View>
    </Animated.View>
  );
}
