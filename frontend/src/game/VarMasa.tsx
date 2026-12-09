// V.A.R. MONİTÖRE GİT · 1 günlük deneme (bayrak: var.ts VAR_MASA_ON, yalnız EXPO_PUBLIC_VAR_MASA=1 paketinde açık).
// Üç parça: (1) düşüş sonrası çiz ipucu + dikdörtgen jesti, (2) köşedeki MONİTÖR düğmesi, (3) masa: arabellekten
// yeniden çizilen tekrar, zaman çubuğu, ters gaz, koşan çatı, ofsayt çizgisi, dört karar.
// Görseller yalnız RN View/Text şekilleri; yeni PNG yok (çatlak, mevcut terlik çatlağı görselinin yeniden kullanımı).
// Fizik, kamera, puan, rekor bu dosyadan okunmaz ve yazılmaz; tekrar kendi çizim katmanıdır.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PanResponder, Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import { sfxSessiz } from "./sfx";
import {
  VAR_METIN, VAR_KARARLAR, VAR_ORNEK_MS, dikdortgenMi, type VarKarar, type VarOrnek,
  O_PX, O_PY, O_CX, O_CY, O_FAZ, O_DUS, O_K0X, O_K0Y, O_K0W, O_K1X, O_K1Y, O_K1W, O_K2X, O_K2Y, O_K2W,
} from "./var";

const CATLAK_IMG = require("../../assets/terlik/catlak-cam-65.png");
const CAT_MX = 0.489, CAT_MY = 0.383; // TerlikFirlat ile aynı kırılma merkezi
const SARI = "#ffd23f";

// --------------------------------------------------------------------------------------------------
// (1) Çiz ipucu + jest katmanı. Yalnız bitiş kartı beklemesi (TERLIK_KART_MS) içinde bağlanır; çizilmezse
// hiçbir şeyi değiştirmez (dokunuş zaten oyun alanına gitmiyordu: oyun bitince oyun alanı dokunuş almaz).
// --------------------------------------------------------------------------------------------------
export function VarCizKatman({ W, H, ipucu, onAc, onCiziyor, oto }: {
  W: number; H: number; ipucu: boolean; onAc: () => void; onCiziyor: (v: boolean) => void; oto: boolean;
}) {
  const [iz, setIz] = useState<{ x: number; y: number }[]>([]);
  const nokta = useRef<{ x: number; y: number }[]>([]);
  const bitir = useCallback(() => {
    const ok = dikdortgenMi(nokta.current);
    nokta.current = [];
    setIz([]);
    onCiziyor(false);
    if (ok) onAc();
  }, [onAc, onCiziyor]);
  const pr = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => {
      nokta.current = [{ x: e.nativeEvent.pageX, y: e.nativeEvent.pageY }];
      onCiziyor(true);
      setIz(nokta.current.slice());
    },
    onPanResponderMove: (e) => {
      nokta.current.push({ x: e.nativeEvent.pageX, y: e.nativeEvent.pageY });
      if (nokta.current.length % 3 === 0) setIz(nokta.current.filter((_, i) => i % 3 === 0).slice(-70));
    },
    onPanResponderRelease: bitir,
    onPanResponderTerminate: bitir,
  }), [bitir, onCiziyor]);

  // Kanıt pilotu: aynı tanıyıcıya parmak yolu gibi nokta besler (gerçek jest yolu ile aynı karar).
  useEffect(() => {
    if (!oto || !ipucu) return;
    const cx = W * CAT_MX, cy = H * CAT_MY, w = 190, h = 130;
    const kose = [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2], [cx - w / 2 + 8, cy - h / 2 + 6]];
    const yol: { x: number; y: number }[] = [];
    for (let s = 0; s < 4; s++) for (let i = 0; i < 10; i++) {
      const a = kose[s], b = kose[s + 1], u = i / 10;
      yol.push({ x: a[0] + (b[0] - a[0]) * u + Math.sin(i) * 3, y: a[1] + (b[1] - a[1]) * u + Math.cos(i) * 3 });
    }
    let k = 0;
    onCiziyor(true);
    const t = setInterval(() => {
      k += 2;
      nokta.current = yol.slice(0, k);
      setIz(nokta.current.slice());
      if (k >= yol.length) { clearInterval(t); setTimeout(bitir, 120); }
    }, 22);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oto, ipucu]);

  const cx = W * CAT_MX, cy = H * CAT_MY;
  return (
    <View {...pr.panHandlers} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 96 }}>
      {ipucu && (
        <View pointerEvents="none" style={{ position: "absolute", left: cx - 100, top: cy - 68, width: 200, height: 136, borderWidth: 2.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.75)", borderRadius: 6 }} />
      )}
      {ipucu && (
        <Text pointerEvents="none" style={{ position: "absolute", left: 0, width: W, top: cy + 80, textAlign: "center", color: "rgba(255,255,255,0.92)", fontSize: 17, fontWeight: "800", textShadowColor: "rgba(0,0,0,0.85)", textShadowRadius: 6 }}>
          {VAR_METIN.ipucu}
        </Text>
      )}
      {iz.map((p, i) => (
        <View key={i} pointerEvents="none" style={{ position: "absolute", left: p.x - 3, top: p.y - 3, width: 6, height: 6, borderRadius: 3, backgroundColor: SARI }} />
      ))}
    </View>
  );
}

