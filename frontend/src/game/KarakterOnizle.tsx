// KARAKTER ÖNİZLE (editör puanlaması 2026-12-16, kullanıcı: "Evet, senin sıranla başla"): satın almadan önce
// karakterin şakası görünsün. Yeni görsel yok; oyundaki kareler kısa bir döngüyle oynar (şarj → uçuş → düşüş → şaka).
import { useEffect, useMemo, useState } from "react";
import { Text, View } from "react-native";
import { NoClipImage as Image } from "./NoClipImage";
import type { Karakter } from "./karakter";
import { MAFYA_REPLIK } from "./karakter";

type Kare = { img: number; ms: number; y: number };
const W = 240, H = 190, BOY = 120;

const seri = (imgs: number[], ms: number, y0: number, y1: number): Kare[] =>
  imgs.map((img, i) => ({ img, ms, y: y0 + ((y1 - y0) * i) / Math.max(1, imgs.length - 1) }));

const KARELER: Record<Exclude<Karakter, "amca">, { sarj: number[]; ucus: number[]; dusus: number[] }> = {
  mafya: {
    sarj: [require("@/assets/characters/mafya/mafya-sarj-0.png"), require("@/assets/characters/mafya/mafya-sarj-2.png"), require("@/assets/characters/mafya/mafya-sarj-4.png"), require("@/assets/characters/mafya/mafya-sarj-6.png"), require("@/assets/characters/mafya/mafya-sarj-8.png")],
    ucus: [require("@/assets/characters/mafya/mafya-ucus-1.png"), require("@/assets/characters/mafya/mafya-ucus-3.png"), require("@/assets/characters/mafya/mafya-ucus-5.png")],
    dusus: [require("@/assets/characters/mafya/mafya-dusus-1.png"), require("@/assets/characters/mafya/mafya-dusus-2.png")],
  },
  cadi: {
    sarj: [require("@/assets/characters/cadi/cadi-sarj-0.png"), require("@/assets/characters/cadi/cadi-sarj-2.png"), require("@/assets/characters/cadi/cadi-sarj-4.png"), require("@/assets/characters/cadi/cadi-sarj-6.png"), require("@/assets/characters/cadi/cadi-sarj-8.png")],
    ucus: [require("@/assets/characters/cadi/cadi-ucus-1.png"), require("@/assets/characters/cadi/cadi-ucus-3.png"), require("@/assets/characters/cadi/cadi-ucus-5.png")],
    dusus: [require("@/assets/characters/cadi/cadi-dusus-1.png"), require("@/assets/characters/cadi/cadi-dusus-2.png")],
  },
  korsan: {
    sarj: [require("@/assets/characters/korsan/korsan-sarj-0.png"), require("@/assets/characters/korsan/korsan-sarj-2.png"), require("@/assets/characters/korsan/korsan-sarj-4.png"), require("@/assets/characters/korsan/korsan-sarj-6.png"), require("@/assets/characters/korsan/korsan-sarj-8.png")],
    ucus: [require("@/assets/characters/korsan/korsan-ucus-1.png"), require("@/assets/characters/korsan/korsan-ucus-3.png"), require("@/assets/characters/korsan/korsan-ucus-5.png")],
    dusus: [require("@/assets/characters/korsan/korsan-dusus-1.png"), require("@/assets/characters/korsan/korsan-dusus-2.png")],
  },
  disko: {
    sarj: [require("@/assets/characters/disko/disko-sarj-0.png"), require("@/assets/characters/disko/disko-sarj-2.png"), require("@/assets/characters/disko/disko-sarj-4.png"), require("@/assets/characters/disko/disko-sarj-6.png"), require("@/assets/characters/disko/disko-sarj-8.png")],
    ucus: [require("@/assets/characters/disko/disko-kel-ucus-1.png"), require("@/assets/characters/disko/disko-kel-ucus-3.png"), require("@/assets/characters/disko/disko-kel-ucus-5.png")],
    dusus: [require("@/assets/characters/disko/disko-kel-dusus-1.png"), require("@/assets/characters/disko/disko-kel-dusus-2.png")],
  },
};
const POLIS = require("@/assets/characters/mafya/mafya-polis.png");
const BANKNOT = [require("@/assets/characters/mafya/mafya-banknot-1.png"), require("@/assets/characters/mafya/mafya-banknot-2.png")];
const HARITA = require("@/assets/characters/korsan/korsan-harita.png");
const PERUK = require("@/assets/characters/disko/disko-peruk-cam.png");

