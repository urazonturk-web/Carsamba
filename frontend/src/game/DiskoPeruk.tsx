// DISKO-PERUK (2026-12-15). Kullanıcı: Dansçı için "Peruk", görsel "Evet, üret", "Evet, bağla".
// Afro takma, altı kel. Şarjda afro kabarır; aşırı basışta peruk havada kalır, kel uçar; düşüşte peruk cama yapışır.
// Yalnız çizim: fizik, kamera, puan değişmez.
import React from "react";
import { NoClipImage as Image } from "./NoClipImage";
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated";
import { DISKO_AFRO, DISKO_PERUK, DISKO_PERUK_EN, DISKO_PERUK_ORAN } from "./disko-peruk";

/** Şarj karesinin üstüne aynı afro; basış uzadıkça kafanın üstünden büyür (pozun kutusunun içinde). */
export function AfroKatman({ source, scale, charge }: { source: number; scale: number; charge: SharedValue<number> }) {
  const a = DISKO_AFRO.get(source);
  const st = useAnimatedStyle(() => {
    const s = 1 + 0.45 * Math.max(0, Math.min(1, charge.value));
    // Büyüme alt kenarın yakınından (kafa) başlasın: merkezden ölçeği yukarı kaydır.
    return { transform: [{ translateY: -(a ? a.h * scale : 0) * 0.3 * (s - 1) }, { scale: s }] };
  });
  if (!a) return null;
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: a.x * scale, top: a.y * scale, width: a.w * scale, height: a.h * scale }, st]}>
      <Image source={a.source} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />
    </Animated.View>
  );
}

/** Aşırı basış: peruk kalkış noktasında kafadan ayrılır, biraz yükselip dönerek aşağı düşer. an 0 -> 1; x/y kafa noktası (dünya). */
export function UcanPeruk({ x, y, an, boy }: { x: SharedValue<number>; y: SharedValue<number>; an: SharedValue<number>; boy: number }) {
  const w = boy * DISKO_PERUK_EN, h = w * DISKO_PERUK_ORAN;
  const st = useAnimatedStyle(() => {
    const k = an.value;
    const dy = -boy * 0.35 * Math.sin(Math.PI * Math.min(1, k * 1.6)) + (k > 0.6 ? boy * 2.2 * ((k - 0.6) / 0.4) ** 2 : 0);
    return {
      opacity: k > 0 && k < 1 ? 1 : 0,
      transform: [{ translateX: x.value - w / 2 - k * boy * 0.4 }, { translateY: y.value - h / 2 + dy }, { rotate: `${-k * 200}deg` }],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: w, height: h }, st]}>
      <Image source={DISKO_PERUK} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />
    </Animated.View>
  );
}
