// MAFYA BABASI düşüş sahnesi (2026-12-11, SENTEZ KARAKTER-SATIS 4. tur): keman kutusu camı çatlatınca iki takım
// elbiseli adam aşağıdan girer, biri bezle camı siler, öteki "Biz bir şey görmedik." der; bitiş kartı açılırken çıkarlar.
// Yalnız ekran katmanı (TerlikFirlat ile aynı zIndex); fizik/kamera/puan değişmez. Çatlak izi (TerlikCatlakIz) çizilmez: cam silindi.
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_KART_MS, TERLIK_UCUS_MS } from "./TerlikFirlat";
import { MAFYA_ADAM_BEKLE, MAFYA_ADAM_BEKLE_ORAN, MAFYA_ADAM_SIL, MAFYA_ADAM_SIL_ORAN, MAFYA_ADAM_SIL2_ORAN } from "./mafya-pozlar";
import { MAFYA_REPLIK } from "./karakter";

const GIRIS = TERLIK_UCUS_MS + 150; // çarpmadan hemen sonra
const SIL_BAS = GIRIS + 220;
const CIKIS = TERLIK_KART_MS; // kart açılırken
const SIL_KARE_MS = 170;

export function MafyaAdamlar({ W, H }: { W: number; H: number }) {
  const gir = useSharedValue(0); // 0 aşağıda, 1 yerinde
  const balon = useSharedValue(0);
  const [kare, setKare] = useState(0);

  useEffect(() => {
    gir.value = withDelay(GIRIS, withSequence(
      withTiming(1, { duration: 220, easing: Easing.out(Easing.back(1.4)) }),
      withDelay(CIKIS - GIRIS - 220, withTiming(0, { duration: 200, easing: Easing.in(Easing.quad) })),
    ));
    balon.value = withDelay(SIL_BAS + 80, withSequence(withTiming(1, { duration: 120 }), withDelay(CIKIS - SIL_BAS - 200, withTiming(0, { duration: 100 }))));
    let iv: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => { iv = setInterval(() => setKare((k) => 1 - k), SIL_KARE_MS); }, SIL_BAS);
    const t2 = setTimeout(() => iv && clearInterval(iv), CIKIS);
    return () => { clearTimeout(t); clearTimeout(t2); if (iv) clearInterval(iv); };
  }, [gir, balon]);

  const boy = H * 0.58;
  const silW = boy / (kare ? MAFYA_ADAM_SIL2_ORAN : MAFYA_ADAM_SIL_ORAN);
  const bekW = boy / MAFYA_ADAM_BEKLE_ORAN;
  const top = H * 0.36; // bez çatlak merkezine (ekranın %39'u) gelsin; ayaklar ekranın altında kalır
  const girStil = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - gir.value) * (H - top + 20) }] }));
  const balonStil = useAnimatedStyle(() => ({ opacity: balon.value, transform: [{ scale: 0.7 + 0.3 * balon.value }] }));

  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 96 }}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, girStil]}>
        {/* Silen adam camın ortasında (bezi kırılma merkezine doğru), bekleyen solda */}
        <Image source={MAFYA_ADAM_SIL[kare]} style={{ position: "absolute", left: W * 0.5 - silW * (kare ? 0.25 : 0.35), top, width: silW, height: boy }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
        <Image source={MAFYA_ADAM_BEKLE} style={{ position: "absolute", left: W * 0.08, top, width: bekW, height: boy }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
        <Animated.View style={[{ position: "absolute", left: W * 0.04, top: top - 58, maxWidth: W * 0.6, backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#2b2320", paddingHorizontal: 12, paddingVertical: 8 }, balonStil]}>
          <Text style={{ fontSize: 17, fontWeight: "800", color: "#2b2320" }}>{MAFYA_REPLIK}</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

export const MAFYA_ON_YUKLE = [...MAFYA_ADAM_SIL, MAFYA_ADAM_BEKLE];
