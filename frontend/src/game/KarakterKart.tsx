// SATILIK KARAKTER kartı (2026-12-11): menüden açılır. Amca her zaman seçilebilir; Mafya Babası kalıcı satın almayla açılır.
// Ödeme Apple'ın kendi sayfasında (CayKart ile aynı yol). Yalnız görünüş; oyunu kolaylaştırmaz.
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View, type ScrollViewInstance } from "react-native";
import { NoClipImage as Image } from "./NoClipImage";
import * as GameCenter from "../../modules/byzantion-gamecenter/src";
import { GOLGE_URUN, KARAKTERLER, MAFYA_TEST_ACIK, type Karakter } from "./karakter";
import { KarakterOnizle } from "./KarakterOnizle";

const GOLGE_KART_GORSEL = require("@/assets/characters/golge/golge-3.png");

export function KarakterKart({ styles, ilkOnizle = null, golgeAcik = true, onGolgeAcik, secili, sahip, onSec, onSahip, onClose }: {
  styles: any; ilkOnizle?: Karakter | null; golgeAcik?: boolean; onGolgeAcik?: (a: boolean) => void; secili: Karakter; sahip: string[]; onSec: (k: Karakter) => void; onSahip: (ids: string[]) => void; onClose: () => void;
}) {
  const [fiyat, setFiyat] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [not, setNot] = useState("");
  const urunler = [...KARAKTERLER.flatMap((k) => (k.urun ? [k.urun] : [])), GOLGE_URUN];

  const [fiyatYok, setFiyatYok] = useState(false);
  const [deneme, setDeneme] = useState(0);
  const [onizle, setOnizle] = useState<Karakter | null>(ilkOnizle);
  useEffect(() => {
    let live = true;
    // Satın alma kapalıysa (Ekran Süresi) fiyat getirme; CayKart ile aynı kural (IAP-88).
    if (!GameCenter.storeCanPay()) {
      setNot("Bu cihazda satın alma kapalı (Ekran Süresi). Ayarlardan açılabilir.");
      return;
    }
    setFiyatYok(false);
    GameCenter.storeProducts(urunler).then((ps) => {
      if (!live) return;
      const m: Record<string, string> = {};
      ps.forEach((p) => { m[p.id] = p.price; });
      setFiyat(m);
      // Kilitli ürünlerden biri bile fiyatsız kalırsa düğmesi "…" kalıp susmasın; tekrar dene çıksın (2026-12-22).
      setFiyatYok(urunler.some((u) => !acik(u) && !m[u]));
    });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deneme]);

  const acik = (urun?: string) => !urun || MAFYA_TEST_ACIK || sahip.includes(urun);

  const al = async (k: Karakter | null, urun: string) => {
    if (busy) return;
    setBusy(urun); setNot("");
    const r = await GameCenter.storePurchase(urun);
    setBusy(null);
    if (r.status === "purchased") { onSahip(Array.from(new Set([...sahip, urun]))); if (k) onSec(k); else onGolgeAcik?.(true); }
    else if (r.status === "pending") setNot("Onay bekleniyor. Onaylanınca karakter açılır.");
    else if (r.status === "error") setNot("Şu an olmadı. Biraz sonra yine dene.");
  };

  // Alttaki yazı çıkınca liste kısalır ve son satır (Gölge) yarıda kalıyordu (build 46 telefon kaydı); sona kaydır.
  const liste = useRef<ScrollViewInstance>(null);
  useEffect(() => { if (not) requestAnimationFrame(() => liste.current?.scrollToEnd({ animated: true })); }, [not]);

  const geriYukle = async () => {
    if (busy) return;
    setBusy("restore"); setNot("");
    const r = await GameCenter.storeRestore();
    setBusy(null);
    if (r === null) { setNot("Şu an olmadı. Bağlantıyı kontrol edip yine dene."); return; }
    const ids = r.filter((i) => urunler.includes(i));
    // Yalnız ekler; iade onStoreUpdate (revoked) ile düşer.
    onSahip(Array.from(new Set([...sahip, ...ids])));
    setNot(ids.length ? "Satın aldıkların geri geldi." : "Bu hesapta satın alınmış karakter bulunamadı.");
  };

  return (
    <View style={styles.albumOverlay} testID="karakter-kart">
      <View style={[styles.albumCard, { maxHeight: "90%" }]}>{/* Gölge satırı büyük telefonda kaydırmadan görünsün */}
        <Text style={styles.albumTitle}>Karakter</Text>
        <Text style={[styles.albumSub, { textAlign: "center" }]}>Yalnız görünüş değişir; zıplama ve puan aynı.</Text>
        {/* DISKO-KOD (2026-12-12): beş karakter kartın %82 sınırını aşabilir; liste kayar, başlık ve Kapat sabit kalır. */}
        <ScrollView ref={liste} style={{ flexGrow: 0, flexShrink: 1 }} showsVerticalScrollIndicator={false}>
        {KARAKTERLER.map((k) => {
          const a = acik(k.urun);
          const sec = secili === k.id;
          return (
            <View key={k.id}>
            <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8, gap: 10 }}>
              <Image source={k.gorsel} style={{ width: 44, height: 88 }} resizeMode="contain" fadeDuration={0} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[styles.albumName, { textAlign: "left", fontSize: 16, marginTop: 0 }]}>{k.ad}</Text>
                <Text style={[styles.albumSub, { textAlign: "left", marginBottom: 0 }]}>{k.aciklama}</Text>
                {k.id !== "amca" && (
                  <Pressable testID={`karakter-onizle-ac-${k.id}`} hitSlop={8} onPress={() => setOnizle(onizle === k.id ? null : k.id)} style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    <Text style={styles.goLink}>{onizle === k.id ? "Gizle" : "▶ Önizle"}</Text>
                  </Pressable>
                )}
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
            {onizle === k.id && k.id !== "amca" && <KarakterOnizle id={k.id} />}
            </View>
          );
        })}
        {/* GÖLGE İŞİ BIRAKTI (2026-12-22): düşüş kozmetiği; karakter değil, Amca ile terliğin yerine oynar. */}
        <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8, gap: 10, borderTopWidth: 1, borderColor: "rgba(110,70,50,0.18)", marginTop: 4 }}>
          <Image source={GOLGE_KART_GORSEL} style={{ width: 44, height: 88 }} resizeMode="contain" fadeDuration={0} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={[styles.albumName, { textAlign: "left", fontSize: 16, marginTop: 0 }]}>Gölge İşi Bıraktı</Text>
            <Text style={[styles.albumSub, { textAlign: "left", marginBottom: 0 }]}>Sen düşersin, gölgen karşı çatıya iner, valizini alıp gider. Amca ile.</Text>
          </View>
          {acik(GOLGE_URUN) ? (
            <Pressable testID="golge-ac-kapa" onPress={() => onGolgeAcik?.(!golgeAcik)}
              style={({ pressed }) => [styles.modeBtn, { width: undefined, marginTop: 0, paddingVertical: 8, paddingHorizontal: 14, minWidth: 92 }, pressed && styles.playBtnPressed]}>
              <Text style={[styles.modeBtnText, { color: golgeAcik ? "#2f7d4f" : "#8a8a8a" }]}>{golgeAcik ? "Açık ✓" : "Kapalı"}</Text>
            </Pressable>
          ) : (
            <Pressable testID="golge-al" disabled={!fiyat[GOLGE_URUN] || !!busy} onPress={() => al(null, GOLGE_URUN)}
              style={({ pressed }) => [styles.modeBtn, { width: undefined, marginTop: 0, paddingVertical: 8, paddingHorizontal: 14, minWidth: 92, opacity: fiyat[GOLGE_URUN] ? 1 : 0.5 }, pressed && styles.playBtnPressed]}>
              {busy === GOLGE_URUN ? <ActivityIndicator color="#c0472b" /> : <Text style={[styles.modeBtnText, { color: "#c0472b" }]}>{fiyat[GOLGE_URUN] ?? "…"}</Text>}
            </Pressable>
          )}
        </View>
        </ScrollView>
        {!!not && <Text style={[styles.albumSub, { textAlign: "center", marginTop: 6 }]}>{not}</Text>}
        {fiyatYok && (
          <Pressable onPress={() => setDeneme((n) => n + 1)} hitSlop={8} testID="karakter-fiyat-tekrar" style={{ alignSelf: "center", marginTop: 6 }}>
            <Text style={[styles.albumSub, { textAlign: "center", marginBottom: 0 }]}>Fiyatlar gelmedi. <Text style={styles.goLink}>Tekrar dene</Text></Text>
          </Pressable>
        )}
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
