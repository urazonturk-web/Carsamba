// PERF-KAYIT (2026-12-10, kullanıcı: "oyun çok takılıyor" → "Evet, araştır").
// Yalnız EXPO_PUBLIC_PERF=1 ile derlenen pakette açık (TestFlight'ta kapalı). Oyunu değiştirmez:
// UI iş parçacığında kare aralıklarını, JS iş parçacığında rAF boşluklarını ölçer; 34 ms'yi aşan
// her takılmayı o anki kule, evre ve sis opaklığıyla kaydeder. Kayıt AsyncStorage "perfKayit"
// anahtarına 4 sn'de bir yazılır; Mac'ten `devicectl device copy from` ile çekilir.
import { useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SharedValue, runOnJS, useFrameCallback, useSharedValue } from "react-native-reanimated";

export const PERF_KAYIT_ON = process.env.EXPO_PUBLIC_PERF === "1";

// AYRINTI (2026-12-10): bir JS karesinde çalışan ölçülü işler; takılma kaydına "not" olarak eklenir.
const izler: string[] = [];
export function perfIz(ad: string, ms: number) {
  if (!PERF_KAYIT_ON || ms < 1 || izler.length > 40) return;
  izler.push(`${ad}:${Math.round(ms)}`);
}
export function perfIzler() { return izler.join(" "); }
export function perfOlc<T>(ad: string, f: () => T): T {
  if (!PERF_KAYIT_ON) return f();
  const t = performance.now();
  try { return f(); } finally { perfIz(ad, performance.now() - t); }
}

type Kayit = { t: number; k: string; ms?: number; kule?: number; evre?: number; sis?: number; not?: string };

export function usePerfKayit(p: { phase: SharedValue<number>; fenerOp: SharedValue<number>; kule: () => number }) {
  const liste = useRef<Kayit[]>([]);
  const t0 = useRef(Date.now());
  const sayac = useRef({ ui: 0, uiTak: 0, js: 0, jsTak: 0 });
  const ekle = (k: string, ms?: number, evre?: number, sis?: number, not?: string) => {
    if (!PERF_KAYIT_ON) return;
    if (liste.current.length > 1500) return;
    liste.current.push({ t: Math.round((Date.now() - t0.current) / 10) / 100, k, ms: ms === undefined ? undefined : Math.round(ms), kule: p.kule(), evre, sis: sis === undefined ? undefined : Math.round(sis * 100) / 100, not });
  };
  const uiTakildi = (ms: number, evre: number, sis: number) => { sayac.current.uiTak += 1; ekle("ui", ms, evre, sis); };
  const uiSay = (n: number) => { sayac.current.ui += n; };
  const n = useSharedValue(0);
  useFrameCallback((f) => {
    "worklet";
    if (!PERF_KAYIT_ON) return;
    const d = f.timeSincePreviousFrame ?? 0;
    if (d > 20) runOnJS(uiTakildi)(d, p.phase.value, p.fenerOp.value);
    n.value += 1;
    if (n.value % 120 === 0) runOnJS(uiSay)(120);
  }, PERF_KAYIT_ON);
  useEffect(() => {
    if (!PERF_KAYIT_ON) return;
    let son = performance.now();
    let id = 0;
    const dongu = () => {
      const n = performance.now();
      const d = n - son;
      son = n;
      sayac.current.js += 1;
      if (d > 34) { sayac.current.jsTak += 1; ekle("js", d, undefined, undefined, izler.join(" ") || undefined); }
      izler.length = 0;
      id = requestAnimationFrame(dongu);
    };
    id = requestAnimationFrame(dongu);
    const yaz = setInterval(() => {
      AsyncStorage.setItem("perfKayit", JSON.stringify({ sayac: sayac.current, olaylar: liste.current })).catch(() => {});
    }, 4000);
    return () => { cancelAnimationFrame(id); clearInterval(yaz); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (ad: string, ms?: number, not?: string) => ekle(ad, ms, undefined, undefined, not);
}