const SAKA_MS = 2200;

/** Döngünün kareleri: şarj, uçuş (yükselir), düşüş (aşağı iner), sonda şaka karesi. */
function dongu(id: Exclude<Karakter, "amca">): Kare[] {
  const k = KARELER[id];
  const d = [...k.dusus, ...k.dusus, ...k.dusus];
  return [
    ...seri(k.sarj, 110, 0, 0),
    { img: k.sarj[k.sarj.length - 1], ms: 300, y: 0 },
    ...seri(k.ucus, 110, -20, -40),
    ...seri(d, 90, -30, 35),
    { img: k.dusus[1], ms: SAKA_MS, y: 35 },
  ];
}

export function KarakterOnizle({ id }: { id: Exclude<Karakter, "amca"> }) {
  const [i, setI] = useState(0);
  const kareler = useMemo(() => dongu(id), [id]);
  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % kareler.length), kareler[i].ms);
    return () => clearTimeout(t);
  }, [i, kareler]);
  const k = kareler[i];
  const saka = i === kareler.length - 1;
  const yazi = { color: "#fff", fontWeight: "700" as const, textAlign: "center" as const };
  return (
    <View testID={`karakter-onizle-${id}`} style={{ width: W, height: H, alignSelf: "center", borderRadius: 14, overflow: "hidden", backgroundColor: "#7fb3d8" }}>
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, backgroundColor: "#a5512f" }} />
      {!(saka && id === "cadi") && (
        <Image source={k.img} fadeDuration={0} resizeMode="contain"
          style={{ position: "absolute", width: BOY, height: BOY, left: (W - BOY) / 2, top: H - 34 - BOY + 8 + k.y }} />
      )}
      {saka && id === "mafya" && (<>
        <Image source={BANKNOT[0]} fadeDuration={0} resizeMode="contain" style={{ position: "absolute", width: 44, height: 30, left: 18, top: 24, transform: [{ rotate: "-14deg" }] }} />
        <Image source={BANKNOT[1]} fadeDuration={0} resizeMode="contain" style={{ position: "absolute", width: 44, height: 30, left: 70, top: 58, transform: [{ rotate: "11deg" }] }} />
        <Image source={POLIS} fadeDuration={0} resizeMode="contain" style={{ position: "absolute", width: 56, height: 145, right: 14, bottom: 26 }} />
        <Text style={[yazi, { position: "absolute", right: 8, top: 8, backgroundColor: "#1d2b4a", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }]}>{MAFYA_REPLIK}</Text>
      </>)}
      {saka && id === "cadi" && (
        <View style={{ flex: 1, backgroundColor: "#2337b8", justifyContent: "center", paddingHorizontal: 14 }}>
          <Text style={{ color: "#fff", fontFamily: "Menlo", fontSize: 18, fontWeight: "700", marginBottom: 8 }}>BÜYÜ HATASI</Text>
          <Text style={{ color: "#fff", fontFamily: "Menlo", fontSize: 10, lineHeight: 14 }}>{"Ekranınız bir cadı tarafından büyülendi.\n\nDurum: kurbağaya dönüştürülüyor... %13"}</Text>
        </View>
      )}
      {saka && id === "korsan" && (
        <Image source={HARITA} fadeDuration={0} resizeMode="contain" style={{ position: "absolute", width: 150, height: 126, left: (W - 150) / 2, top: 10, transform: [{ rotate: "-6deg" }] }} />
      )}
      {saka && id === "disko" && (
        <Image source={PERUK} fadeDuration={0} resizeMode="contain" style={{ position: "absolute", width: 92, height: 78, left: (W - 92) / 2, top: 6 }} />
      )}
    </View>
  );
}
