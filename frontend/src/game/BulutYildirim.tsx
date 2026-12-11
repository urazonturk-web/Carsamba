// BULUTLU KULE · YILDIRIM · 1 günlük deneme (2026-12-09, kullanıcı: "yıldırımı dene ama iki bulut arasında
// bu kadar mesafe olmasın daha yakında olabilirler"). Kaynak: ai_review_evidence/BULUTLU-KULE-2026-12-09/RAPOR.md.
// Bayrak kaynakta sabit değil: yalnız paket üretilirken EXPO_PUBLIC_BULUT=1 verilirse açılır. Normal Release/TestFlight
// paketinde kapalı ve oyun birebir aynı.
// YALNIZ ÇİZİM + SES: fizik, zıplama, iniş, kamera, kule üretimi, çarpışma, puan, rekor değişmez. Bulut çarpışmaya
// katılmaz; hangi kulenin bulutlu olduğu yalnız kule indeksinden (kule tohumu okunmadan) türetilir.
import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, useDerivedValue, type SharedValue } from "react-native-reanimated";

// 2026-12-11 kullanıcı: "Evet, aç ve yükle" -> bulut, şimşek ve kömür Amca normal sürümde (TestFlight 35) açık.
// Kapatmak için paket EXPO_PUBLIC_BULUT=0 ile üretilir.
export const BULUT_ON = process.env.EXPO_PUBLIC_BULUT !== "0";
/** Kanıt kaydı otomatik pilotu (yalnız simülatör). BULUT kapalıysa hiçbir zaman açılmaz. */
export const BULUT_OTO = BULUT_ON && process.env.EXPO_PUBLIC_BULUT_OTO === "1";

// ---- YERLEŞİM (tek yer; kolay ayar) ----
/** İlk bulut en erken bu kulede. */
export const BULUT_ILK_KULE = 4;
/** İki bulut arası kule sayısı (en az / en çok). Koşu başına üst sınır yok. */
export const BULUT_ARA_MIN = 4;
export const BULUT_ARA_MAX = 6;
/** İnişten şimşeğe bekleme (ms). Kullanıcı aralığı 500–1200. */
export const BULUT_BEKLE_MS = 850;
/** Bıyık kaç zıplama diken diken kalır. */
export const BULUT_DIKEN_ZIPLAMA = 2;
/** İki flaş arası en az (ms): ışık hassasiyeti (saniyede 3'ten fazla flaş yok; burada ≤ 0,5/sn). */
export const BULUT_FLAS_ARA_MS = 2000;
/** Şimşek sahnesinin toplam süresi (ms); yT 0→1 bu sürede ilerler. */
export const BULUT_SAHNE_MS = 2200;

// Dünya birimi (kamera 0,40: 100 birim ≈ 40 pt).
const BULUT_W = 270;
const BULUT_H = 120;
/** Bulut tabanının çatıdan yüksekliği. */
const BULUT_TABAN = 420;
/** Bulut çizim ölçeği (kutu merkezinden). */
const BULUT_OLCEK = 1.25;
const ANTEN_H = 62;

// Deterministik karma (yalnız kule indeksi; kule üretim tohumuna dokunmaz).
function karma(n: number) {
  let h = Math.imul(n ^ 0x2c1b3c6d, 0x297a2d39) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  return h >>> 0;
}
/** Durak kulesi (15, 30, ...): tabela ve iskele ile çakışmasın diye bulut bir sonraki kuleye kayar. */
function durakMi(id: number) {
  return id >= 15 && (id - 15) % 15 === 0;
}
const ARALIK = BULUT_ARA_MAX - BULUT_ARA_MIN + 1;
/** Koşu boyu bulutlu kule indeksleri (artan). 4000 kuleye kadar önceden hesaplanır (~800 sayı). */
export const BULUT_IDLERI: number[] = (() => {
  const out: number[] = [];
  let c = BULUT_ILK_KULE + (karma(1) % 3);
  while (c < 4000) {
    const k = durakMi(c) ? c + 1 : c;
    out.push(k);
    c = k + BULUT_ARA_MIN + (karma(k) % ARALIK);
  }
  return out;
})();
/** id'den büyük ya da eşit ilk bulutun dizideki sırası. */
export function bulutSira(id: number) {
  "worklet";
  let lo = 0, hi = BULUT_IDLERI.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (BULUT_IDLERI[m] < id) lo = m + 1; else hi = m;
  }
  return lo;
}
export function bulutluMu(id: number) {
  "worklet";
  const i = bulutSira(id);
  return i < BULUT_IDLERI.length && BULUT_IDLERI[i] === id;
}

