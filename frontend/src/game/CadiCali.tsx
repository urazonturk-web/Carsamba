// CADI-CALI (2026-12-13). Kullanıcı: Cadı "Dönen çalı" senaryosu "Evet, ilet", görsel "Evet, üret".
// Çalı karelerden silindi (scripts/cadi-cali-kes.py); burada her karenin sap ucuna ayrı parça olarak takılır.
// Şarjda sapın ekseninde döner ve basış uzadıkça açılır (kapalı -> yarım etek -> disk); aşırı basışta alev, inişte yanık.
// Yalnız çizim: fizik, kamera, puan değişmez.
import React from "react";
import { NoClipImage as Image } from "./NoClipImage";
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated";
import { CALI_ALEV, CALI_DISK, CALI_KAPALI, CALI_UC, CALI_YANIK, CALI_YARIM, type CaliParca } from "./cadi-cali";

export type CaliDurum = {
  /** 0 kapalı .. 1 tam disk (şarjda basış, uçuşta 0,6 sn'de söner). */
  aci: SharedValue<number>;
  /** Dönüş açısı (radyan); kare döngüsü hıza göre ilerletir. */
  faz: SharedValue<number>;
  /** 1 = aşırı basış uçuşu, çalı yanıyor. */
  alev: SharedValue<number>;
  /** 1 = indi, çalı yanık (bir sonraki zıplamaya kadar). */
  yanik: SharedValue<number>;
};

const R = (p: CaliParca, s: number, style: object) => (
  <Animated.View pointerEvents="none" style={[{ position: "absolute", left: -p.ax * s, top: -p.ay * s, width: p.w * s, height: p.h * s }, style]}>
    <Image source={p.source} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />
  </Animated.View>
);

/** Pozun kendi kutusunun içine çizilir (poz ne kadar ezilir/kayarsa çalı da onunla gider). */
export function CaliKatman({ source, scale, cali }: { source: number; scale: number; cali: CaliDurum }) {
  const uc = CALI_UC.get(source);
  // Sapın ekseninde dönüş yandan genişlik titremesi ve ayna dönmesi gibi görünür; en dar hâli %35 (çizgi gibi kaybolmasın).
  // 2026-12-15 kullanıcı: "çalıların döndüğü pek belli olmuyor, daha abartı olabilir": açıldıkça 2 kata büyür,
  // dönerken ±22° yalpalar, en dar hâli %12 (daha sert çırpınma); ikinci soluk kopya çeyrek tur geriden döner (dönüş izi).
  const donStil = (geri: number) => {
    "worklet";
    const a = cali.yanik.value ? 0 : cali.aci.value;
    const c = Math.cos(cali.faz.value - geri);
    const b = 1 + 1.0 * a;
    return { transform: [{ rotate: `${22 * a * Math.sin(cali.faz.value * 0.5)}deg` }, { scaleY: b }, { scaleX: (c < 0 ? -1 : 1) * Math.max(0.12, Math.abs(c)) * b }] };
  };
  const don = useAnimatedStyle(() => donStil(0));
  const iz = useAnimatedStyle(() => ({ ...donStil(Math.PI / 2), opacity: 0.5 * Math.min(1, cali.aci.value * 2) * (1 - cali.yanik.value) }));
  const kapali = useAnimatedStyle(() => { const a = cali.aci.value; return { opacity: (1 - cali.yanik.value) * Math.max(0, 1 - a * 2.5) }; });
  const yarim = useAnimatedStyle(() => { const a = cali.aci.value; return { opacity: (1 - cali.yanik.value) * Math.max(0, Math.min(a * 2.5, (1 - a) * 3.3)) }; });
  const disk = useAnimatedStyle(() => { const a = cali.aci.value; return { opacity: (1 - cali.yanik.value) * Math.max(0, Math.min(1, (a - 0.6) * 3.3)) }; });
  // Yanık çalı ayrı çizim yok; aynı açılma ölçüsü yana genişleyerek okunur.
  const yanik = useAnimatedStyle(() => ({ opacity: cali.yanik.value, transform: [{ scaleX: 1 + 1.4 * cali.aci.value }] }));
  const alev = useAnimatedStyle(() => ({ opacity: cali.alev.value, transform: [{ scaleY: 1 + 0.1 * Math.sin(cali.faz.value * 2.3) }] }));
  if (!uc) return null;
  const s = scale;
  return (
    <>
      <Animated.View pointerEvents="none" style={{ position: "absolute", left: uc.x * s, top: uc.y * s, width: 0, height: 0, transform: [{ rotate: uc.yatay ? "90deg" : "0deg" }] }}>
        <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 0, height: 0 }, iz]}>
          {R(CALI_KAPALI, s, kapali)}
          {R(CALI_YARIM, s, yarim)}
          {R(CALI_DISK, s, disk)}
        </Animated.View>
        <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 0, height: 0 }, don]}>
          {R(CALI_KAPALI, s, kapali)}
          {R(CALI_YARIM, s, yarim)}
          {R(CALI_DISK, s, disk)}
          {R(CALI_YANIK, s, yanik)}
        </Animated.View>
      </Animated.View>
      {/* Alev her zaman dik: dikte bağlamanın üstünde, yatayda çalının ortasından yukarı; çalı boyunu aşmaz. */}
      <Animated.View pointerEvents="none" style={{ position: "absolute", left: (uc.x - (uc.yatay ? CALI_KAPALI.h * 0.3 : 0)) * s, top: (uc.y - (uc.yatay ? CALI_KAPALI.w * 0.15 : 0)) * s, width: 0, height: 0 }}>
        {R(CALI_ALEV, s * 1.8, alev) /* sim: çizildiği boyda 70 px ekranda seçilmiyordu; 1,8 kat hâlâ çalı boyunu aşmaz */}
      </Animated.View>
    </>
  );
}

