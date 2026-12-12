// DİSKO düşüş sahnesi (DISKO-KOD-2026-12-12, SENTEZ KARAKTER-SATIS 5. tur): disko topu camı çatlatıp yapışık kalır ve
// döner (TerlikFirlat img/img2 yapisir); çatlak camın üstünde renkli ışık lekeleri döner, kart açılmadan söner.
// Yalnız ekran katmanı; fizik/kamera/puan değişmez.
import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_KART_MS, TERLIK_UCUS_MS } from "./TerlikFirlat";

const CAT_MX = 0.489, CAT_MY = 0.383; // TerlikFirlat kırılma merkezi
const BASLA = TERLIK_UCUS_MS + 200; // çarpma parlaması bittikten sonra
const RENK = ["#ff4fa3", "#3fd8ff", "#ffe14a", "#7dff6b", "#b46bff", "#ff8a3d"];

export function DiskoIsik({ W, H }: { W: number; H: number }) {
  const isik = useSharedValue(0);
  const don = useSharedValue(0);
  useEffect(() => {
    isik.value = withDelay(BASLA, withSequence(withTiming(1, { duration: 200 }), withDelay(TERLIK_KART_MS - BASLA - 500, withTiming(0, { duration: 300 }))));
    don.value = withDelay(BASLA, withRepeat(withTiming(1, { duration: 2400, easing: Easing.linear }), -1, false));
  }, [isik, don]);

  const cx = W * CAT_MX, cy = H * CAT_MY;
  const R = Math.max(W, H) * 0.75;
  const stil = useAnimatedStyle(() => ({ opacity: isik.value * 0.5, transform: [{ rotate: `${don.value * 360}deg` }] }));
  // Lekeler: merkez etrafında üç halka.
  const lekeler = [0.22, 0.42, 0.64].flatMap((h, hi) =>
    Array.from({ length: 6 + hi * 2 }, (_, i) => {
      const a = (i / (6 + hi * 2)) * Math.PI * 2 + hi * 0.5;
      return { x: R + Math.cos(a) * R * h, y: R + Math.sin(a) * R * h, r: W * (0.05 - hi * 0.008), c: RENK[(i + hi) % RENK.length] };
    }),
  );
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: cx - R, top: cy - R, width: R * 2, height: R * 2, zIndex: 96 }, stil]}>
      {lekeler.map((l, i) => (
        <View key={i} style={{ position: "absolute", left: l.x - l.r, top: l.y - l.r, width: l.r * 2, height: l.r * 2, borderRadius: l.r, backgroundColor: l.c }} />
      ))}
    </Animated.View>
  );
}
