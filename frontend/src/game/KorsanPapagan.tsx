// KORSAN düşüş sahnesi (KORSAN-KOD-2026-12-12, SENTEZ KARAKTER-SATIS 4. tur): harita cama yapışınca papağan
// omuzdan kaçmış olarak ekranın üstünden kanat çırparak geçer. Yalnız ekran katmanı; fizik/kamera/puan değişmez.
import React, { useEffect, useState } from "react";
import { Image } from "expo-image";
import Animated, { Easing, type SharedValue, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { TERLIK_IZ_Z, TERLIK_UCUS_MS } from "./TerlikFirlat";
import { KORSAN_PAPAGAN_1, KORSAN_PAPAGAN_1_ORAN, KORSAN_PAPAGAN_2, KORSAN_PAPAGAN_2_ORAN } from "./korsan-pozlar";

const BASLA = TERLIK_UCUS_MS + 120;
const GECIS_MS = 1300;
const KANAT_MS = 110;

export function KorsanPapagan({ W, H }: { W: number; H: number }) {
  const t = useSharedValue(0);
  const [kare, setKare] = useState(0);
  useEffect(() => {
    t.value = withDelay(BASLA, withTiming(1, { duration: GECIS_MS, easing: Easing.linear }));
    const iv = setInterval(() => setKare((k) => 1 - k), KANAT_MS);
    const son = setTimeout(() => clearInterval(iv), BASLA + GECIS_MS);
    return () => { clearInterval(iv); clearTimeout(son); };
  }, [t]);
  const gen = W * 0.26;
  const stil = useAnimatedStyle(() => {
    const v = t.value;
    return {
      opacity: v > 0 && v < 1 ? 1 : 0,
      transform: [
        { translateX: -gen + (W + gen) * v },
        { translateY: H * 0.2 - Math.sin(v * Math.PI) * H * 0.08 + Math.sin(v * Math.PI * 8) * 6 },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, zIndex: TERLIK_IZ_Z }, stil]}>
      <Image source={kare ? KORSAN_PAPAGAN_2 : KORSAN_PAPAGAN_1} style={{ width: gen, height: gen * (kare ? KORSAN_PAPAGAN_2_ORAN : KORSAN_PAPAGAN_1_ORAN) }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
    </Animated.View>
  );
}

// KORSAN-YALNIZ (2026-12-13, kullanıcı: "papağan ... korsanı yalnız da bırakabilir"): aşırı basışta papağan
// omuzdan geriye/yukarı kaçar, Korsan düşerken geri döner, inişte omza konar (index.tsx kare döngüsü x/y/t/yon'u yazar).
export function PapaganKacis({ x, y, t, faz, yon, boy }: {
  x: SharedValue<number>; y: SharedValue<number>; t: SharedValue<number>; faz: SharedValue<number>; yon: SharedValue<number>; boy: number;
}) {
  const h1 = boy * KORSAN_PAPAGAN_1_ORAN, h2 = boy * KORSAN_PAPAGAN_2_ORAN;
  const kutu = useAnimatedStyle(() => ({
    opacity: faz.value > 0 ? 1 : 0,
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