// ---- Renk tablosu (yeni PNG yok) ----
type Renk = { kontur: string; acik: string; koyu: string; gobek: string; isik: string };
export function bulutRenk(mevsim: string, gece: boolean): Renk {
  if (gece) return { kontur: "#d9e2f2", acik: "#6c7489", koyu: "#353a4c", gobek: "#262a38", isik: "#9aa6c4" }; // ay ışığı kenarı
  if (mevsim === "kar") return { kontur: "#2b2430", acik: "#8a90a0", koyu: "#3a3e4f", gobek: "#2a2d3a", isik: "#b9bfcc" }; // beyaz gökte kaybolmasın
  if (mevsim === "kis") return { kontur: "#2c3846", acik: "#9ba7b4", koyu: "#47515f", gobek: "#343c48", isik: "#c3ccd6" }; // buz grisi
  if (mevsim === "sonbahar") return { kontur: "#3a2a22", acik: "#a69b90", koyu: "#514843", gobek: "#3d3531", isik: "#c8bdb1" }; // kül
  if (mevsim === "yagmur") return { kontur: "#20232b", acik: "#757c88", koyu: "#30353f", gobek: "#23272f", isik: "#a7b0bf" };
  return { kontur: "#3b2a22", acik: "#a3abb6", koyu: "#4a5063", gobek: "#363b4b", isik: "#d2d8e0" };
}
/** Flaş tepe opaklığı: rapor ışık hassasiyeti (0,30; yağmurda 0,22; gecede 0,15). */
export function flasTepe(mevsim: string, gece: boolean) {
  return gece ? 0.15 : mevsim === "yagmur" ? 0.22 : 0.3;
}
export const FLAS_RENK = "#ffe6ad"; // sıcak krem, tam beyaz değil

// Bulut gövdesi: üst üste daireler (önce kontur katmanı, sonra dolgu) → tek parça çizgi film konturu.
const DAIRE: [number, number, number][] = [
  // [merkez x, merkez y, yarıçap] (bulut kutusu içinde)
  [58, 78, 40], [108, 52, 52], [168, 46, 48], [214, 74, 40], [140, 86, 38], [86, 90, 30], [190, 92, 28],
];
const K = 5; // kontur kalınlığı (dünya birimi ≈ 2 pt)

function Govde({ renk, alt }: { renk: string; alt?: boolean }) {
  return (
    <>
      {DAIRE.map(([x, y, r], i) => (
        <View key={i} style={{ position: "absolute", left: x - r, top: y - r + (alt ? 6 : 0), width: r * 2, height: r * 2, borderRadius: r, backgroundColor: renk }} />
      ))}
    </>
  );
}

type Plat = { id: number; x: number; topY: number; width: number };
type Yer = { id: number; x: number; y: number; w: number } | null;

