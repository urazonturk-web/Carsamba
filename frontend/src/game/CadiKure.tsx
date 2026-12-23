// CADI düşüş sahnesi (BUYU-KODES 2026-12-23, kullanıcı: "mavi ekrandan vazgeçip cadıya özgü bir büyüleme şekline çevirelim").
// Süpürge ekrana çarpınca telefon Cadı'nın kristal küresine döner; Cadı dışarıdan yüzünü cama dayar. Yazı yok.
// Yalnız ekran katmanı; fizik/kamera/puan değişmez. Çizim: Kıvılcım, kullanıcı kabulü "Evet, girsin"; scripts/buyu-kodes-kes.py.
import React, { useEffect } from "react";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_UCUS_MS } from "./TerlikFirlat";

/** Bitiş kartı Cadı'da bu kadar bekler (terlikte 1700). */
export const KURE_KART_MS = 2700;
export const KURE_YUZ = require("@/assets/characters/cadi/cadi-kure-yuz.webp");
const CAM = require("@/assets/characters/cadi/cadi-kure-cam.webp");
export const KURE_ON_YUKLE = [KURE_YUZ, CAM];

const YUZ_GEL = TERLIK_UCUS_MS + 280; // süpürge düşmeye başlarken
const YUZ_MS = 300;

/** `kapan`: bitiş kartı açıldı, küre söner (süpürge düşüş kesinleşmeden de fırlayabildiği için süreye değil karta bağlı). */
export function CadiKure({ W, H, kapan }: { W: number; H: number; kapan: boolean }) {
  const kure = useSharedValue(0);
  const yuz = useSharedValue(0);
  const ez = useSharedValue(0); // cama değince ezilme
  const kay = useSharedValue(0); // yüz camda ağır ağır kayar
  const son = useSharedValue(1);
  useEffect(() => {
    kure.value = withDelay(TERLIK_UCUS_MS, withTiming(1, { duration: 350, easing: Easing.out(Easing.cubic) }));
    yuz.value = withDelay(YUZ_GEL, withTiming(1, { duration: YUZ_MS, easing: Easing.out(Easing.back(1.4)) }));
    ez.value = withDelay(YUZ_GEL + YUZ_MS - 80, withSequence(withTiming(1, { duration: 80 }), withTiming(0, { duration: 260, easing: Easing.out(Easing.quad) })));
    kay.value = withDelay(YUZ_GEL + 700, withTiming(1, { duration: 1400, easing: Easing.linear }));
  }, [kure, yuz, ez, kay]);
  useEffect(() => { if (kapan) son.value = withTiming(0, { duration: 250 }); }, [kapan, son]);

  const en = Math.min(W * 1.02, H * 0.52), boy = en * 1.5;
  const sonStil = useAnimatedStyle(() => ({ opacity: son.value }));
  const kureStil = useAnimatedStyle(() => ({ opacity: kure.value }));
  const morStil = useAnimatedStyle(() => ({ opacity: kure.value * 0.5 }));
  const yuzStil = useAnimatedStyle(() => {
    const s = 0.62 + 0.38 * yuz.value;
    return {
      opacity: Math.min(1, yuz.value * 2),
      transform: [{ translateY: (1 - yuz.value) * H * 0.08 + kay.value * H * 0.012 }, { scaleX: s * (1 + 0.05 * ez.value) }, { scaleY: s * (1 - 0.05 * ez.value) }],
    };
  });
  const tam = { position: "absolute" as const, left: 0, top: 0, width: W, height: H };
  return (
    <Animated.View pointerEvents="none" testID="cadi-kure" style={[tam, { zIndex: 97 }, sonStil]}>
      <Animated.View style={[tam, { backgroundColor: "#6e32be" }, morStil]} />
      <Animated.View style={[{ position: "absolute", left: (W - en) / 2, top: H * 0.17, width: en, height: boy }, yuzStil]}>
        <Image source={KURE_YUZ} style={{ width: en, height: boy }} contentFit="fill" transition={0} cachePolicy="memory-disk" />
      </Animated.View>
      <Animated.View style={[tam, kureStil]}>
        <Image source={CAM} style={tam} contentFit="fill" transition={0} cachePolicy="memory-disk" />
      </Animated.View>
    </Animated.View>
  );
}
