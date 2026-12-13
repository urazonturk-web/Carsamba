// KORSAN papağanı (2026-12-13). Eski düşüş sahnesi geçişi (KorsanPapagan) kullanıcı isteğiyle kaldırıldı: "büyük papağan geçişini kaldır".
import React from "react";
import { Image } from "expo-image";
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated";
import { KORSAN_PAPAGAN_1, KORSAN_PAPAGAN_1_ORAN, KORSAN_PAPAGAN_2, KORSAN_PAPAGAN_2_ORAN } from "./korsan-pozlar";

const KANAT_MS = 110;

// Kullanıcı: "korsan zıplarken de papağan da uçsun kulenin üstüne varınca omzuna konsun" ve
// "aşağıya düşerken papağan omzundan ayrılıp uçmaya devam etsin". Konumu index.tsx yazar (x/y/t/yon/faz).
export function PapaganKacis({ x, y, t, faz, yon, boy }: {
  x: SharedValue<number>; y: SharedValue<number>; t: SharedValue<number>; faz: SharedValue<number>; yon: SharedValue<number>; boy: number;
}) {
  const h1 = boy * KORSAN_PAPAGAN_1_ORAN, h2 = boy * KORSAN_PAPAGAN_2_ORAN;
  const kutu = useAnimatedStyle(() => ({
    opacity: faz.value,
    transform: [{ translateX: x.value - boy / 2 }, { translateY: y.value - h1 / 2 }, { scaleX: yon.value }],
  }));
  const k1 = useAnimatedStyle(() => ({ opacity: Math.floor(t.value / KANAT_MS) % 2 === 0 ? 1 : 0 }));
  const k2 = useAnimatedStyle(() => ({ opacity: Math.floor(t.value / KANAT_MS) % 2 === 1 ? 1 : 0 }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: boy, height: Math.max(h1, h2) }, kutu]}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, k1]}>
        <Image source={KORSAN_PAPAGAN_1} style={{ width: boy, height: h1 }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
      </Animated.View>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, k2]}>
        <Image source={KORSAN_PAPAGAN_2} style={{ width: boy, height: h2 }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
      </Animated.View>
    </Animated.View>
  );
}