/** Bir bulut yuvası: sıradaki bulutlardan k'ıncısını (önceki dahil) kendi kulesine oturtur. */
export function BulutYuva({ k, platforms, lastLandedId, px, aktif, yId, yT, saat, mevsim, gece }: {
  k: number;
  platforms: SharedValue<Plat[]>;
  lastLandedId: SharedValue<number>;
  px: SharedValue<number>;
  aktif: SharedValue<number>;
  yId: SharedValue<number>;
  yT: SharedValue<number>;
  saat: SharedValue<number>;
  mevsim: string;
  gece: boolean;
}) {
  const r = bulutRenk(mevsim, gece);
  const yer = useDerivedValue((): Yer => {
    if (aktif.value !== 1) return null;
    // Atlanan buluta şimşek düşerken (yId) o bulut sahne bitene dek yerinde kalır.
    let i0 = bulutSira(lastLandedId.value - 1);
    if (yId.value >= 0 && yT.value < 1) i0 = Math.min(i0, bulutSira(yId.value));
    const i = i0 + k;
    if (i >= BULUT_IDLERI.length) return null;
    const id = BULUT_IDLERI[i];
    const list = platforms.value;
    for (let j = 0; j < list.length; j++) if (list[j].id === id) return { id, x: list[j].x, y: list[j].topY, w: list[j].width };
    return null;
  });
  const kutu = useAnimatedStyle(() => {
    const p = yer.value;
    if (!p) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }] };
    return { opacity: 1, transform: [{ translateX: p.x }, { translateY: p.y }] };
  });
  // Uzaktayken gri; Amca'ya yaklaştıkça koyulaşır. Şimşek düştükten sonra açılır (boşaldı).
  const koyu = useAnimatedStyle(() => {
    const p = yer.value;
    if (!p) return { opacity: 0 };
    const d = p.x + p.w / 2 - px.value;
    let o = Math.max(0, Math.min(1, 1 - (d - 120) / 520));
    if (yId.value === p.id && yT.value > 0.12) o *= Math.max(0.25, 1 - (yT.value - 0.12) * 3);
    return { opacity: o };
  });
  // İçteki kısık çıtırtı: yalnız koyuyken, ~1,1 sn'de bir 90 ms (flaş değil, küçük iç ışık).
  const citir = useAnimatedStyle(() => {
    const p = yer.value;
    if (!p || (yId.value === p.id && yT.value > 0)) return { opacity: 0 };
    const d = p.x + p.w / 2 - px.value;
    const yakin = d < 260 ? 1 : 0;
    const f = (saat.value + p.id * 377) % 1100;
    return { opacity: yakin && f < 90 ? 0.9 : 0 };
  });
  return (
    <Animated.View pointerEvents="none" style={[st.yuva, kutu]}>
      {/* çatı anteni (eski tip TV anteni), kulenin sağ ucunda */}
      <AntenView yer={yer} renk={r.kontur} />
      <BulutKutu yer={yer}>
        {/* kontur katmanı */}
        <View style={{ position: "absolute", left: -K, top: -K, width: BULUT_W + 2 * K, height: BULUT_H + 2 * K, transform: [{ scale: 1 }] }}>
          {DAIRE.map(([x, y, rr], i) => (
            <View key={i} style={{ position: "absolute", left: x - rr, top: y - rr, width: (rr + K) * 2, height: (rr + K) * 2, borderRadius: rr + K, backgroundColor: r.kontur }} />
          ))}
        </View>
        <Govde renk={r.acik} />
        <View style={{ position: "absolute", left: 92, top: 18, width: 44, height: 22, borderRadius: 11, backgroundColor: r.isik, opacity: 0.55 }} />
        <Animated.View style={[StyleSheet.absoluteFill, koyu]}>
          <Govde renk={r.koyu} />
          {/* iki ton: alt göbek daha koyu */}
          <View style={{ position: "absolute", left: 40, top: 84, width: 190, height: 30, borderRadius: 15, backgroundColor: r.gobek }} />
          <View style={{ position: "absolute", left: 100, top: 22, width: 36, height: 14, borderRadius: 7, backgroundColor: r.isik, opacity: 0.35 }} />
        </Animated.View>
        <Animated.View style={[st.citir, citir]}>
          <View style={[st.citirCizgi, { left: 0, top: 0, transform: [{ rotate: "62deg" }] }]} />
          <View style={[st.citirCizgi, { left: 9, top: 13, transform: [{ rotate: "-48deg" }] }]} />
          <View style={[st.citirCizgi, { left: 18, top: 26, transform: [{ rotate: "62deg" }] }]} />
        </Animated.View>
      </BulutKutu>
    </Animated.View>
  );
}

