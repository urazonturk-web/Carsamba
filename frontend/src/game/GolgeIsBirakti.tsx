// GÖLGE İŞİ BIRAKTI (2026-12-22, kullanıcı: "Gölge ürünü"; 1.0'ın tek yeni kozmetiği, 39,99 TL kalıcı ürün).
// Amca düşerken gölgesi ondan ayrılır, karşı çatıya tek başına iner, orada bekleyen valizini alıp yürür, solarak gider
// (ekran dışına yürüseydi yandaki yüksek çatının içinden geçiyordu). Yalnız ekran katmanı; fizik, kamera, puan değişmez.
// Kartta "gölgem N+1" satırı resmî skora yazılmaz.
// Çizim: Kıvılcım 1 görsel (kullanıcı "kıvılcıma yeniden çizdir" → "Evet, girsin"), scripts/golge-kes.py ile kesildi.
// Kare 1-4 aynı 512×492 kutuda, ayak noktası (256, 480); dosyalar yarı boyut. Ayakta boy 476 kaynak px.
import React, { useEffect } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withTiming, Extrapolation, type SharedValue } from "react-native-reanimated";

/** Sahnenin süresi; bitiş kartı bu kadar bekler (terlikte 1700). */
export const GOLGE_KART_MS = 2600;

const KARELER = [
  require("@/assets/characters/golge/golge-1.png"), // iniş
  require("@/assets/characters/golge/golge-2.png"), // eğilip uzanma
  require("@/assets/characters/golge/golge-3.png"), // valizle duruş
  require("@/assets/characters/golge/golge-4.png"), // yürüyüş adımı (5. kare 4'le neredeyse aynı çıktı, kullanılmadı)
];
const VALIZ = require("@/assets/characters/golge/valiz.png");
/** Ana ekranın ön yüklemesine eklenir (ilk düşüşte çözme olmasın). */
export const GOLGE_ON_YUKLE = [...KARELER, VALIZ];
const KW = 512, KH = 492, PX = 256, PY = 480, BOY_PX = 476;
const VW = 177, VH = 157, VALIZ_ELDE = 0.8; // elde tutulan valiz tek başınakinin ~%80'i
const EL_DX = 120; // eğilen elin ayaktan uzaklığı (kaynak px)

// Zaman çizelgesi (0..1): görün, zıpla, kon, eğil, valizle doğrul, yürü git.
const T_GOR = 0.1, T_ZIPLA = 0.4, T_KON = 0.48, T_AL = 0.58, T_DUR = 0.64, T_GIT = 0.92, ADIM = 0.05;

function kareNo(v: number) {
  "worklet";
  if (v < T_KON) return 0;
  if (v < T_AL) return 1;
  if (v < T_DUR) return 2;
  return Math.floor((v - T_DUR) / ADIM) % 2 === 0 ? 3 : 2;
}

/** Konumlar dünya biriminde; kamera düşüşten sonra da kaydığı için ekran noktası her karede camX/camY ile hesaplanır. */
export function GolgeIsBirakti({ fromX, fromY, toX, toY, boy, z, camX, camY }: {
  fromX: number; fromY: number; toX: number; toY: number; boy: number;
  z: number; camX: SharedValue<number>; camY: SharedValue<number>;
}) {
  const t = useSharedValue(0);
  useEffect(() => { t.value = withTiming(1, { duration: GOLGE_KART_MS, easing: Easing.linear }); }, [t]);
  const sc = boy / BOY_PX; // ekran noktası / kaynak px

  const govde = useAnimatedStyle(() => {
    const v = t.value;
    const cx = camX.value, cy = camY.value;
    const fX = (fromX - cx) * z, fY = (fromY - cy) * z, tX = (toX - cx) * z, tY = (toY - cy) * z;
    const u = interpolate(v, [T_GOR, T_ZIPLA], [0, 1], Extrapolation.CLAMP);
    const tepe = Math.min(fY, tY) - boy * 0.7;
    // Parabol: iki uç ve tepe noktasından geçer.
    const x = fX + (tX - fX) * u + interpolate(v, [T_DUR, T_GIT], [0, boy * 0.9], Extrapolation.CLAMP);
    const y = (1 - u) * (1 - u) * fY + 2 * (1 - u) * u * tepe + u * u * tY;
    const sallan = v > T_DUR ? -Math.abs(Math.sin(((v - T_DUR) / ADIM) * Math.PI)) * boy * 0.03 : 0;
    return {
      opacity: interpolate(v, [0, T_GOR, 0.8, T_GIT], [0, 1, 1, 0], Extrapolation.CLAMP),
      transform: [{ translateX: x - PX * sc }, { translateY: y + sallan - PY * sc }],
    };
  });
  const k0 = useAnimatedStyle(() => ({ opacity: kareNo(t.value) === 0 ? 1 : 0 }));
  const k1 = useAnimatedStyle(() => ({ opacity: kareNo(t.value) === 1 ? 1 : 0 }));
  const k2 = useAnimatedStyle(() => ({ opacity: kareNo(t.value) === 2 ? 1 : 0 }));
  const k3 = useAnimatedStyle(() => ({ opacity: kareNo(t.value) === 3 ? 1 : 0 }));
  const kareStil = [k0, k1, k2, k3];
  const vw = VW * sc * VALIZ_ELDE, vh = VH * sc * VALIZ_ELDE;
  const valiz = useAnimatedStyle(() => {
    const v = t.value;
    const tX = (toX - camX.value) * z, tY = (toY - camY.value) * z;
    return {
      opacity: interpolate(v, [0.2, 0.32, T_AL - 0.01, T_AL], [0, 1, 1, 0], Extrapolation.CLAMP),
      transform: [{ translateX: tX + EL_DX * sc - vw / 2 }, { translateY: tY - vh }],
    };
  });
  const kutu = { position: "absolute" as const, left: 0, top: 0, width: KW * sc, height: KH * sc };
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }} testID="golge-sahne">
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: vw, height: vh }, valiz]}>
        <Image source={VALIZ} contentFit="fill" style={{ width: "100%", height: "100%" }} transition={0} />
      </Animated.View>
      <Animated.View style={[kutu, govde]}>
        {KARELER.map((k, i) => (
          <Animated.View key={i} style={[kutu, kareStil[i]]}>
            <Image source={k} contentFit="fill" style={{ width: "100%", height: "100%" }} transition={0} />
          </Animated.View>
        ))}
      </Animated.View>
    </View>
  );
}