// (2) Köşedeki görünür MONİTÖR düğmesi (jest gizli kalmasın).
export function VarMonitorDugme({ top, onPress }: { top: number; onPress: () => void }) {
  return (
    <Pressable testID="var-monitor" onPress={onPress} hitSlop={10}
      style={({ pressed }) => ({ position: "absolute", right: 12, top, zIndex: 97, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6,
        backgroundColor: pressed ? "#333" : "rgba(20,20,24,0.88)", borderWidth: 1.5, borderColor: SARI, flexDirection: "row", alignItems: "center" })}>
      <View style={{ width: 14, height: 10, borderWidth: 1.5, borderColor: SARI, borderRadius: 2, marginRight: 6 }} />
      <Text style={{ color: SARI, fontWeight: "900", fontSize: 12, letterSpacing: 1 }}>{VAR_METIN.dugme}</Text>
    </Pressable>
  );
}

// --------------------------------------------------------------------------------------------------
// (3) Masa
// --------------------------------------------------------------------------------------------------
type Poz = 0 | 1 | 2 | 3 | 4; // ayakta, çömel, havada, çırpınma a/b

function pozOf(o: VarOrnek): Poz {
  if (o[O_DUS] > 0 || o[O_FAZ] === 3) return o[O_DUS] === 2 ? 4 : 3;
  if (o[O_FAZ] === 1) return 1;
  if (o[O_FAZ] === 2) return 2;
  return 0;
}

/** Yer tutucu Amca: kasket, baş, bıyık, hırka, iki bacak. x,y = ayakların ortası. */
function VarAmca({ x, y, h, poz }: { x: number; y: number; h: number; poz: Poz }) {
  const bw = h * 0.46, bh = h * 0.4, hd = h * 0.3, lg = poz === 1 ? h * 0.18 : h * 0.3;
  const govdeY = y - lg - bh;
  const bacak = (dx: number, aci: number) => (
    <View style={{ position: "absolute", left: x + dx - 3, top: y - lg, width: 6, height: lg, backgroundColor: "#3a3a46", borderRadius: 3, transform: [{ rotate: `${aci}deg` }] }} />
  );
  const [a1, a2] = poz === 2 ? [25, -15] : poz === 3 ? [-38, 30] : poz === 4 ? [30, -40] : [0, 0];
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0 }}>
      {bacak(-bw * 0.22, a1)}
      {bacak(bw * 0.22, a2)}
      <View style={{ position: "absolute", left: x - bw / 2, top: govdeY, width: bw, height: bh, backgroundColor: "#7a4f2c", borderRadius: 6 }} />
      {(poz === 3 || poz === 4) && (
        <>
          <View style={{ position: "absolute", left: x - bw / 2 - 12, top: govdeY - 6, width: 14, height: 5, backgroundColor: "#7a4f2c", borderRadius: 3, transform: [{ rotate: poz === 3 ? "-40deg" : "30deg" }] }} />
          <View style={{ position: "absolute", left: x + bw / 2 - 2, top: govdeY - 6, width: 14, height: 5, backgroundColor: "#7a4f2c", borderRadius: 3, transform: [{ rotate: poz === 3 ? "40deg" : "-30deg" }] }} />
        </>
      )}
      <View style={{ position: "absolute", left: x - hd / 2, top: govdeY - hd, width: hd, height: hd, borderRadius: hd / 2, backgroundColor: "#e8b48a" }} />
      <View style={{ position: "absolute", left: x - hd * 0.62, top: govdeY - hd - 3, width: hd * 1.24, height: hd * 0.36, borderTopLeftRadius: hd, borderTopRightRadius: hd, backgroundColor: "#4b4b52" }} />
      <View style={{ position: "absolute", left: x - hd * 0.1, top: govdeY - hd * 0.36, width: hd * 0.78, height: hd * 0.16, borderRadius: 3, backgroundColor: "#2d1f14" }} />
    </View>
  );
}

