// MAFYA-CANTA (2026-12-13). Kullanıcı: Kelepçeli çanta "Evet, ilerle". Çanta karelere çizili (bilekte kelepçeli);
// burada yalnız kod efektleri: şarjda mavi-kırmızı ışık halkası, aşırı basışta patlayan çanta ve saçılan paralar.
import React, { useEffect } from "react";
import { Image } from "expo-image";
import Animated, { Easing, type SharedValue, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { MAFYA_BANKNOT_1, MAFYA_BANKNOT_1_ORAN, MAFYA_BANKNOT_2, MAFYA_BANKNOT_2_ORAN, MAFYA_CANTA_PATLAK, MAFYA_CANTA_PATLAK_ORAN } from "./mafya-canta";
import { PHASE } from "./config";

/** Şarj ölçüsü: gövdenin çevresinde büyüyen ışık halkası; saniyede 2,5 kez mavi/kırmızı (3 Hz sınırının altında). */
export function MafyaIsik({ x, y, boy, charge, phase }: {
  x: SharedValue<number>; y: SharedValue<number>; boy: number; charge: SharedValue<number>; phase: SharedValue<number>;
}) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: 400, easing: Easing.linear }), -1, false);
  }, [t]);
  const r0 = boy * 0.32;
  const kutu = useAnimatedStyle(() => {
    const c = phase.value === PHASE.CHARGING ? charge.value : 0;
    const r = r0 * (0.75 + 0.6 * c);
    return {
      opacity: c > 0.05 ? 0.35 + 0.5 * c : 0,
      width: r * 2, height: r * 2, borderRadius: r,
      transform: [{ translateX: x.value - r }, { translateY: y.value - boy * 0.45 - r }],
    };
  });
  const mavi = useAnimatedStyle(() => ({ opacity: t.value < 0.5 ? 1 : 0 }));
  const kirmizi = useAnimatedStyle(() => ({ opacity: t.value < 0.5 ? 0 : 1 }));
  const halka = { position: "absolute" as const, left: 0, top: 0, right: 0, bottom: 0, borderRadius: 9999, borderWidth: 5 };
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0 }, kutu]}>
      <Animated.View style={[halka, { borderColor: "#2E7BFF", backgroundColor: "rgba(46,123,255,0.12)" }, mavi]} />
      <Animated.View style={[halka, { borderColor: "#FF2E3B", backgroundColor: "rgba(255,46,59,0.12)" }, kirmizi]} />
    </Animated.View>
  );
}

// Kullanıcı: "çantadan çok para dökülsün bir iki tane değil". 32 banknot; yön ve dönüş sabit (her seferinde aynı saçılma):
// çantadan arkaya-yukarı fışkırır (ileriye değil, nişan gibi okunmasın), sonra yerçekimiyle aşağı dökülür.
const PARA_SAYI = 32;
const PARA = Array.from({ length: PARA_SAYI }, (_, i) => {
  const a = Math.PI * (0.5 + 0.5 * (((i * 13) % PARA_SAYI) / (PARA_SAYI - 1))); // 90°–180°: yukarı ile arka arası
  const h = 0.3 + 0.7 * (((i * 7) % PARA_SAYI) / (PARA_SAYI - 1));
  return { dx: Math.cos(a) * h, dy: -Math.sin(a) * h, don: ((i * 47) % 720) - 360, iki: i % 2 === 1, b: 0.8 + 0.4 * ((i * 5) % 7) / 6 };
});

/** Aşırı basış: çanta patlar, 32 banknot arkaya-yukarı fışkırıp aşağı dökülür. an 0 -> 1; x/y patlama noktası. */
export function MafyaPara({ x, y, an, boy }: { x: SharedValue<number>; y: SharedValue<number>; an: SharedValue<number>; boy: number }) {
  const b = boy * 0.26, menzil = boy * 2.6, c = boy * 0.42; // sim: 1.3 menzilde paralar öbek kalıyordu
  const canta = useAnimatedStyle(() => ({
    opacity: an.value > 0 && an.value < 1 ? 1 - an.value : 0,
    transform: [{ translateX: x.value - c / 2 - an.value * boy * 0.3 }, { translateY: y.value - c * 0.4 + an.value * boy * 0.5 }, { rotate: `${-an.value * 40}deg` }],
  }));
  return (
    <>
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: c, height: c * MAFYA_CANTA_PATLAK_ORAN }, canta]}>
        <Image source={MAFYA_CANTA_PATLAK} style={{ width: "100%", height: "100%" }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
      </Animated.View>
      {PARA.map((p, i) => <Banknot key={i} p={p} x={x} y={y} an={an} b={b} menzil={menzil} />)}
    </>
  );
}

// PARA TABANCASI (2026-12-16, kullanıcı: Mafya zıplarken "havaya doğru 3-5 mermi çıksa ... basışa göre mermi sayısı artar";
// gerçek silah yerine para tabancası önerildi, kullanıcı: "para tabancası olsun yap"). Her zıplayışta elden yukarı 3/4/5 banknot.
const TAB = Array.from({ length: 5 }, (_, i) => {
  const a = Math.PI * (0.38 + 0.06 * i); // hafif öne-yukarı yelpaze (68°–90°)
  return { dx: Math.cos(a) * (0.7 + 0.08 * i), dy: -Math.sin(a) * (0.75 + 0.06 * (i % 3)), don: (i % 2 ? 1 : -1) * (200 + 60 * i), iki: i % 2 === 1, b: 0.85 + 0.05 * i };
});
/** an 0 -> 1 (uçuş); n = çıkan banknot sayısı (3..5). */
export function MafyaTabanca({ x, y, an, n, boy }: { x: SharedValue<number>; y: SharedValue<number>; an: SharedValue<number>; n: SharedValue<number>; boy: number }) {
  const b = boy * 0.24, menzil = boy * 2.2;
  return <>{TAB.map((p, i) => <Banknot key={i} p={p} x={x} y={y} an={an} b={b} menzil={menzil} i={i} n={n} />)}</>;
}

function Banknot({ p, x, y, an, b, menzil, i = 0, n }: { p: (typeof PARA)[number]; x: SharedValue<number>; y: SharedValue<number>; an: SharedValue<number>; b: number; menzil: number; i?: number; n?: SharedValue<number> }) {
  const oran = p.iki ? MAFYA_BANKNOT_2_ORAN : MAFYA_BANKNOT_1_ORAN;
  const bb = b * p.b;
  const st = useAnimatedStyle(() => {
    const k = an.value;
    const e = 1 - (1 - k) * (1 - k); // hızlı çıkış, yavaşlayarak süzülme
    return {
      opacity: k > 0 && k < 1 && (!n || i < n.value) ? (k < 0.7 ? 1 : (1 - k) / 0.3) : 0,
      transform: [
        { translateX: x.value - bb / 2 + p.dx * menzil * e },
        { translateY: y.value - (bb * oran) / 2 + p.dy * menzil * e + k * k * menzil * 0.8 },
        { rotate: `${p.don * k}deg` },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: bb, height: bb * oran }, st]}>
      <Image source={p.iki ? MAFYA_BANKNOT_2 : MAFYA_BANKNOT_1} style={{ width: "100%", height: "100%" }} contentFit="contain" transition={0} cachePolicy="memory-disk" />
    </Animated.View>
  );
}
