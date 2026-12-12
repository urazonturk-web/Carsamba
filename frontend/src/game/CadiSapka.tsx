// SÜPÜRGELİ CADI düşüş sahnesi (CADI-KOD-2026-12-12, SENTEZ KARAKTER-SATIS 4. tur): süpürge camı çatlatınca
// (TerlikFirlat img=süpürge) cadının şapkası ekranın tepesinden sallanarak ağır ağır süzülür, çatlağın üstünde durur.
// Yalnız ekran katmanı; fizik/kamera/puan değişmez. Kart açılınca örtünün arkasında kalır (çatlak izi gibi).
import React, { useEffect } from "react";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { TERLIK_IZ_Z, TERLIK_UCUS_MS } from "./TerlikFirlat";
import { CADI_SAPKA, CADI_SAPKA_ORAN } from "./cadi-pozlar";

const BASLA = TERLIK_UCUS_MS + 200; // çarpmadan hemen sonra
const SUZUL_MS = 1800;

// DISKO (2026-12-12): aynı süzülme dansçının gözlüğü için (img/oran/gen verilir).
export function CadiSapka({ W, H, img = CADI_SAPKA, oran = CADI_SAPKA_ORAN, genOran = 0.42 }: { W: number; H: number; img?: number; oran?: number; genOran?: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(BASLA, withTiming(1, { duration: SUZUL_MS, easing: Easing.out(Easing.quad) }));
  }, [t]);
  const gen = W * genOran;
  const boy = gen * oran;
  const hedefY = H * 0.383 - boy * 0.9; // çatlak merkezinin (TerlikFirlat CAT_MY) hemen üstünde durur
  const stil = useAnimatedStyle(() => {
    const v = t.value;
    // Yaprak gibi: sağa sola sallanır, salınım inişte söner.
    const sal = Math.sin(v * Math.PI * 5) * (1 - v);
    return {
      opacity: v > 0 ? 1 : 0,
      transform: [
        { translateX: W * 0.5 - gen / 2 + sal * W * 0.16 },
        { translateY: -boy + (hedefY + boy) * v },
        { rotate: `${sal * 22}deg` },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, zIndex: TERLIK_IZ_Z }, stil]}>
      <Image source={img} style={{ width: gen, height: boy }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
    </Animated.View>
  );
}