function Kule({ x, top, w, altY, cati, ayak, kirmizi }: { x: number; top: number; w: number; altY: number; cati?: number; ayak?: boolean; kirmizi?: boolean }) {
  const dx = cati ?? 0;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0 }}>
      <View style={{ position: "absolute", left: x, top, width: w, height: Math.max(0, altY - top), backgroundColor: "#c08a5c", borderLeftWidth: 2, borderRightWidth: 2, borderColor: "#8d5e3a" }}>
        {[0, 1, 2].map((r) => (
          <View key={r} style={{ position: "absolute", top: 18 + r * 34, left: 0, right: 0, flexDirection: "row", justifyContent: "space-evenly" }}>
            <View style={{ width: 12, height: 16, backgroundColor: "#4c6a86" }} />
            <View style={{ width: 12, height: 16, backgroundColor: "#4c6a86" }} />
          </View>
        ))}
      </View>
      {/* çatı bandı (koşan çatı yalnız bu bant ve ayakkabılar) */}
      <View style={{ position: "absolute", left: x - 5 + dx, top: top - 9, width: w + 10, height: 10, backgroundColor: kirmizi ? "#c3262d" : "#a8432f", borderRadius: 2 }} />
      {ayak && (
        <>
          <View style={{ position: "absolute", left: x - 1 + dx, top: top + 1, width: 13, height: 7, borderRadius: 4, backgroundColor: "#1c1c1c" }}>
            <View style={{ position: "absolute", left: 0, top: 2, width: 5, height: 4, borderRadius: 2, backgroundColor: "#eee" }} />
          </View>
          <View style={{ position: "absolute", left: x + 15 + dx, top: top + 1, width: 13, height: 7, borderRadius: 4, backgroundColor: "#1c1c1c" }}>
            <View style={{ position: "absolute", left: 0, top: 2, width: 5, height: 4, borderRadius: 2, backgroundColor: "#eee" }} />
          </View>
        </>
      )}
    </View>
  );
}

export type VarOtoSenaryo = VarKarar | null;