function BulutKutu({ yer, children }: { yer: { value: Yer }; children: React.ReactNode }) {
  const s = useAnimatedStyle(() => {
    const p = yer.value;
    const w = p ? p.w : 0;
    return { transform: [{ translateX: w / 2 - BULUT_W / 2 + 20 }, { translateY: -BULUT_TABAN - (BULUT_H * (1 + BULUT_OLCEK)) / 2 }, { scale: BULUT_OLCEK }] };
  });
  return <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: BULUT_W, height: BULUT_H }, s]}>{children}</Animated.View>;
}

/** Anten yeri (kulenin solundan, dünya birimi). Şimşek hedefi index.tsx'te aynı formülle bulunur. */
export function antenX(w: number) {
  "worklet";
  return w + 14; // kapağın sağ ucunun hemen dışı (saçak); Amca'nın gövdesinden uzak dursun
}
function AntenView({ yer, renk }: { yer: { value: Yer }; renk: string }) {
  const s = useAnimatedStyle(() => {
    const p = yer.value;
    return { transform: [{ translateX: antenX(p ? p.w : 0) }] };
  });
  return (
    <Animated.View style={[{ position: "absolute", left: 0, top: -ANTEN_H, width: 0, height: ANTEN_H }, s]}>
      <View style={{ position: "absolute", left: -2.5, top: 0, width: 5, height: ANTEN_H, backgroundColor: renk, borderRadius: 2 }} />
      <View style={{ position: "absolute", left: -20, top: 8, width: 40, height: 5, backgroundColor: renk, borderRadius: 2, transform: [{ rotate: "-8deg" }] }} />
      <View style={{ position: "absolute", left: -14, top: 22, width: 28, height: 5, backgroundColor: renk, borderRadius: 2, transform: [{ rotate: "-8deg" }] }} />
      <View style={{ position: "absolute", left: -9, top: 35, width: 18, height: 4, backgroundColor: renk, borderRadius: 2, transform: [{ rotate: "-8deg" }] }} />
    </Animated.View>
  );
}

// ---- Şimşek (dünya koordinatı; yalnız çarpma anında çizilir) ----
export type Simsek = { k: number; x: number; y0: number; y1: number; zemin: number; anten: boolean };
export function simsekKur(k: number, p: Plat, amcaX: number, amcaYariGen: number): Simsek {
  const ax = p.x + antenX(p.width);
  const anten = amcaX < ax - amcaYariGen * 0.6;
  // Amca antenin dibindeyse şimşek kulenin öbür ucuna (kıl payı) düşer.
  const x = anten ? ax : p.x + 6;
  return { k, x, y0: p.topY - BULUT_TABAN - 8, y1: anten ? p.topY - ANTEN_H : p.topY, zemin: p.topY, anten };
}
/** KÖMÜR AMCA: ikinci şimşek doğrudan Amca'nın başına iner (x = gövde ortası, y1 = baş tepesi). */
export function simsekVur(k: number, p: Plat, amcaX: number, basY: number): Simsek {
  return { k, x: amcaX, y0: p.topY - BULUT_TABAN - 8, y1: basY, zemin: p.topY, anten: false };
}
// Zikzak hedefin sağında kalır (Amca hep solda): ıskalama net okunsun.
const ZIG = [[34, 0], [6, 0.3], [40, 0.52], [10, 0.76], [24, 0.88], [0, 1]] as const;

