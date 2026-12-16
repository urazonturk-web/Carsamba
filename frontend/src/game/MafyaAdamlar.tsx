// MAFYA BABASI düşüş sahnesi. Keman kutusu camı çatlatınca aşağıdan biri girer, balonda replik; bitiş kartı açılırken çıkar.
// MAFYA-POLIS (2026-12-16, kullanıcı: "mafya game over olunca iki adam yerine polis çıksın" → "elinde kelepçe ile tutuklamaya
// gelen polis olsun" → "polis ise ortadaki olsun"): parayı toplayan iki adam yerine kelepçeyi öne uzatan tek polis.
// Yalnız ekran katmanı (TerlikFirlat ile aynı zIndex); fizik/kamera/puan değişmez.
import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_KART_MS, TERLIK_UCUS_MS } from "./TerlikFirlat";
import { MAFYA_POLIS, MAFYA_POLIS_EN } from "./mafya-polis";
import { MAFYA_REPLIK } from "./karakter";

const GIRIS = TERLIK_UCUS_MS + 150; // çarpmadan hemen sonra
const CIKIS = TERLIK_KART_MS; // kart açılırken

export function MafyaAdamlar({ W, H }: { W: number; H: number }) {
  const gir = useSharedValue(0); // 0 aşağıda, 1 yerinde
  const balon = useSharedValue(0);

  useEffect(() => {
    gir.value = withDelay(GIRIS, withSequence(
      withTiming(1, { duration: 220, easing: Easing.out(Easing.back(1.4)) }),
      withDelay(CIKIS - GIRIS - 220, withTiming(0, { duration: 200, easing: Easing.in(Easing.quad) })),
    ));
    balon.value = withDelay(GIRIS + 300, withSequence(withTiming(1, { duration: 120 }), withDelay(CIKIS - GIRIS - 500, withTiming(0, { duration: 100 }))));
  }, [gir, balon]);

  const boy = H * 0.58;
  const en = boy * MAFYA_POLIS_EN;
  const top = H * 0.39 - boy * 0.4; // kelepçe (figürün %40'ı) çatlak merkezine (ekranın %39'u) gelir
  const girStil = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - gir.value) * (H - top + 20) }] }));
  const balonStil = useAnimatedStyle(() => ({ opacity: balon.value, transform: [{ scale: 0.7 + 0.3 * balon.value }] }));

  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 96 }}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, girStil]}>
        <Image source={MAFYA_POLIS} style={{ position: "absolute", left: (W - en) / 2, top, width: en, height: boy }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
        <Animated.View style={[{ position: "absolute", left: W * 0.06, top: top - 10, maxWidth: W * 0.4, backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#2b2320", paddingHorizontal: 12, paddingVertical: 8 }, balonStil]}>
          <Text style={{ fontSize: 17, fontWeight: "800", color: "#2b2320" }}>{MAFYA_REPLIK}</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

export const MAFYA_ON_YUKLE = [MAFYA_POLIS];
