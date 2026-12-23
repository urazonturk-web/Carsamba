// MAFYA BABASI düşüş sahnesi (BUYU-KODES 2026-12-23, kullanıcı: "mafyayı direk karanlık bir kodese atalım üstünde çizgili
// kıyafetlerle"). Banknot camı çatlatır, ışık söner, parmaklık iner; patron boş çantasına bakar, sonra çenesini kaldırır.
// Yalnız ekran katmanı; fizik/kamera/puan değişmez. Çizim: Kıvılcım, kullanıcı kabulü "Evet, girsin"; scripts/buyu-kodes-kes.py.
import React, { useEffect } from "react";
import { Platform, Text, View } from "react-native";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_UCUS_MS } from "./TerlikFirlat";
import { MAFYA_REPLIK } from "./karakter";

/** Bitiş kartı Mafya'da bu kadar bekler (terlikte 1700). */
export const KODES_KART_MS = 2900;
export const KODES_PATRON = [require("@/assets/characters/mafya/mafya-kodes-1.webp"), require("@/assets/characters/mafya/mafya-kodes-2.webp")];
export const KODES_HUCRE = require("@/assets/characters/mafya/mafya-hucre.webp");
export const KODES_ON_YUKLE = [...KODES_PATRON, KODES_HUCRE];

const KARAR = TERLIK_UCUS_MS + 180; // ışık sönmeye başlar
const HUCRE = KARAR + 130;
const CARP = HUCRE + 220; // parmaklık yere vurur
const BAK = 1950; // patron başını kaldırır

/** Demir parmaklık; önizleme de kullanır. `ust`: üst yatay demirin yeri (0..1), başı kesmesin. */
export function Parmaklik({ W, H, ust = 0.16 }: { W: number; H: number; ust?: number }) {
  const k = Math.min(22, W * 0.045);
  const demir = { position: "absolute" as const, backgroundColor: "#3a404c", borderColor: "#0c0d12", borderWidth: Math.max(1, k * 0.16) };
  const parlak = { position: "absolute" as const, backgroundColor: "#78849a" };
  return (
    <>
      {[0.06, 0.28, 0.72, 0.94].map((x) => (
        <View key={x} style={[demir, { left: W * x - k / 2, top: -4, width: k, height: H + 8 }]}>
          <View style={[parlak, { left: k * 0.14, top: 0, bottom: 0, width: k * 0.14 }]} />
        </View>
      ))}
      {[ust, 0.92].map((y) => (
        <View key={y} style={[demir, { left: -4, top: H * y - k / 2, width: W + 8, height: k }]}>
          <View style={[parlak, { left: 0, right: 0, top: k * 0.14, height: k * 0.14 }]} />
        </View>
      ))}
    </>
  );
}

/** `kapan`: bitiş kartı açıldı, hücre söner. */
export function MafyaKodes({ W, H, kapan }: { W: number; H: number; kapan: boolean }) {
  const siyah = useSharedValue(0);
  const hucre = useSharedValue(0);
  const demir = useSharedValue(0);
  const sars = useSharedValue(0);
  const bak = useSharedValue(0);
  const balon = useSharedValue(0);
  const son = useSharedValue(1);
  useEffect(() => {
    siyah.value = withDelay(KARAR, withSequence(withTiming(1, { duration: 120 }), withDelay(20, withTiming(0, { duration: 160 }))));
    hucre.value = withDelay(HUCRE, withTiming(1, { duration: 1 }));
    demir.value = withDelay(HUCRE, withTiming(1, { duration: CARP - HUCRE, easing: Easing.in(Easing.quad) }));
    sars.value = withDelay(CARP, withSequence(...[1, -0.7, 0.45, -0.25, 0].map((v) => withTiming(v, { duration: 50 }))));
    bak.value = withDelay(BAK, withTiming(1, { duration: 1 }));
    balon.value = withDelay(BAK + 150, withTiming(1, { duration: 120 }));
    if (Platform.OS === "web") return;
    const t = setTimeout(() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); }, CARP);
    return () => clearTimeout(t);
  }, [siyah, hucre, demir, sars, bak, balon]);
  useEffect(() => { if (kapan) son.value = withTiming(0, { duration: 250 }); }, [kapan, son]);

  const en = Math.min(W * 0.86, H * 0.42), boy = (en * 1024) / 768;
  const top = H * 0.86 - boy;
  const tam = { position: "absolute" as const, left: 0, top: 0, width: W, height: H };
  const sonStil = useAnimatedStyle(() => ({ opacity: son.value }));
  const siyahStil = useAnimatedStyle(() => ({ opacity: siyah.value }));
  const hucreStil = useAnimatedStyle(() => ({ opacity: hucre.value, transform: [{ translateY: sars.value * 5 }] }));
  const demirStil = useAnimatedStyle(() => ({ transform: [{ translateY: (demir.value - 1) * (H + 20) }] }));
  const poz1 = useAnimatedStyle(() => ({ opacity: 1 - bak.value }));
  const poz2 = useAnimatedStyle(() => ({ opacity: bak.value }));
  const balonStil = useAnimatedStyle(() => ({ opacity: balon.value, transform: [{ scale: 0.7 + 0.3 * balon.value }] }));
  return (
    <Animated.View pointerEvents="none" testID="mafya-kodes" style={[tam, { zIndex: 96, overflow: "hidden" }, sonStil]}>
      <Animated.View style={[tam, hucreStil]}>
        <Image source={KODES_HUCRE} style={[tam, { top: -8, height: H + 16 }]} contentFit="cover" contentPosition={{ left: "45%", top: "50%" }} transition={0} cachePolicy="memory-disk" />
        {KODES_PATRON.map((g, i) => (
          <Animated.View key={i} style={[{ position: "absolute", left: (W - en) / 2, top, width: en, height: boy }, i ? poz2 : poz1]}>
            <Image source={g} style={{ width: en, height: boy }} contentFit="fill" transition={0} cachePolicy="memory-disk" />
          </Animated.View>
        ))}
        <Animated.View style={[tam, demirStil]}><Parmaklik W={W} H={H} /></Animated.View>
        <Animated.View style={[{ position: "absolute", left: W / 2 + en * 0.02, top: top - 52, backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#2b2320", paddingHorizontal: 14, paddingVertical: 9 }, balonStil]}>
          <Text style={{ fontSize: 19, fontWeight: "800", color: "#2b2320" }}>{MAFYA_REPLIK}</Text>
        </Animated.View>
      </Animated.View>
      <Animated.View style={[tam, { backgroundColor: "#000" }, siyahStil]} />
    </Animated.View>
  );
}