export function SimsekView({ s, yT }: { s: Simsek; yT: SharedValue<number> }) {
  const L = s.y1 - s.y0;
  const yon = s.anten ? 1 : -1; // yedek hedefte (kulenin sol ucu) zikzak sola açılır
  const pts = ZIG.map(([dx, f]) => ({ x: s.x + dx * yon, y: s.y0 + L * f }));
  const seg = pts.slice(1).map((b, i) => {
    const a = pts[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    return { cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, len, ang };
  });
  // Şimşek 0–290 ms görünür (tek parça, titremez: ek flaş sayılmasın).
  const gor = useAnimatedStyle(() => {
    const t = yT.value * BULUT_SAHNE_MS;
    return { opacity: t > 0 && t < 290 ? 1 : 0 };
  });
  // Çarpma noktasında kıvılcım ışınları: 0–350 ms büyür ve söner.
  const kiv = useAnimatedStyle(() => {
    const t = yT.value * BULUT_SAHNE_MS;
    const u = Math.min(1, t / 350);
    return { opacity: t > 0 && t < 350 ? 1 - u : 0, transform: [{ scale: 0.6 + 0.8 * u }] };
  });
  // Yerel parıltı (anten çevresi) flaşla aynı eğri.
  const par = useAnimatedStyle(() => ({ opacity: 0.55 * flasEgri(yT.value * BULUT_SAHNE_MS) }));
  // İs lekesi: hemen belirir, 1,2 sn'den sonra söner.
  const is = useAnimatedStyle(() => {
    const t = yT.value * BULUT_SAHNE_MS;
    return { opacity: t <= 0 ? 0 : t < 1200 ? 0.75 : Math.max(0, 0.75 * (1 - (t - 1200) / 1000)) };
  });
  return (
    <>
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: s.x - 90, top: s.y1 - 90, width: 180, height: 180, borderRadius: 90, backgroundColor: FLAS_RENK }, par]} />
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: s.x - 22, top: s.zemin - 7, width: 44, height: 12, borderRadius: 6, backgroundColor: "#1b1512" }, is]} />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, gor]}>
        {seg.map((g, i) => (
          <View key={`d${i}`} style={{ position: "absolute", left: g.cx - (g.len + 8) / 2, top: g.cy - 9, width: g.len + 8, height: 18, borderRadius: 9, backgroundColor: "#3b2a22", transform: [{ rotate: `${g.ang}deg` }] }} />
        ))}
        {seg.map((g, i) => (
          <View key={`a${i}`} style={{ position: "absolute", left: g.cx - (g.len + 2) / 2, top: g.cy - 4.5, width: g.len + 2, height: 9, borderRadius: 4.5, backgroundColor: "#ffd84a", transform: [{ rotate: `${g.ang}deg` }] }} />
        ))}
      </Animated.View>
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: s.x, top: s.y1, width: 0, height: 0 }, kiv]}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <View key={a} style={{ position: "absolute", left: -3, top: -3, width: 6, height: 6, transform: [{ rotate: `${a}deg` }, { translateX: 30 }] }}>
            <View style={{ position: "absolute", left: -10, top: 0, width: 20, height: 6, borderRadius: 3, backgroundColor: "#ffd84a" }} />
          </View>
        ))}
      </Animated.View>
    </>
  );
}

/** Flaş eğrisi (0..1): 40 ms çıkış, 120 ms tepe, 200 ms sönüm. Tek flaş. */
export function flasEgri(t: number) {
  "worklet";
  if (t <= 0) return 0;
  if (t < 40) return t / 40;
  if (t < 120) return 1;
  if (t < 320) return 1 - (t - 120) / 200;
  return 0;
}

/** Ekran flaşı (ekran koordinatı). Hareketi Azalt açıksa tepe 0 verilir. */
export function FlasKatman({ yT, tepe }: { yT: SharedValue<number>; tepe: number }) {
  const s = useAnimatedStyle(() => ({ opacity: tepe * flasEgri(yT.value * BULUT_SAHNE_MS) }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: FLAS_RENK }, s]} />;
}

