// TERLİK FIRLATMA (2026-12-05, kullanıcı: "terliği mesela ekrana yüzümüze doğru fırlatsa terlik yaklaştıkça
// büyüsün en sonunda ekranı çatlatsın"). Düşüşte amca terliğini ekrana fırlatır: terlik aşağıdan, amcanın
// düştüğü yerden gelir, yaklaştıkça büyür, camı çatlatır, sonra kayıp düşer. Çatlak kart açıkken de kalır.
// Yalnız ekran katmanında çizim; fizik/kamera/puan değişmez. Görseller: assets/terlik (Kıvılcım, kullanıcı kabulü 2026-12-05).
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";

export const TERLIK_FIRLAT_ON = true as boolean;
/** Terlik çarpana kadar geçen süre ve bitiş kartının bekleme süresi (ms). */
export const TERLIK_UCUS_MS = 720;
export const TERLIK_KART_MS = 1700;

// TERLIK-FIRLAT görsel teslimi (Kıvılcım, 2026-12-05, kullanıcı: "Terlik + B (yoğun)"):
// terlik.png 434x600 (taban bize dönük anne terliği), catlak-cam.png 798x1972 (yoğun cam kırığı, merkez x %48,9 y %39).
const TERLIK_IMG = require("../../assets/terlik/terlik.png");
const CATLAK_IMG = require("../../assets/terlik/catlak-cam.png");
// KASILMA-DUSUS (2026-12-07): kart açıkken çatlak %65 opaklıkta tam ekran kalıyordu; iOS bunu her karede ekran dışı
// çiziyordu. %65 sürümün alfası görsele gömülü; geçişten sonra iki katman da opaklık 0 ya da 1'de durur.
const CATLAK_65_IMG = require("../../assets/terlik/catlak-cam-65.png");
/** Ana ekranın ön yüklemesine eklenir (ilk düşüşte çözme olmasın). */
export const TERLIK_ON_YUKLE = [TERLIK_IMG, CATLAK_IMG, CATLAK_65_IMG];
const BOY = 130; // terliğin çizim boyu (nokta); uçuşta 0.12x → 4.2x ölçeklenir
const ORAN = 434 / 600;
// EDİTÖR İNCELEMESİ (2026-12-05, kullanıcı: "çarptığı yer ile çatlak arasında tutarsızlık"): 3 editör ortak bulgu —
// çatlak terliğin ARKASINDA çiziliyordu ve terlik 4,2x büyüyüp merkezi örtüyordu. Düzeltme: çatlak önde (cam bize
// daha yakın), son ölçek ~2,5x, dönüş çarpmadan önce oturur, sarsıntı terlik+cam ortak, kısa ezilme, camdan sıyrılarak düşer.
const CAT_MX = 0.489, CAT_MY = 0.383; // ölçülen kırılma merkezi (alfa/parlaklık taraması)
const HIT_STOP_MS = 120; // çarpmada terlik camda kısa durur
const SIYRIL_MS = 160; // camda yapışık yavaş kayma

