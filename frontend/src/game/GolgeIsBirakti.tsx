// GÖLGE İŞİ BIRAKTI (2026-12-22, kullanıcı: "Gölge ürünü"; 1.0'ın tek yeni kozmetiği, 39,99 TL kalıcı ürün).
// Amca düşerken gölgesi ondan ayrılır, karşı çatıya tek başına iner, orada bekleyen valizini alıp yürür, solarak gider
// (ekran dışına yürüseydi yandaki yüksek çatının içinden geçiyordu).
// Yeni görsel yok: gölge Amca'nın kendi duruş karesinin siyaha boyanmışı, valiz düz şekil. Yalnız ekran katmanı;
// fizik, kamera, puan değişmez. Sonuç kartındaki "gölgem N+1" satırı resmî skora yazılmaz.
import React, { useEffect } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withTiming, Extrapolation, type SharedValue } from "react-native-reanimated";

/** Sahnenin süresi; bitiş kartı bu kadar bekler (terlikte 1700). */
export const GOLGE_KART_MS = 2600;

// Zaman çizelgesi (0..1): görün, zıpla, kon, valizi al, yürü git.
const T_GOR = 0.1, T_ZIPLA = 0.4, T_KON = 0.48, T_AL = 0.58, T_GIT = 0.92;

/** Konumlar dünya biriminde; kamera düşüşten sonra da kaydığı için ekran noktası her karede camX/camY ile hesaplanır. */
export function GolgeIsBirakti({ img, oran, fromX, fromY, toX, toY, boy, W, z, camX, camY }: {
  img: number; oran: number; fromX: number; fromY: number; toX: number; toY: number; boy: number; W: number;
  z: number; camX: SharedValue<number>; camY: SharedValue<number>;
}) {
  const t = useSharedValue(0);
  useEffect(() => { t.value = withTiming(1, { duration: GOLGE_KART_MS, easing: Easing.linear }); }, [t]);
  const gen = boy * oran;
  const vW = gen * 0.55, vH = boy * 0.26;

  const golge = useAnimatedStyle(() => {
    const v = t.value;
    const cx = camX.value, cy = camY.value;
    const fX = (fromX - cx) * z, fY = (fromY - cy) * z, tX = (toX - cx) * z, tY = (toY - cy) * z;
    const u = interpolate(v, [T_GOR, T_ZIPLA], [0, 1], Extrapolation.CLAMP);
    const zipX = fX + (tX - fX) * u;
    const tepe = Math.min(fY, tY) - boy * 0.7;
    // Parabol: iki uç ve tepe noktasından geçer.
    const zipY = (1 - u) * (1 - u) * fY + 2 * (1 - u) * u * tepe + u * u * tY;
    const w = interpolate(v, [T_AL, T_GIT], [0, gen * 1.6], Extrapolation.CLAMP);
    const sallan = v > T_AL ? -Math.abs(Math.sin((v - T_AL) * 40)) * boy * 0.04 : 0;
    const ezil = v > T_ZIPLA && v < T_KON ? 1 - 0.12 * Math.sin(((v - T_ZIPLA) / (T_KON - T_ZIPLA)) * Math.PI) : 1;
    const egil = v > T_KON && v < T_AL ? Math.sin(((v - T_KON) / (T_AL - T_KON)) * Math.PI) * 14 : 0;
    return {
      opacity: interpolate(v, [0, T_GOR, 0.78, T_GIT], [0, 0.62, 0.62, 0], Extrapolation.CLAMP),
      transform: [
        { translateX: zipX + w - gen / 2 },
        { translateY: zipY + sallan - boy * (1 + ezil) / 2 },
        { rotate: `${egil}deg` }, { scaleY: ezil },
      ],
    };
  });
  const valiz = useAnimatedStyle(() => {
    const v = t.value;
    const tX = (toX - camX.value) * z, tY = (toY - camY.value) * z;
    const elde = v >= T_AL;
    const w = interpolate(v, [T_AL, T_GIT], [0, gen * 1.6], Extrapolation.CLAMP);
    const sallan = elde ? -Math.abs(Math.sin((v - T_AL) * 40)) * boy * 0.04 : 0;
    return {
      opacity: interpolate(v, [0.2, 0.34, 0.78, T_GIT], [0, 0.62, 0.62, 0], Extrapolation.CLAMP),
      transform: [
        { translateX: elde ? tX + gen * 0.18 + w : tX + gen * 0.32 },
        { translateY: elde ? tY - boy * 0.42 + sallan : tY - vH },
      ],
    };
  });
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }} testID="golge-sahne">
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: vW, height: vH }, valiz]}>
        <View style={{ position: "absolute", left: vW * 0.32, top: -vH * 0.22, width: vW * 0.36, height: vH * 0.3, borderWidth: 3, borderBottomWidth: 0, borderColor: "#000", borderTopLeftRadius: 6, borderTopRightRadius: 6 }} />
        <View style={{ flex: 1, backgroundColor: "#000", borderRadius: 4 }} />
      </Animated.View>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: gen, height: boy }, golge]}>
        <Image source={img} tintColor="#000" contentFit="contain" style={{ width: gen, height: boy }} transition={0} />
      </Animated.View>
    </View>
  );
}
