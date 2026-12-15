// Ses deneme paneli: yalnız SES_DENEME paketinde görünür (bkz. sesDeneme.ts).
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { YUVALAR, secim } from "./sesDeneme";

const IPUCU = { tam: "tam isabet yap", gaz: "zıpla", kisik: "Korsan'la çok bas", inis: "bir çatıya in", cama: "Korsan'la düş", dusus: "düş", kzipla: "zıpla", kasiri: "çok bas" } as const;

export function SesDenemePanel({ bottom, onKarakter }: { bottom: number; onKarakter: (k: string) => void }) {
  const [, yenile] = useState(0);
  // Yuva bir karaktere aitse oyun o karaktere geçer (kullanıcı: "oyun amcayla başlıyor, karakterler gözükmüyor").
  const karakteriUygula = () => { const k = YUVALAR[secim.yuva].k; if (k) onKarakter(k); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(karakteriUygula, []);
  const y = YUVALAR[secim.yuva];
  const n = y.adaylar.length;
  const degis = (f: () => void) => { f(); yenile((k) => k + 1); };
  const Btn = ({ t, on }: { t: string; on: () => void }) => (
    <Pressable onPress={() => degis(on)} hitSlop={6} style={{ paddingHorizontal: 12, paddingVertical: 6, backgroundColor: "#ffffff22", borderRadius: 8 }}>
      <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>{t}</Text>
    </Pressable>
  );
  return (
    <View style={{ position: "absolute", bottom, left: 8, right: 8, zIndex: 999, backgroundColor: "#000000b8", borderRadius: 12, padding: 8, gap: 6 }} testID="ses-deneme">
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Btn t="◀" on={() => { secim.yuva = (secim.yuva + YUVALAR.length - 1) % YUVALAR.length; secim.aday = 1; karakteriUygula(); }} />
        <Text style={{ color: "#fff", fontSize: 15, fontWeight: "700" }}>{secim.yuva + 1}. {y.ad}</Text>
        <Btn t="▶" on={() => { secim.yuva = (secim.yuva + 1) % YUVALAR.length; secim.aday = 1; karakteriUygula(); }} />
      </View>
      <Pressable onPress={() => degis(() => { secim.oto = !secim.oto; })} style={{ alignSelf: "center" }}>
        <Text style={{ color: secim.oto ? "#8fe08f" : "#ccc", fontSize: 13, fontWeight: "700" }}>{secim.oto ? "Otomatik oyun: açık (durdurmak için dokun)" : "Otomatik oyun: kapalı (başlatmak için dokun)"}</Text>
      </Pressable>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Btn t="◀" on={() => { secim.aday = (secim.aday + n) % (n + 1); }} />
        <Text style={{ color: "#ffd54a", fontSize: 15, fontWeight: "700" }}>{secim.aday === 0 ? "Şimdiki ses" : `Aday ${secim.aday}/${n}`} · {IPUCU[y.tur]}</Text>
        <Btn t="▶" on={() => { secim.aday = (secim.aday + 1) % (n + 1); }} />
      </View>
    </View>
  );
}