export function VarMasa({ W, H, ustBosluk, altBosluk, ornekler, zoom, amcaBoy, onKapat, oto }: {
  W: number; H: number; ustBosluk: number; altBosluk: number; ornekler: VarOrnek[]; zoom: number; amcaBoy: number;
  onKapat: (k: VarKarar | null) => void; oto: VarOtoSenaryo;
}) {
  const n = ornekler.length;
  const MX = 12, MP = 9;
  const SW = W - 2 * (MX + MP);
  const SH = Math.min(SW * 1.02, H * 0.44);
  const k = SW / W; // oyun ekranı → monitör
  const ekY = ustBosluk + 34; // monitör ekranının üst kenarı (sayfa koordinatı)

  // Sabit dikey kadraj: son örneğin üzerinde durduğu kulenin çatısı ekranın %55'inde.
  const yoff = useMemo(() => {
    const o = ornekler[Math.max(0, n - 1)];
    if (!o) return 0;
    return (o[O_K0Y] - o[O_CY]) * zoom * k - SH * 0.55;
  }, [ornekler, n, zoom, k, SH]);
  const ekranX = (o: VarOrnek, wx: number) => (wx - o[O_CX]) * zoom * k;
  const ekranY = (o: VarOrnek, wy: number) => (wy - o[O_CY]) * zoom * k - yoff;

  // Başlangıç karesi: Amca'nın hâlâ monitörde göründüğü son örnek.
  const baslangic = useMemo(() => {
    for (let i = n - 1; i >= 0; i--) if (ekranY(ornekler[i], ornekler[i][O_PY] + 27) < SH - 10) return i;
    return Math.max(0, n - 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ornekler, n]);
  const asiliIdx = useMemo(() => {
    for (let i = 0; i < n; i++) if (ornekler[i][O_DUS] > 0 || ornekler[i][O_FAZ] === 3) return Math.min(n - 1, i + 2);
    return Math.max(0, baslangic - 3);
  }, [ornekler, n, baslangic]);

  const [idx, setIdx] = useState(baslangic);
  const [fis, setFis] = useState<string>(VAR_METIN.fisilti1);
  const [kos, setKos] = useState(0); // koşan çatı karesi 0..4
  const [cizgiX, setCizgiX] = useState(SW * 0.86);
  const [kalib, setKalib] = useState(false);
  const [karar, setKarar] = useState<VarKarar | null>(null);
  const [cirp, setCirp] = useState(0);
  const [kamuoyu, setKamuoyu] = useState(50);
  const geriDedi = useRef(false);
  const sonIdx = useRef(baslangic);

  // Ters gaz: mevcut fart-m1 / fart-l1 kayıtlarının tersten çevrilmiş kopyaları (Python wave, assets/sounds/fart-ters-*).
  const ters = useRef<AudioPlayer[]>([]);
  const tersSira = useRef(0);
  const tersSon = useRef(0);
  useEffect(() => {
    try {
      ters.current = [require("../../assets/sounds/fart-ters-m1.wav"), require("../../assets/sounds/fart-ters-l1.wav")].map((s) => {
        const p = createAudioPlayer(s, { keepAudioSessionActive: true });
        p.volume = 0.6;
        return p;
      });
    } catch {}
    return () => { for (const p of ters.current) { try { p.remove(); } catch {} } ters.current = []; };
  }, []);
  const tersCal = useCallback(() => {
    const now = Date.now();
    if (sfxSessiz() || now - tersSon.current < 420 || ters.current.length === 0) return;
    tersSon.current = now;
    const p = ters.current[tersSira.current++ % ters.current.length];
    try { if (p.playing) p.pause(); p.seekTo(0).then(() => p.play()).catch(() => { try { p.play(); } catch {} }); } catch {}
  }, []);

  const kareyeGit = useCallback((i: number) => {
    const j = Math.max(0, Math.min(n - 1, Math.round(i)));
    if (j < sonIdx.current) {
      tersCal();
      if (!geriDedi.current) { geriDedi.current = true; setFis(VAR_METIN.fisilti2); }
    }
    sonIdx.current = j;
    setIdx(j);
  }, [n, tersCal]);
  const kareIleri = useCallback(() => {
    kareyeGit(sonIdx.current + 1);
    setKos((s) => {
      const y = Math.min(4, s + 1);
      if (s === 0 && y === 1) setFis(VAR_METIN.fisilti3);
      return y;
    });
  }, [kareyeGit]);

  // Zaman çubuğu
  const CUB_X = MX + MP; // sayfa koordinatında çubuğun sol kenarı
  const cubuk = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => kareyeGit(((e.nativeEvent.pageX - CUB_X) / SW) * (n - 1)),
    onPanResponderMove: (e) => kareyeGit(((e.nativeEvent.pageX - CUB_X) / SW) * (n - 1)),
  }), [kareyeGit, CUB_X, SW, n]);

  // Ofsayt çizgisi: bırakınca 4 piksel kayar.
  const cizgiRef = useRef(cizgiX);
  cizgiRef.current = cizgiX;
  const cizgiBirak = useCallback(() => {
    setCizgiX((x) => x + 4);
    setKalib(true);
  }, []);
  const cizgi = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (e) => setCizgiX(Math.max(4, Math.min(SW - 4, e.nativeEvent.pageX - CUB_X))),
    onPanResponderRelease: cizgiBirak,
    onPanResponderTerminate: cizgiBirak,
  }), [SW, CUB_X, cizgiBirak]);

  // Kararlar
  const damga = useSharedValue(0);
  const catiKac = useSharedValue(0);
  const kart = useSharedValue(0);
  const kararVer = useCallback((kr: VarKarar) => {
    if (karar) return;
    setKarar(kr);
    damga.value = withSequence(withTiming(1.25, { duration: 90 }), withSpring(1, { damping: 9 }));
    if (kr === "dusus_degil") {
      kareyeGit(asiliIdx);
      sonIdx.current = asiliIdx;
    }
    if (kr === "ofsayt") {
      kart.value = withSequence(withTiming(1, { duration: 160 }), withDelay(700, withTiming(0, { duration: 200 })));
      catiKac.value = withDelay(650, withTiming(1, { duration: 900, easing: Easing.in(Easing.quad) }));
    }
  }, [karar, damga, kart, catiKac, kareyeGit, asiliIdx]);
  // DÜŞÜŞ DEĞİL: Amca boşlukta asılı, bacak çırpar; kamuoyu %50 → %3.
  useEffect(() => {
    if (karar !== "dusus_degil") return;
    const t = setInterval(() => setCirp((c) => c + 1), 170);
    let v = 50;
    const t2 = setInterval(() => { v = Math.max(3, v - 7); setKamuoyu(v); if (v <= 3) clearInterval(t2); }, 70);
    return () => { clearInterval(t); clearInterval(t2); };
  }, [karar]);

  // Kanıt pilotu: aynı işleyicilerle senaryo (geri sar → 4 kare ilerlet → çizgi → karar → kapat).
  useEffect(() => {
    if (!oto) return;
    const zam: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, f: () => void) => zam.push(setTimeout(f, ms));
    const hedef = Math.max(0, Math.min(n - 1, 6));
    for (let s = 0; s <= 14; s++) at(1500 + s * 70, () => kareyeGit(baslangic + (hedef - baslangic) * (s / 14)));
    for (let s = 0; s < 4; s++) at(3400 + s * 550, kareIleri);
    at(6000, () => {
      const o = ornekler[Math.min(n - 1, hedef + 4)];
      const bx = o ? ekranX(o, o[O_PX]) + amcaBoy * 0.12 : SW * 0.5;
      for (let s = 0; s <= 10; s++) at(s * 50, () => setCizgiX(SW * 0.86 + (bx - SW * 0.86) * (s / 10)));
      at(650, cizgiBirak);
    });
    at(8200, () => kararVer(oto));
    at(12500, () => onKapat(oto));
    return () => zam.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oto]);

  const damgaStil = useAnimatedStyle(() => ({ opacity: damga.value > 0 ? 1 : 0, transform: [{ scale: damga.value }, { rotate: "-9deg" }] }));
  const catiStil = useAnimatedStyle(() => ({ transform: [{ translateX: catiKac.value * (SW + 80) }] }));
  const kartStil = useAnimatedStyle(() => ({ opacity: kart.value, transform: [{ scale: 0.6 + 0.4 * kart.value }, { rotate: `${-12 + 12 * kart.value}deg` }] }));

  const o = ornekler[idx];
  if (!o) return null;
  const asili = karar === "dusus_degil";
  const poz: Poz = asili ? (cirp % 2 ? 4 : 3) : pozOf(o);
  const catiDx = [0, 0, 7, 14, 14][kos];
  const kuleler = [
    { x: o[O_K0X], y: o[O_K0Y], w: o[O_K0W], ana: false },
    { x: o[O_K1X], y: o[O_K1Y], w: o[O_K1W], ana: true },
    { x: o[O_K2X], y: o[O_K2Y], w: o[O_K2W], ana: false },
  ].filter((q) => q.w > 0);
  const k0 = kuleler[0];
  const k1 = kuleler.find((q) => q.ana);
  const sn = ((idx - (n - 1)) * VAR_ORNEK_MS) / 1000;
  const kararCumle = karar === "dusus_degil" ? null : karar === "ofsayt" ? VAR_METIN.ofsayt : karar === "dusus" ? VAR_METIN.dusus : karar === "ihrac" ? VAR_METIN.ihrac : null;

  return (
    <View style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 200, backgroundColor: "#121216" }} testID="var-masa">
      {/* monitör çerçevesi */}
      <View style={{ position: "absolute", left: MX, top: ustBosluk + 6, width: W - 2 * MX, height: SH + 28 + 2 * MP, backgroundColor: "#2a2a30", borderRadius: 10, borderWidth: 2, borderColor: "#444" }} />
      <View style={{ position: "absolute", left: MX + 8, top: ustBosluk + 10, right: MX + 8, height: 22, backgroundColor: SARI, borderRadius: 3, justifyContent: "center", paddingHorizontal: 8, flexDirection: "row", alignItems: "center" }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#c3262d", marginRight: 6 }} />
        <Text style={{ fontWeight: "900", fontSize: 13, color: "#111", letterSpacing: 0.6, flex: 1 }} numberOfLines={1} adjustsFontSizeToFit>{VAR_METIN.bant}</Text>
        <Text style={{ fontSize: 10, color: "#333", fontWeight: "700" }}>{VAR_METIN.altBant}</Text>
      </View>
      {/* ekran: tekrar katmanı (yalnız arabellekten çizilir) */}
      <View style={{ position: "absolute", left: MX + MP, top: ekY, width: SW, height: SH, overflow: "hidden", backgroundColor: "#9cc3df" }}>
        <View style={{ position: "absolute", left: 0, top: 0 }}>
          {kuleler.map((q, i) => {
            const kx = ekranX(o, q.x), ky = ekranY(o, q.y), kw = q.w * zoom * k;
            const kul = <Kule key={i} x={kx} top={ky} w={kw} altY={SH + 4} cati={q.ana ? catiDx : 0} ayak={q.ana && kos >= 1} kirmizi={q.ana && karar === "ofsayt"} />;
            return q.ana ? <Animated.View key={i} style={[{ position: "absolute", left: 0, top: 0 }, catiStil]}>{kul}</Animated.View> : kul;
          })}
          {/* teyze penceresi: DÜŞÜŞ DEĞİL */}
          {asili && k0 && (
            <View style={{ position: "absolute", left: ekranX(o, k0.x) + 8, top: ekranY(o, k0.y) + 46 }}>
              <View style={{ width: 22, height: 26, backgroundColor: "#2e4255", borderWidth: 2, borderColor: "#eee" }}>
                <View style={{ position: "absolute", left: 4, top: 6, width: 11, height: 11, borderRadius: 6, backgroundColor: "#e0a982" }} />
                <View style={{ position: "absolute", left: 2, top: 3, width: 15, height: 6, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: "#7b3d6b" }} />
              </View>
              <View style={{ position: "absolute", left: 26, top: -24, width: 128, backgroundColor: "#fff", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3, borderWidth: 1.5, borderColor: "#222" }}>
                <Text style={{ fontWeight: "900", fontSize: 13, color: "#111" }} numberOfLines={1} adjustsFontSizeToFit>{VAR_METIN.teyze}</Text>
              </View>
            </View>
          )}
          <VarAmca x={ekranX(o, o[O_PX])} y={ekranY(o, o[O_PY] + 27)} h={amcaBoy} poz={poz} />
          {/* kırmızı kart: ÇATIYA OFSAYT */}
          {k1 && (
            <Animated.View style={[{ position: "absolute", left: ekranX(o, k1.x) + 10, top: ekranY(o, k1.y) - 62, width: 26, height: 36, backgroundColor: "#d51f26", borderRadius: 3, borderWidth: 1.5, borderColor: "#fff" }, kartStil]} />
          )}
        </View>
        {/* ofsayt çizgisi */}
        <View {...cizgi.panHandlers} style={{ position: "absolute", left: cizgiX - 16, top: 0, width: 32, height: SH, alignItems: "center" }}>
          <View style={{ width: 2.5, height: SH, backgroundColor: "#2f7bff" }} />
        </View>
        {!kalib && <Text style={{ position: "absolute", right: 6, top: 6, color: "#0b2a5a", fontSize: 11, fontWeight: "800" }}>{VAR_METIN.cizgi}</Text>}
        {/* çatlak cam, monitörün camında */}
        <Image source={CATLAK_IMG} style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, opacity: 0.55 }} contentFit="fill" transition={0} />
        <Text style={{ position: "absolute", left: 6, bottom: 4, color: "#fff", fontSize: 11, fontWeight: "800", textShadowColor: "#000", textShadowRadius: 3 }}>
          {`TEKRAR ${sn.toFixed(2).replace(".", ",")} sn`}
        </Text>
        {asili && (
          <View style={{ position: "absolute", right: 6, bottom: 4, backgroundColor: "rgba(0,0,0,0.7)", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3 }}>
            <Text style={{ color: "#fff", fontWeight: "900", fontSize: 12 }}>{`Kamuoyu %50 → %${kamuoyu}`}</Text>
          </View>
        )}
        {karar && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: SW * 0.12, top: SH * 0.3, width: SW * 0.76, paddingVertical: 6, borderWidth: 4, borderColor: "#d51f26", borderRadius: 6, alignItems: "center", backgroundColor: "rgba(255,255,255,0.35)" }, damgaStil]}>
            <Text style={{ color: "#d51f26", fontWeight: "900", fontSize: 24, letterSpacing: 1 }} numberOfLines={1} adjustsFontSizeToFit>
              {VAR_KARARLAR.find((q) => q.k === karar)?.ad}
            </Text>
          </Animated.View>
        )}
      </View>
      {/* zaman çubuğu */}
      <View {...cubuk.panHandlers} style={{ position: "absolute", left: CUB_X, top: ekY + SH + 14, width: SW, height: 34, justifyContent: "center" }} testID="var-cubuk">
        <View style={{ height: 6, borderRadius: 3, backgroundColor: "#3b3b44" }} />
        <View style={{ position: "absolute", left: 0, width: (idx / Math.max(1, n - 1)) * SW, height: 6, borderRadius: 3, backgroundColor: SARI }} />
        <View style={{ position: "absolute", left: (idx / Math.max(1, n - 1)) * SW - 11, width: 22, height: 22, borderRadius: 11, backgroundColor: "#fff", borderWidth: 3, borderColor: SARI }} />
      </View>
      <View style={{ position: "absolute", left: CUB_X, top: ekY + SH + 52, width: SW, flexDirection: "row", alignItems: "center" }}>
        <Text style={{ color: "#aaa", fontSize: 12, flex: 1 }}>Sürükle: geri sar</Text>
        <Pressable onPress={kareIleri} testID="var-kare" style={({ pressed }) => ({ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 6, backgroundColor: pressed ? "#555" : "#33333b", borderWidth: 1, borderColor: "#777" })}>
          <Text style={{ color: "#fff", fontWeight: "800", fontSize: 13 }}>KARE ›</Text>
        </Pressable>
      </View>
      {/* fısıltı altyazı + kalibrasyon */}
      <View style={{ position: "absolute", left: CUB_X, width: SW, top: ekY + SH + 92 }}>
        <Text style={{ color: "#e9e9ee", fontSize: 15, fontStyle: "italic", textAlign: "center" }}>{`“${fis}”`}</Text>
        {kalib && <Text style={{ color: "#8fb6ff", fontSize: 13, fontWeight: "700", textAlign: "center", marginTop: 6 }}>{VAR_METIN.kalibrasyon}</Text>}
        {kararCumle && <Text style={{ color: SARI, fontSize: 15, fontWeight: "900", textAlign: "center", marginTop: 8 }}>{kararCumle}</Text>}
      </View>
      {/* kararlar */}
      <View style={{ position: "absolute", left: CUB_X, width: SW, bottom: altBosluk + 16, flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
        {karar ? (
          <Pressable onPress={() => onKapat(karar)} testID="var-sonuca" style={({ pressed }) => ({ width: "100%", paddingVertical: 13, borderRadius: 8, alignItems: "center", backgroundColor: pressed ? "#c9a52f" : SARI })}>
            <Text style={{ fontWeight: "900", fontSize: 15, color: "#111" }}>SONUCA DÖN</Text>
          </Pressable>
        ) : VAR_KARARLAR.map((q) => (
          <Pressable key={q.k} onPress={() => kararVer(q.k)} testID={`var-${q.k}`} style={({ pressed }) => ({ width: "48.5%", marginBottom: 8, paddingVertical: 12, borderRadius: 8, alignItems: "center", backgroundColor: pressed ? "#555" : "#26262d", borderWidth: 1.5, borderColor: "#d51f26" })}>
            <Text style={{ color: "#fff", fontWeight: "900", fontSize: 13 }} numberOfLines={1} adjustsFontSizeToFit>{q.ad}</Text>
          </Pressable>
        ))}
      </View>
      {!karar && (
        <Pressable onPress={() => onKapat(null)} hitSlop={12} style={{ position: "absolute", right: MX + 10, top: ustBosluk + 38, width: 26, height: 26, borderRadius: 13, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: "#fff", fontWeight: "900", fontSize: 14 }}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}
