// MAFYA BABASI düşüş sahnesi (2026-12-11, SENTEZ KARAKTER-SATIS 4. tur): keman kutusu camı çatlatınca iki takım
// elbiseli adam aşağıdan girer, biri camdaki parayı toplar (önce bezle silerdi), öteki "Biz bir şey görmedik." der; bitiş kartı açılırken çıkarlar.
// Yalnız ekran katmanı (TerlikFirlat ile aynı zIndex); fizik/kamera/puan değişmez. Çatlak izi (TerlikCatlakIz) çizilmez: cam silindi.
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { TERLIK_KART_MS, TERLIK_UCUS_MS } from "./TerlikFirlat";
// MAFYA-TOPLA (2026-12-13, kullanıcı: "Evet, para toplama görselini üret"): adamlar camı silmez, camdaki parayı toplar.
import { MAFYA_ADAM_SAY, MAFYA_ADAM_SAY_EN, MAFYA_ADAM_TOPLA, MAFYA_ADAM_TOPLA_EN, MAFYA_TOPLA_UST } from "./mafya-topla";
import { MAFYA_REPLIK } from "./karakter";

const GIRIS = TERLIK_UCUS_MS + 150; // çarpmadan hemen sonra
const SIL_BAS = GIRIS + 220;
const CIKIS = TERLIK_KART_MS; // kart açılırken
const SIL_KARE_MS = 340; // kopar / cebe sok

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
  const kH = boy * MAFYA_TOPLA_UST; // kare gövdeden biraz uzun (kalkan el); ayaklar altta
  const silW = boy * MAFYA_ADAM_TOPLA_EN[kare];
  const bekW = boy * MAFYA_ADAM_SAY_EN;
  const govdeX = W * 0.5 + boy * 0.225; // 1. karede kalkan eldeki banknot ekran ortasına (çatlağa) gelir
  const govdeOran = [0.62, 0.53][kare]; // karede gövde ortasının yeri (sayfadan ölçüldü)
  const top = H * 0.36; // bez çatlak merkezine (ekranın %39'u) gelsin; ayaklar ekranın altında kalır
  const girStil = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - gir.value) * (H - top + 20) }] }));
  const balonStil = useAnimatedStyle(() => ({ opacity: balon.value, transform: [{ scale: 0.7 + 0.3 * balon.value }] }));

  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 96 }}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, girStil]}>
        {/* Silen adam camın ortasında (bezi kırılma merkezine doğru), bekleyen solda */}
        <Image source={MAFYA_ADAM_TOPLA[kare]} style={{ position: "absolute", left: govdeX - silW * govdeOran, top: top + boy - kH, width: silW, height: kH }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
        <Image source={MAFYA_ADAM_SAY} style={{ position: "absolute", left: W * 0.08, top: top + boy - kH, width: bekW, height: kH }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
        <Animated.View style={[{ position: "absolute", left: W * 0.04, top: top - 58, maxWidth: W * 0.6, backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#2b2320", paddingHorizontal: 12, paddingVertical: 8 }, balonStil]}>
          <Text style={{ fontSize: 17, fontWeight: "800", color: "#2b2320" }}>{MAFYA_REPLIK}</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

export const MAFYA_ON_YUKLE = [...MAFYA_ADAM_TOPLA, MAFYA_ADAM_SAY];
