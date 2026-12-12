// SATILIK KARAKTER kartı (2026-12-11): menüden açılır. Amca her zaman seçilebilir; Mafya Babası kalıcı satın almayla açılır.
// Ödeme Apple'ın kendi sayfasında (CayKart ile aynı yol). Yalnız görünüş; oyunu kolaylaştırmaz.
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from "react-native";
import * as GameCenter from "../../modules/byzantion-gamecenter/src";
import { KARAKTERLER, MAFYA_TEST_ACIK, type Karakter } from "./karakter";

export function KarakterKart({ styles, secili, sahip, onSec, onSahip, onClose }: {
  styles: any; secili: Karakter; sahip: string[]; onSec: (k: Karakter) => void; onSahip: (ids: string[]) => void; onClose: () => void;
}) {
  const [fiyat, setFiyat] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [not, setNot] = useState("");
  const urunler = KARAKTERLER.flatMap((k) => (k.urun ? [k.urun] : []));

  useEffect(() => {
    let live = true;
    // Satın alma kapalıysa (Ekran Süresi) fiyat getirme; CayKart ile aynı kural (IAP-88).
    if (!GameCenter.storeCanPay()) {
      setNot("Bu cihazda satın alma kapalı (Ekran Süresi). Ayarlardan açılabilir.");
      return;
    }
    GameCenter.storeProducts(urunler).then((ps) => {
      if (!live) return;
      const m: Record<string, string> = {};
      ps.forEach((p) => { m[p.id] = p.price; });
      setFiyat(m);
    });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const acik = (urun?: string) => !urun || MAFYA_TEST_ACIK || sahip.includes(urun);

  const al = async (k: Karakter, urun: string) => {
    if (busy) return;
    setBusy(urun); setNot("");
    const r = await GameCenter.storePurchase(urun);
    setBusy(null);
    if (r.status === "purchased") { onSahip(Array.from(new Set([...sahip, urun]))); onSec(k); }
    else if (r.status === "pending") setNot("Onay bekleniyor. Onaylanınca karakter açılır.");
    else if (r.status === "error") setNot("Şu an olmadı. Biraz sonra yine dene.");
  };

  const geriYukle = async () => {
    if (busy) return;
    setBusy("restore"); setNot("");
    const ids = (await GameCenter.storeRestore()).filter((i) => urunler.includes(i));
    setBusy(null);
    onSahip(ids);
    setNot(ids.length ? "Karakterlerin geri geldi." : "Bu hesapta satın alınmış karakter bulunamadı.");
  };

  return (
    <View style={styles.albumOverlay} testID="karakter-kart">
      <View style={styles.albumCard}>
        <Text style={styles.albumTitle}>Karakter</Text>
        <Text style={[styles.albumSub, { textAlign: "center" }]}>Yalnız görünüş değişir; zıplama ve puan aynı.</Text>
        {/* DISKO-KOD (2026-12-12): beş karakter kartın %82 sınırını aşabilir; liste kayar, başlık ve Kapat sabit kalır. */}
        <ScrollView style={{ flexGrow: 0, flexShrink: 1 }} showsVerticalScrollIndicator={false}>
        {KARAKTERLER.map((k) => {
          const a = acik(k.urun);
          const sec = secili === k.id;
          return (
            <View key={k.id} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8, gap: 10 }}>
              <Image source={k.gorsel} style={{ width: 44, height: 88 }} resizeMode="contain" fadeDuration={0} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[styles.albumName, { textAlign: "left", fontSize: 16, marginTop: 0 }]}>{k.ad}</Text>
                <Text style={[styles.albumSub, { textAlign: "left", marginBottom: 0 }]}>{k.aciklama}</Text>
              </View>
              {sec ? (
                <Text style={[styles.albumName, { color: "#2f7d4f" }]}>Seçili ✓</Text>
              ) : a ? (
                <Pressable testID={`karakter-sec-${k.id}`} onPress={() => onSec(k.id)}
                  style={({ pressed }) => [styles.modeBtn, { width: undefined, marginTop: 0, paddingVertical: 8, paddingHorizontal: 14, minWidth: 92 }, pressed && styles.playBtnPressed]}>
                  <Text style={[styles.modeBtnText, { color: "#c0472b" }]}>Seç</Text>
                </Pressable>
              ) : (
                <Pressable testID={`karakter-al-${k.id}`} disabled={!fiyat[k.urun!] || !!busy} onPress={() => al(k.id, k.urun!)}
                  style={({ pressed }) => [styles.modeBtn, { width: undefined, marginTop: 0, paddingVertical: 8, paddingHorizontal: 14, minWidth: 92, opacity: fiyat[k.urun!] ? 1 : 0.5 }, pressed && styles.playBtnPressed]}>
                  {busy === k.urun ? <ActivityIndicator color="#c0472b" /> : <Text style={[styles.modeBtnText, { color: "#c0472b" }]}>{fiyat[k.urun!] ?? "…"}</Text>}
                </Pressable>
              )}
            </View>
          );
        })}
        </ScrollView>
        {!!not && <Text style={[styles.albumSub, { textAlign: "center", marginTop: 6 }]}>{not}</Text>}
        <Pressable onPress={geriYukle} hitSlop={8} testID="karakter-geri-yukle" style={{ alignSelf: "center", marginTop: 8 }}>
          {busy === "restore" ? <ActivityIndicator color="#6e4632" /> : <Text style={styles.goLink}>Satın alımları geri yükle</Text>}
        </Pressable>
        <Pressable style={({ pressed }) => [styles.trPlayBtn, { marginTop: 12 }, pressed && styles.playBtnPressed]} onPress={onClose}>
          <Text style={styles.playBtnText}>Kapat</Text>
        </Pressable>
      </View>
    </View>
  );
}
