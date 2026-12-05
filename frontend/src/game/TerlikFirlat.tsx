// TERLİK FIRLATMA (2026-12-05, kullanıcı: "terliği mesela ekrana yüzümüze doğru fırlatsa terlik yaklaştıkça
// büyüsün en sonunda ekranı çatlatsın"). Düşüşte amca terliğini ekrana fırlatır: terlik aşağıdan, amcanın
// düştüğü yerden gelir, yaklaştıkça büyür, camı çatlatır, sonra kayıp düşer. Çatlak kart açıkken de kalır.
// Yalnız ekran katmanında çizim; fizik/kamera/puan değişmez. Görseller: assets/terlik (Kıvılcım, kullanıcı kabulü 2026-12-05).
import React, { useEffect } from "react";
import { Image, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";

export const TERLIK_FIRLAT_ON = true as boolean;
/** Terlik çarpana kadar geçen süre ve bitiş kartının bekleme süresi (ms). */
export const TERLIK_UCUS_MS = 720;
export const TERLIK_KART_MS = 1700;

// TERLIK-FIRLAT görsel teslimi (Kıvılcım, 2026-12-05, kullanıcı: "Terlik + B (yoğun)"):
// terlik.png 434x600 (taban bize dönük anne terliği), catlak-cam.png 798x1972 (yoğun cam kırığı, merkez x %48,9 y %39).
const TERLIK_IMG = require("../../assets/terlik/terlik.png");
const CATLAK_IMG = require("../../assets/terlik/catlak-cam.png");
const BOY = 130; // terliğin çizim boyu (nokta); uçuşta 0.12x → 4.2x ölçeklenir
const ORAN = 434 / 600;
const CAT_MX = 0.489, CAT_MY = 0.39;

export function TerlikFirlat({ startX, W, H }: { startX: number; W: number; H: number }) {
  const t = useSharedValue(0); // 0..1 uçuş
  const cat = useSharedValue(0); // çatlak görünürlüğü
  const sars = useSharedValue(0); // çarpma sarsıntısı
  const dus = useSharedValue(0); // çarptıktan sonra kayıp düşme
  const flas = useSharedValue(0); // çarpma anı beyaz parlama
  const cx = W * CAT_MX, cy = H * CAT_MY;

  useEffect(() => {
    t.value = withTiming(1, { duration: TERLIK_UCUS_MS, easing: Easing.in(Easing.quad) });
    // Kart açılınca çatlak solar (kartın yazısı okunsun), ama cam kırık kalır.
    cat.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(1, { duration: 40 }), withDelay(TERLIK_KART_MS - TERLIK_UCUS_MS - 40, withTiming(0.65, { duration: 300 }))));
    flas.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(0.55, { duration: 30 }), withTiming(0, { duration: 220 })));
    sars.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(1, { duration: 40 }), withTiming(-0.7, { duration: 60 }), withTiming(0.4, { duration: 60 }), withTiming(0, { duration: 80 })));
    dus.value = withDelay(TERLIK_UCUS_MS + 260, withTiming(1, { duration: 650, easing: Easing.in(Easing.quad) }));
  }, [t, cat, sars, dus, flas]);

  const terlikStil = useAnimatedStyle(() => {
    const u = t.value;
    const x0 = startX, y0 = H + 60;
    // Önce yukarı kavis, sonra ekrana (bize) doğru büyüyerek merkeze.
    const x = x0 + (cx - x0) * u;
    const y = y0 + (cy - y0) * u - Math.sin(u * Math.PI) * H * 0.18;
    const sc = 0.12 + 4.1 * u * u;
    const rot = 540 * (1 - u) + 14;
    const d = dus.value;
    return {
      opacity: 1 - d * d,
      transform: [
        { translateX: x - (BOY * ORAN) / 2 },
        { translateY: y - BOY / 2 + d * H * 0.9 },
        { rotate: `${rot + d * 40}deg` },
        { scale: sc * (1 - d * 0.15) },
      ],
    };
  });
  const flasStil = useAnimatedStyle(() => ({ opacity: flas.value }));
  const catlakStil = useAnimatedStyle(() => ({ opacity: cat.value, transform: [{ translateX: sars.value * 10 }, { translateY: sars.value * -6 }] }));

  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 95 }}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, catlakStil]}>
        <Image source={CATLAK_IMG} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} resizeMode="stretch" fadeDuration={0} />
      </Animated.View>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: "#fff" }, flasStil]} />
      <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, terlikStil]}>
        <Image source={TERLIK_IMG} style={{ width: BOY * ORAN, height: BOY }} resizeMode="contain" fadeDuration={0} />
      </Animated.View>
    </View>
  );
}