// ---- Diken diken bıyık ve saç (mevcut Amca çiziminin üstüne kodla; yeni PNG yok) ----
// Koordinatlar charge-000 poz pikseli (516×1103, ayak pivotu 308,1103): saç tepesi ~y 40–110, bıyık uçları ~(270,400)/(485,385).
const SAC: [number, number, number, number][] = [
  // [x, y, açı (derece; 0 = yukarı), boy]
  [70, 150, -62, 150], [110, 92, -40, 170], [170, 52, -18, 180], [235, 34, 0, 185], [300, 38, 16, 175], [360, 66, 34, 160], [405, 110, 55, 130],
];
const BIYIK: [number, number, number, number][] = [
  [272, 402, -125, 120], [300, 418, -150, 110], [350, 425, 175, 100], [410, 420, 155, 105], [460, 404, 130, 115], [488, 380, 100, 120],
];
export function DikenKatman({ px, py, poseCharge, diken, saat, scale, feetCenterOffset, feetHalf, renk, komur, tepki }: {
  px: SharedValue<number>; py: SharedValue<number>; poseCharge: SharedValue<number>; diken: SharedValue<number>; saat: SharedValue<number>;
  komur?: SharedValue<number>; tepki?: SharedValue<number>;
  scale: number; feetCenterOffset: number; feetHalf: number; renk: string;
}) {
  const s = useAnimatedStyle(() => {
    const o = diken.value;
    if (o <= 0) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }, { scale }] };
    // Şarj pozları kısalır (1103 → 892 px); baş o kadar aşağı iner.
    const c = Math.max(0, Math.min(1, poseCharge.value));
    const kisalma = Math.round(c * 8) * 26.4;
    // KÖMÜR AMCA: duruş/şarj pozlarındaki Kıvılcım çizimlerinin saçı zaten diken; kod dikenleri orada söner.
    const gizle = komur && (tepki ? tepki.value : 0) <= 3 ? komur.value : 0;
    const titre = Math.sin(saat.value / 38) * 1.6;
    return {
      opacity: o * (1 - gizle),
      transform: [
        { translateX: px.value + feetCenterOffset - 308 * scale + titre },
        { translateY: py.value + feetHalf - 1103 * scale + kisalma * scale },
        { scale },
      ],
    };
  });
  // Kutu 516×1103 poz pikseli; ölçek dönüşümü sol üst köşeden olsun diye kutu (0,0)'da, ölçek merkezi düzeltmesi translate'te.
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 516, height: 1103, transformOrigin: "0% 0%" }, s]}>
      {SAC.map(([x, y, a, b], i) => (
        <View key={`s${i}`} style={{ position: "absolute", left: x - 12, top: y - b, width: 24, height: b, transformOrigin: "50% 100%", transform: [{ rotate: `${a}deg` }] }}>
          <View style={{ position: "absolute", left: 4, top: 0, width: 16, height: b, borderRadius: 8, backgroundColor: renk }} />
        </View>
      ))}
      {BIYIK.map(([x, y, a, b], i) => (
        <View key={`b${i}`} style={{ position: "absolute", left: x - 11, top: y - b, width: 22, height: b, transformOrigin: "50% 100%", transform: [{ rotate: `${a}deg` }] }}>
          <View style={{ position: "absolute", left: 4, top: 0, width: 14, height: b, borderRadius: 7, backgroundColor: renk }} />
        </View>
      ))}
    </Animated.View>
  );
}

const st = StyleSheet.create({
  yuva: { position: "absolute", left: 0, top: 0, width: 0, height: 0 },
  citir: { position: "absolute", left: 120, top: 40, width: 40, height: 50 },
  citirCizgi: { position: "absolute", width: 22, height: 6, borderRadius: 3, backgroundColor: "#ffe08a" },
});