// MAFYA (2026-12-11): Mafya Babası seçiliyse terlik yerine keman kutusu fırlar (img/oran); boy aynı.
// KORSAN (2026-12-12): `yapisir` -> harita camdan düşmez, yapışık kalır (X çatlağın ortasında), kart açılınca çatlakla birlikte solar.
// DISKO (2026-12-12): `img2` -> çarpmadan sonra iki kare değişerek döner (disko topu), kart açılınca durur.
export function TerlikFirlat({ startX, W, H, img = TERLIK_IMG, img2, oran = ORAN, boy = BOY, silinir = false, yapisir = false, buyu = false, startY, sc0 = 0.12 }: { startX: number; startY?: number; sc0?: number; buyu?: boolean; W: number; H: number; img?: number; img2?: number; oran?: number; boy?: number; silinir?: boolean; yapisir?: boolean }) {
  const [kare2, setKare2] = useState(false);
  useEffect(() => {
    if (!img2) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    const bas = setTimeout(() => { iv = setInterval(() => setKare2((k) => !k), 140); }, TERLIK_UCUS_MS + HIT_STOP_MS);
    const son = setTimeout(() => { if (iv) clearInterval(iv); }, TERLIK_KART_MS);
    return () => { clearTimeout(bas); clearTimeout(son); if (iv) clearInterval(iv); };
  }, [img2]);
  const t = useSharedValue(0); // 0..1 uçuş
  const cat = useSharedValue(0); // çatlak görünürlüğü
  const sars = useSharedValue(0); // çarpma sarsıntısı (terlik + cam birlikte)
  const ez = useSharedValue(0); // çarpma ezilmesi 0..1..0
  const dus = useSharedValue(0); // çarptıktan sonra camdan sıyrılıp düşme
  const flas = useSharedValue(0); // çarpma anı beyaz parlama
  const gl = useSharedValue(0); // CADI büyü ekranı: çarpmada kısa parazit kayması
  const cx = W * CAT_MX, cy = H * CAT_MY;

  useEffect(() => {
    t.value = withTiming(1, { duration: TERLIK_UCUS_MS, easing: Easing.in(Easing.quad) });
    // Kart açılınca çatlak solar (kartın yazısı okunsun), ama cam kırık kalır.
    // MAFYA: adamlar silerken çatlak erir (silme UCUS+370'te başlar, kart açılmadan biter).
    cat.value = withDelay(TERLIK_UCUS_MS, silinir
      ? withSequence(withTiming(1, { duration: 30 }), withDelay(420, withTiming(0, { duration: 700, easing: Easing.in(Easing.quad) })))
      : withSequence(withTiming(1, { duration: 30 }), withDelay(TERLIK_KART_MS - TERLIK_UCUS_MS - 30, withTiming(0, { duration: 300 }))));
    flas.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(0.5, { duration: 30 }), withTiming(0, { duration: 200 })));
    sars.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(1, { duration: 40 }), withTiming(-0.7, { duration: 60 }), withTiming(0.4, { duration: 60 }), withTiming(0, { duration: 80 })));
    if (buyu) gl.value = withDelay(TERLIK_UCUS_MS, withSequence(...[1, -0.6, 0.8, -1, 0.4, -0.3, 0].map((v) => withTiming(v, { duration: 60 }))));
    ez.value = withDelay(TERLIK_UCUS_MS, withSequence(withTiming(1, { duration: 35 }), withTiming(0, { duration: 90, easing: Easing.out(Easing.quad) })));
    if (!yapisir) dus.value = withDelay(TERLIK_UCUS_MS + HIT_STOP_MS, withSequence(
      withTiming(0.03, { duration: SIYRIL_MS, easing: Easing.linear }),
      withTiming(1, { duration: 620, easing: Easing.in(Easing.quad) }),
    ));
  }, [t, cat, sars, ez, dus, flas, gl, silinir, yapisir, buyu]);

  const terlikStil = useAnimatedStyle(() => {
    const u = t.value;
    const x0 = startX, y0 = startY ?? H + 60; // CADI: süpürge cadının elinden kalkar
    // Önce yukarı kavis, sonra ekrana (bize) doğru büyüyerek merkeze.
    const x = x0 + (cx - x0) * u;
    const y = y0 + (cy - y0) * u - Math.sin(u * Math.PI) * H * 0.18;
    const sc = sc0 + (2.52 - sc0) * u * u; // sc0: başlangıç boyu (Cadı süpürgesi elindeki boydan kalkar)
    const rot = 540 * (1 - u) * (1 - u) + 14; // dönüş çarpmadan önce oturur, taban cama düz değer
    const d = dus.value;
    const e = ez.value;
    return {
      opacity: yapisir && u >= 1 ? cat.value : 1,
      transform: [
        { translateX: x - (boy * oran) / 2 },
        { translateY: y - boy / 2 + d * H * 1.05 },
        { rotate: `${rot + d * 8}deg` },
        { scaleX: sc * (1 + 0.08 * e) },
        { scaleY: sc * (1 - 0.08 * e) },
      ],
    };
  });
  const flasStil = useAnimatedStyle(() => ({ opacity: flas.value }));
  const sarsStil = useAnimatedStyle(() => ({ transform: [{ translateX: sars.value * 10 }, { translateY: sars.value * -6 }] }));
  const catlakStil = useAnimatedStyle(() => ({ opacity: cat.value }));
  const serit = (k: number) => useAnimatedStyle(() => ({ transform: [{ translateX: gl.value * 60 * k }] })); // eslint-disable-line react-hooks/rules-of-hooks
  const seritler = [serit(1), serit(-1.4), serit(0.8)];

  // Katman sırası: terlik (camın arkasında) → çatlak (camın üstünde) → beyaz parlama. Sarsıntı ikisine birlikte.
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 95 }}>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, sarsStil]}>
        {buyu && (
          // CADI (2026-12-15, kullanıcı: "cam kırılması olmasın, ekran büyülensin … mavi ekran … o hale gelse"):
          // cam çatlamaz; ekran mavi hata ekranına döner, çarpmada şeritler kayar. Süpürge önünde düşer.
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: "#2337b8", justifyContent: "center", paddingHorizontal: 28 }, catlakStil]}>
            <Text style={{ color: "#fff", fontFamily: "Menlo", fontSize: 30, fontWeight: "700", marginBottom: 18 }}>BÜYÜ HATASI</Text>
            <Text style={{ color: "#fff", fontFamily: "Menlo", fontSize: 15, lineHeight: 22 }}>{"Ekranınız bir cadı tarafından büyülendi.\n\nSüpürge kodu: 0xCADI\nDurum: kurbağaya dönüştürülüyor... %13\n\nYeniden başlatmak için bir daha zıplayın."}</Text>
            {[0.22, 0.5, 0.71].map((y, i) => (
              <Animated.View key={i} style={[{ position: "absolute", left: -40, top: H * y, width: W + 80, height: 10 + 8 * i, backgroundColor: ["#7a2fd0", "#3fd06a", "#e04fd0"][i], opacity: 0.55 }, seritler[i]]} />
            ))}
          </Animated.View>
        )}
        <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, terlikStil]}>
          <Image source={kare2 && img2 ? img2 : img} style={{ width: boy * oran, height: boy }} contentFit="contain" cachePolicy="memory-disk" transition={0} />
        </Animated.View>
        {!buyu && <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H }, catlakStil]}>
          <Image source={CATLAK_IMG} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} contentFit="fill" cachePolicy="memory-disk" transition={0} />
        </Animated.View>}
      </Animated.View>
      <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: buyu ? "#b46cff" : "#fff" }, flasStil]} />
    </View>
  );
}

// EDITOR-INCELEME-TUR7 (2026-12-08, 4/4 editör: "çatlak bitiş kartının üstünde, skor ve lakap okunmuyor"):
// kart açıkken kalan %65 çatlak ayrı katmanda, bitiş kartı örtüsünün (goOverlay, zIndex 32) ARKASINDA çizilir.
// Uçuş, çarpma ve tam çatlak yukarıdaki katmanda (zIndex 95) aynen kalır.
export const TERLIK_IZ_Z = 31;
export function TerlikCatlakIz({ W, H }: { W: number; H: number }) {
  const op = useSharedValue(0);
  useEffect(() => {
    op.value = withDelay(TERLIK_KART_MS, withTiming(1, { duration: 300 }));
  }, [op]);
  const stil = useAnimatedStyle(() => ({ opacity: op.value }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: TERLIK_IZ_Z }, stil]}>
      <Image source={CATLAK_65_IMG} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} contentFit="fill" cachePolicy="memory-disk" transition={0} />
    </Animated.View>
  );
}
