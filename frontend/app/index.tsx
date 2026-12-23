import { Image as CachedImage } from "expo-image";
import { Asset } from "expo-asset";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { StatusBar } from "expo-status-bar";
import { Fragment, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState as useStateReact } from "react";
import {
  type GestureResponderEvent,
  Platform,
  Pressable,
  Alert,
  AppState,
  Linking,
  ScrollView,
  Share,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  runOnJS,
  runOnUI,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useFrameCallback,
  useReducedMotion,
  useSharedValue,
  type SharedValue,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  withRepeat,
  cancelAnimation,
  Easing,
  interpolateColor,
  FadeIn,
  FadeOut,
  FadeInDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AmbientBirds } from "../src/game/AmbientBirds";
import { NO_IMAGE_CLIP, NoClipImage as Image, AnimatedNoClipImage } from "../src/game/NoClipImage";
import { ChargePoses } from "../src/game/ChargePoses";
import { CHARGE_POSES, REACTION_POSES, FAZ2_IFADE, dususKesin, DUSUS_KARE_MS } from "../src/game/character-pose";
import { PIJAMA_ON, HAT_SOURCE, SLIPPER_SOURCE, DOOR_CLOSED_SOURCE, DOOR_OPEN_SOURCE, DOOR_ASPECT, DOOR_HEIGHT_RATIO, DOOR_MS, DOOR_SINK, STEP_LIFT, PIJAMA_TEST_EARLY, TEST_START_TOWER } from "../src/game/pijama";
import { ANCHOR_SHIFT_PX, GLOBAL_VISUAL_SCALE, POSE_FEET_SPAN_PX } from "../src/game/character-pose";
import { AMBIENT_ON, AmbientEvents } from "../src/game/AmbientEvents";
import { POSTCARDS, POSTCARDS_KEY, POSTCARDS_ON, parseUnlocked } from "../src/game/postcards";
import { DAILY_KEY, DAILY_MAP, dailySeed, todayKey, todayLabel, type DailyRecord } from "../src/game/daily";
import { DURAK_SEFER, nextStopLine, reachedLine, stopName, stopTowerId, stopsPassed, NIGHT_STOP, FINAL_STOP, bridgeAt, bridgeFromFoot, bridgeArrivingAt, skyStepForStops, FIRST_STOP, GUNUN_HEDEFI_KEY, gununHedefDuragi, type GununHedefi } from "../src/game/stops";
const START_SKY = DURAK_SEFER ? skyStepForStops(stopsPassed(TEST_START_TOWER)) : 0;
import { SFX_ON, initSfx, playFart, playSfx, playTam, setGazKarakter, setSfxMuted, stopFart, stopSfx } from "../src/game/sfx";
import { GAME_OVER_LINE, QUIP_ON, multiJumpShout, oyunSonuSozu } from "../src/game/copy";
import { mahalleSes } from "../src/game/mahalleSes";
import { KARGA_ON, KARGA_TUNEMIS, KARGA_BAKIS, KARGA_YEM, KARGA_HAVALANMA, KARGA_FOOT_Y, KARGA_BOX_K, KARGA_MAX_Y, kargaSayisi, kargaTunek, kargaTunekAny, kargaBekle, kargaHedefTuru, kargaRngYap, kargaUcus, KARGA_TEST, KARGA_HAVUZ, KARGA_UCUS_MS } from "../src/game/karga";
import { CEPHE_HUCRE, CEPHE_DONEM_PX, CEPHE_BASLANGIC_PX } from "../src/game/cepheCesit";
import { MAHALLE_ON, MAHALLE_SPEECH_ON, CUMBA_SOURCE, CUMBA_KEDI_SOURCE, CUMBA_ASPECT, CUMBA_TEYZE_SOURCE, CUMBA_TEYZE_BAKIS_SOURCE, CUMBA_TEYZE_ASPECT, cumbaBox, MAHALLE_BOX, TEYZE_ASPECT, KEDI_ASPECT, KEDI_UYUYAN_FOOT, KEDI_DIK_FOOT, AMCA_ASPECT, COCUK_ASPECT, KEDI_GERINEN_ASPECT, KEDI_GRI_ASPECT, TEYZE_SOURCE, KEDI_SOURCE, AMCA_SOURCE, COCUK_SOURCE, KEDI_GERINEN_SOURCE, KEDI_GRI_SOURCE, KEDI_ADLARI, sakin, teyzeBox, kediBox, kediAdi, kediGri, kediGriNo, pencereAspect, pencereLafi, kediLafi, KEDI_DEFTER_KEY, mahalleKaynak, kediGorunum, kediGorunumNo, kadinNo, KADIN_KAYNAK, KEDI_YENI, KEDI_YENI_ASPECT, SAKIN_TOHUM, ILK_KEDI, ILK_KEDI_KULE } from "../src/game/mahalle";
import { OZEL_GUN_ON, OZEL_GUN_TEST_TAP, OZEL_GUNLER, OZEL_GUN_TEST_ORDER, todaysEvent } from "../src/game/ozelGun";
import { RIG_ON, rigUcus, rigInis } from "../src/game/rig";
import { RigAmca } from "../src/game/RigAmca";
import { ARA_KARE_ON, SAYFA_ON, GOVDE_ACI, TELAFI_MAX, TELAFI_SONUM, YUZ_DX, YUZ_DY, POZ_EN_AZ, INIS_TUT, INIS_SURE, DALIS_KAY } from "../src/game/hareket";
import { kolDurumu, ARA_KARE_EGIM, GECIS_SONUM, GECIS_DONME, GECIS_ESNE, SUZUL_DALGA, SUZUL_NEFES, SUZUL_HZ } from "../src/game/hareket";
import { HAREKET_ON, ucusEgim, ucusPoz, EGIM_HIZ, ESNE_BOY, ESNE_EN, SALLAN_DERECE, KABAR_ORAN, OHBE_MAX, SENDELE_ON, SENDELE_K0, SENDELE_MS, sendeleKareleri } from "../src/game/hareket";
import type { Mevsim } from "../src/game/mevsim-pozlar";
import BagajIstifi, { BAGAJ_ON, BAGAJ_TEST, BAGAJ_DURAK } from "../src/game/BagajIstifi";
import { SisKatmanlari, SIS_YENI_ON } from "../src/game/SisKatmanlari";
import { depo, useDepo, type Depo } from "../src/game/hudDepo";
import { usePerfKayit, PERF_KAYIT_ON, perfIz, perfIzler } from "../src/game/perfKayit";
import { FENER_ON, FENER_MIN, FENER_MAX, FENER_BOY, FENER_KAYNAK, FENER_BASLIK, FENER_ALT, FENER_BAS, FENER_TEST, SIS_KENAR_ON, fenerAktif } from "../src/game/fener";
import { TerlikFirlat, TerlikCatlakIz, TERLIK_FIRLAT_ON, TERLIK_UCUS_MS, TERLIK_KART_MS, TERLIK_ON_YUKLE } from "../src/game/TerlikFirlat";
// BULUTLU KULE · YILDIRIM denemesi (2026-12-09): bayrak yalnız EXPO_PUBLIC_BULUT=1 paketinde açık; kapalıyken hiçbir şey çizilmez/çalmaz.
import { BULUT_ON, BULUT_OTO, BULUT_BEKLE_MS, BULUT_DIKEN_ZIPLAMA, BULUT_FLAS_ARA_MS, BULUT_SAHNE_MS, bulutluMu, simsekKur, flasTepe,
  BulutYuva, SimsekView, FlasKatman, DikenKatman, simsekVur, bulutSira, BULUT_IDLERI, type Simsek } from "../src/game/BulutYildirim";
import { KomurYuz, KomurSilkme, KomurIz, KOMUR_VUR_MS } from "../src/game/KomurAmca";
import { IPUCU_ON, IPUCU_MAX, IPUCU_KEY, IPUCU_METIN, IPUCU_KISA, HIZLI_TEKRAR_MS, DUSUS_YAZI_ON } from "../src/game/ipucu";
import { HANIM_ON, ICSES_ON, LAKAP_ON, newRunStats, noteLanding, icSesAfterLanding, icSesIdle, hanimMessage, lakap } from "../src/game/amcaSesi";
import { jumpVelocity, advanceFlight } from "../src/game/jump";
import { findFootLanding } from "../src/game/landing";
import { MEYDAN_ON, makeCode, parseCode, shareText, type Challenge } from "../src/game/meydan";
import { SymbolView } from "expo-symbols";
import * as SplashScreen from "expo-splash-screen";
import { KIS_ON, WINTER_HAT_SOURCE, WINTER_SCARF_SOURCE } from "../src/game/kis";
import { YAGMUR_ON, RAIN_POSE_SOURCES, RAIN_CAP_SOURCE, RAIN_CAP_BOX } from "../src/game/yagmur";
import { SHARE_CARD_ON, ShareSheet } from "../src/game/ShareCard";
const HAVA_GALERI = false as boolean; // GEÇİCİ: hava ekran görüntüleri için (gündüz); iş bitince false
const HAVA_GALERI_DONGU = false as boolean; // GEÇİCİ: oyunda hava 4 sn'de bir değişsin
import { SEMSIYE_ON, SEMSIYE_TEST, umbrellaMode } from "../src/game/semsiye";
import { OPEN_METEO_FALLBACK, fromApple, seasonFor, SEASON_NAME, type Season } from "../src/game/istanbul";
import { ISTANBUL_ON, WEATHER_TEST_TAP, WEATHER_CACHE_KEY, WEATHER_TOAST_KEY, WEATHER_STALE_MS, WEATHER_REFRESH_MS, WEATHER_TEST_CYCLE, realSkyStep, moonInfo, fetchWeather, parseWeather, weatherStamp, weatherLine, trDayKey, trKucuk, type IstWeather } from "../src/game/istanbul";
import { SkyWeather, PrecipLayer } from "../src/game/WeatherLayer";
import { CANLI_ON, CANLI_KEDI_ON, CANLI_OTO, CANLI_TEST_RAKIP_IZIN, CANLI_BITIS, CANLI_KEDI_KULE, CANLI_BALIK, CANLI_GECIKME_MS, BEN, RAKIP, KIMSE, canliYeni, canliInis, canliDusus, canliDogus, kediSonucMetni, testRakipYeni, testRakipAdim, type CanliDurum, type TestRakip, type Sahip, type Kim, type KediOlay } from "../src/game/canli";
import { SKOR_ON, SKOR_KEY, skorOku, skorEkle, skorListe, type SkorTablo } from "../src/game/skor";
import { AG_SURUM, AG_ARAMA_MS, AG_HAKEM_BEKLE_MS, AG_KOPMA_MS, AG_GERI_SAYIM_MS, mesajYaz, mesajCoz, hakemMi, misafirGeriSayim, hakemYeni, hakemAdim, misafirUygula, type Hakem, type Mesaj, type MsgDurum } from "../src/game/canli-ag";
import { YARIS_ON, RACE_MS, RESPAWN_MS, EV_LAUNCH, EV_LAND, EV_FALL, EV_RESPAWN, pushEvent, encodeRace, decodeRace, compareRace, clockText, type RaceData, type RaceLog, type RaceSummary } from "../src/game/yaris";
// AÇILIŞ (2026-11-17, kullanıcı videosu 10-52-11: "ilk 2 saniye kötü gözüküyor"): iPhone açılış ekranındaki
// görsel küçük bir kutuda çıkıyor, ardından eski, farklı ölçekli bulanık bir geçiş görseli geliyordu. Artık açılış
// ekranı ve yükleme örtüsü aynı düz gökyüzü rengi (ios SplashScreen.storyboard, SplashScreenBackground); sahne ve
// menü bu renkten yumuşakça belirir. (Açılış ekranında görsel simülatörde güvenilir çizilmedi.)
// EDITOR-DUZELTME (2026-12-03): açılış zemini düz mavi yerine kartpostal kremi (menü kartı pcCard ile aynı).
const OPENING_SKY = "#fbf3e2"; // = SplashScreenBackground (app.json + ios colorset)
// 2026-11-17 kullanıcı (video 11-14-07): "direk menü ekranı açılmalı". iPhone açılış ekranı, menü ve sahne
// tamamen hazır olana kadar ekranda kalır (otomatik kapanmaz); sonra kısa bir geçişle doğrudan menü görünür.
// Aradaki çıplak arka plan karesi ve ikinci mavi ekran böylece görünmez.
SplashScreen.preventAutoHideAsync().catch(() => {});
try { SplashScreen.setOptions({ fade: true, duration: 250 }); } catch {}
let openingHidden = false;
function hideOpening() {
  if (openingHidden) return;
  openingHidden = true;
  SplashScreen.hideAsync().catch(() => {});
}
setTimeout(hideOpening, 6000); // güvenlik: bir şey takılırsa açılış ekranında kalmasın
const MENU_ON = true; // açılış menüsü
import { REHBER_ON, KEDI_TUTTUM_ON, rehberHedef, REHBER_OTO, ortaSarj, KEDI_UYKU_N, iskaSarj } from "../src/game/rehber";
import { TEST_BOT_ON, TEST_BOT_SAPMALAR, TEST_BOT_OYUN, TEST_BOT_BEKLE_MS, TEST_BOT_SINIR, TEST_BOT_KARAKTERLER, TEST_BOT_ASIRI, TEST_BOT_KENAR, TEST_BOT_MEVSIMLER, normalSapma, botOzet, type BotOyun } from "../src/game/testBot";
import { MARTI_ON, MARTI_TETIK_ID, SIMIT_LIFT, SIMIT_SIZE, SIMIT_HIT_R, TASIMA_MS, TASIMA_YAY, PHASE_CARRIED, BOLUM_N, KONTEYNER_N, BOLUM_TEMA, bolumSigar, bolumUret, denizX, hareketliListe } from "../src/game/deniz";
import { KURUKAFA_ON, SKULL_SOURCE, IKSIR_ON, IKSIR_KIRMIZI, IKSIR_MAVI, IKSIR_RENK_MS, iksirEtki, SKULL_SIZE, SKULL_HIT_R, skullTouches, skullAfter, skullLift, skullPoint, scaledPlatforms, rollSkullEffect } from "../src/game/kurukafa";
import { referencePlatform, referenceTowerWidth } from "../src/game/reference-course";
import { DUKKAN_ON, DUKKAN_TEST, DUKKANLAR, DUKKAN_BEKLE_MS, DUKKAN_ANIM_MS, dukkanTuru, dukkanGenislik } from "../src/game/dukkan";
import { generateProceduralPlatform, mulberry32Step, classifyPlatformVisualType, ROOFTOP_GROUND_Y, type PlatformVisualType } from "../src/game/procedural-course";
import { FIXED_PANEL_PLATFORMS, PANEL_SOURCES, PANEL_WORLD_WIDTH, PANEL_WORLD_HEIGHT, PANEL_FILL_STRIP_HEIGHT, PANEL_TOP_EDGE_SOURCES, PANEL_BOTTOM_EDGE_SOURCES, PANEL_SEAM_OVERLAP } from "../src/game/panel-course";
import { CONFIG, DEBUG_MODE, EXPERIMENTAL_COURSE, PHASE, REFERENCE_TRIAL } from "@/src/game/config";
import { makeStyles, useTheme } from "@/src/theme";
import { storage } from "@/src/utils/storage";
import * as GameCenter from "../modules/byzantion-gamecenter/src";
import { oyunBittiPuan } from "@/src/game/puanIste";
import { KARAKTER_ON, KARAKTER_KEY, KARAKTER_SAHIP_KEY, KARAKTERLER, KARAKTER_URUNLER, MAFYA_TEST_ACIK, GOLGE_URUN, GOLGE_ACIK_KEY, type Karakter } from "../src/game/karakter";
import { GolgeIsBirakti, GOLGE_KART_MS, GOLGE_ON_YUKLE } from "../src/game/GolgeIsBirakti";
import { CadiKure, KURE_KART_MS, KURE_ON_YUKLE } from "../src/game/CadiKure";
import { CADI_ETIKET, CADI_SUPURGE, CADI_SUPURGE_ORAN } from "../src/game/cadi-pozlar";
import { PapaganKacis } from "../src/game/KorsanPapagan";
import { MafyaIsik, MafyaPara, MafyaTabanca } from "../src/game/MafyaCanta";
import { type CaliDurum } from "../src/game/CadiCali";
const CADI_ASILI_MS = 320; // ters asılı kare; sonra süpürgeyi bırakır
import { MAFYA_BANKNOT_1, MAFYA_BANKNOT_1_ORAN } from "../src/game/mafya-canta";
import { KORSAN_HARITA, KORSAN_HARITA_ORAN, KORSAN_PAPAGAN_1, KORSAN_PAPAGAN_2, KORSAN_ETIKET } from "../src/game/korsan-pozlar";
import { DiskoIsik } from "../src/game/DiskoIsik";
import { UcanPeruk } from "../src/game/DiskoPeruk";
import { DISKO_PERUK, DISKO_PERUK_CAM, DISKO_PERUK_CAM_ORAN } from "../src/game/disko-peruk";
import { DISKO_ETIKET } from "../src/game/disko-pozlar";
import { KarakterKart } from "../src/game/KarakterKart";
import { MafyaKodes, KODES_KART_MS, KODES_ON_YUKLE } from "../src/game/MafyaKodes";
import { MAFYA_ETIKET } from "../src/game/mafya-pozlar";
const SATIS_SIRA = ["cadi", "mafya", "korsan", "disko"] as const;
const SATIS_AD: Record<(typeof SATIS_SIRA)[number], string> = { cadi: "Cadı", mafya: "Mafya Babası", korsan: "Korsan", disko: "Dansçı" };

// Game Center: Apple hesabıyla otomatik giriş + serbest oyun rekoru için
// arkadaş sıralaması. Kimlik App Store Connect'teki skor tablosuyla aynı olmalı.
const GAME_CENTER_ON = true;
const LEADERBOARD_ID = "byzantion.rekor";
/** Destek ve gizlilik sayfası (GitHub Pages; kaynak: ~/Projeler/byzantion-destek). App Store Connect Support/Privacy URL ile aynı. */
const DESTEK_URL = "https://urazonturk-web.github.io/byzantion-destek/";
// HAFTALIK SIRALAMA (2026-12-03, kullanıcı: "Evet, 1 ve 2"): her pazartesi sıfırlanan yinelenen tablo.
// Skor iki tabloya birden gider; "Sıralama" düğmesi haftalık tabloyu açar.
const HAFTALIK_ID = "byzantion.haftalik";
const HAFTALIK_ON = true as boolean; // App Store Connect: "Bu Hafta" (byzantion.haftalik), 7 günde bir, ilk dönem 7 Aralık 2026 pazartesi 00:00
// ARKADAŞ BAYRAKLARI (2026-12-03): Game Center arkadaşlarının rekor kulelerinde adlı bayrak +
// bitiş kartında "X'i geçtin! / Y'ye N puan kaldı". Yalnız serbest koşu (günün haritası ve yarış hariç).
const ARKADAS_BAYRAK_ON = true as boolean;
const ARKADAS_BAYRAK_MAX = 3;
/** EDITOR-INCELEME TUR 5: skorun altındaki zar şeridi kapalı (aynı sayı baş üstü rozette). */
const ZAR_SERIT_ON = false as boolean;
/** Simülatörde Game Center arkadaşı olmaz: yalnız kanıt kaydı için sahte rakipler. Yayında false. */
const ARKADAS_TEST = false as boolean;
type Rakip = { ad: string; score: number; tower: number };
/** Türkçe ek: "i" (belirtme: Ayşe'yi, Ali'yi, Can'ı) ya da "e" (yönelme: Ayşe'ye, Can'a). */
function adEki(ad: string, tur: "i" | "e" | "le") {
  const k = ad.toLocaleLowerCase("tr");
  const unluler = k.match(/[aeıioöuü]/g);
  const son = unluler ? unluler[unluler.length - 1] : "e";
  const kalin = "aıou".includes(son);
  const ek = tur === "le" ? (kalin ? "la" : "le") : tur === "e" ? (kalin ? "a" : "e") : ({ a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" } as Record<string, string>)[son] ?? "i";
  const unluyleBiter = /[aeıioöuü]$/.test(k);
  return `${ad}'${unluyleBiter ? "y" : ""}${ek}`;
}
function kisaAd(ad: string) {
  const ilk = (ad || "").trim().split(/\s+/)[0] || "Arkadaş";
  return ilk.length > 10 ? ilk.slice(0, 9) + "." : ilk;
}
/** Arkadaşın rekor kulesinde adlı bayrak (mavi bez). lift: aynı kulede üst üste binmesin. */
// EDITOR-INCELEME TUR 4 (4/4 editör): bayrak Amca/duman/kedi altında kalıyordu ve yazı küçüktü.
// Amca o kulenin üstündeyken ya da yanından geçerken bayrak soluklaşır; bu koşuda geçilen arkadaşın bayrağı devrilir.
function RakipBayrak({ i, ids, devrik, px, platforms, label, lift, styles }: { i: number; ids: any; devrik: any; px: any; platforms: any; label: string; lift: number; styles: any }) {
  const st = useAnimatedStyle(() => {
    const id = ids.value[i] ?? 0;
    const f = id > 0 ? platformById(platforms.value, id) : null;
    if (!f) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const yakin = px.value > f.x - 70 && px.value < f.x + f.width + 30;
    const dev = devrik.value[i] ? 1 : 0;
    return {
      // EDITOR-INCELEME TUR 6: %25'te Amca'nın dizinin arkasında gri leke gibi kalıyordu; yakınken tamamen gizli.
      opacity: withTiming(yakin ? 0 : dev ? 0.6 : 1, { duration: 220 }),
      transform: [{ translateX: f.x + 6 }, { translateY: f.topY - 60 - lift }],
    };
  });
  const h = 60 + lift;
  // Geçilen arkadaşın bayrağı yarıya iner (gri bez).
  const dev = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(devrik.value[i] ? h - 30 : 0, { duration: 500 }) }],
    backgroundColor: devrik.value[i] ? "#7d8792" : "#1f4e79",
  }));
  // EDITOR-INCELEME TUR 5 (2/3): yarıya inen gri bayrak Amca'nın/kedinin arkasında yarım kalıyordu.
  // İnme anı görünür (~1,6 sn), sonra bayrak direğiyle birlikte söner. Yeni koşuda geri gelir.
  const devGiz = useAnimatedStyle(() => ({
    opacity: devrik.value[i] ? withDelay(1600, withTiming(0, { duration: 600 })) : 1,
  }));
  if (!label) return null;
  return (
    <Animated.View pointerEvents="none" style={[styles.burst, st]}>
      <Animated.View style={[styles.burst, devGiz]}>
        <View style={[styles.flagPole, { height: h }]} />
        <Animated.View style={[styles.flagCloth, styles.rakipCloth, { width: 20 + label.length * 10.5 }, dev]}><Text style={[styles.flagText, styles.rakipText]} numberOfLines={1}>{label}</Text></Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

// Small shared texture travels with the JS bundle, avoiding a separate Metro image request.
const BRICK_SOURCE = require("@/assets/environment/brick-inline.json");

// GORSEL-014/OYUN_AKISI-001/002 (2026-09-22): real, artist-made rooftop-
// chimney pieces (magenta #FF00FF chroma-keyed to true alpha -- see
// outputs/gorsel-014-rooftop-platforms/rooftop-measured.json for the
// extraction method and per-asset numbers; edge_leak was 0 for all three,
// verified against a solid-colour test background, not just the source
// alpha channel). Each is a BOUNDED roof+chimney chunk (short/medium/long),
// not a long shaft -- no per-platform tiling/repeat, no procedural art, no
// separate "floating chimney" overlay disconnected from a roof base. Picked
// per platform from `p.cat` (0=wide,1=medium,2=narrow -- an EXISTING,
// already-generated field, not a new hash). Platform geometry
// now lives in procedural-course.ts, the SAME table `rootedTopY` uses to
// derive the platform's physical Y (see OYUN_AKISI-002 below) -- imported,
// not duplicated, so the visual cap and the physical landing surface can
// never drift apart.
// GORSEL-020 RooftopDistrict: ONE decorative, world-anchored, horizontally
// repeating (mirror-tiled, seamless) low-rooftop strip. Drawn in the world
// container (camera transform 1:1 with platforms, no parallax) AFTER the
// platform sprites, so each chimney's own roof/brick base is hidden inside
// the district and only the shaft + cap rise out of it. DISTRICT_TOP_Y is
// below every possible landing cap (rootedTopY max ~80.6) so no landing
// surface is ever covered. Never read by physics/collision/camera.
// REVIZYON-030: graded (cooler, slightly desaturated/darker) copies of the same
// district art so the warm chimney bodies separate from the roof behind them by
// colour/value. TOP = top rows feathered to alpha 0 (soft blend into the
// master's own painted roofs, no hard band); BODY = same grade, no feather,
// used vertically flipped below the TOP tile to extend the roof downward.
const DISTRICT_SOURCE = require("@/assets/environment/district/rooftop-district-v2.png");
const DISTRICT_BODY_SOURCE = require("@/assets/environment/district/rooftop-district-v2-body.png");
const DISTRICT_IMG_W = 826;
const DISTRICT_IMG_H = 252;
const DISTRICT_SCALE = 1.9; // world units per source px
const DISTRICT_TILE_W = DISTRICT_IMG_W * DISTRICT_SCALE;
const DISTRICT_TILE_H = DISTRICT_IMG_H * DISTRICT_SCALE;
// REVIZYON-028: the roofline is a WORLD-space row (Y=92) again, exactly like the
// platforms: both live under the same worldStyle camera transform, so the
// visible cap/roof and the physical topY can never drift apart vertically.
// (REVIZYON-027 pinned it to a screen row that followed camY -> it stayed still
// while the platform layer slid.) It draws BEHIND the platform sprites so caps
// lower than the roofline (random topY up to +320) stay visible.
const DISTRICT_TOP_Y = 92;
// REVIZYON-054: the fixed district is the BACK row of the same neighbourhood
// (same art, same material) -- slightly smaller and slower in X so it reads
// one row behind the playable houses instead of a second roofline at their
// depth. Y stays world-locked (the far master layer is anchored to it).
// REVIZYON-056 A/B switch: true = R055 look (repeating back rooftop row +
// its extension/haze layers); false = only the far Istanbul skyline, sea, sky
// and the playable houses.
const SHOW_BACK_DISTRICT = false as boolean;
const BACK_DISTRICT_SCALE = 0.78;
const BACK_DISTRICT_PARALLAX = 0.8; // fraction of camera X motion it follows
const BACK_TILE_W = DISTRICT_TILE_W * BACK_DISTRICT_SCALE;
const BACK_TILE_H = DISTRICT_TILE_H * BACK_DISTRICT_SCALE;
// Source rows 0..48 of the district fade to alpha 0; haze only the opaque part.
const BACK_HAZE_TOP = 48 * DISTRICT_SCALE * BACK_DISTRICT_SCALE;

// REVIZYON-054: every playable platform is a house built from the district
// art's OWN pixels at the district's OWN scale (1 source px = DISTRICT_SCALE
// world units, never stretched): roof tiles, the district's hip slope, its
// gutter, its plaster and real window/balcony/laundry slices
// (assets/environment/district/house/*, generated from rooftop-district-v2.png
// -- see AI_REVIEW.md REVIZYON-054). The landing ridge is the existing cap at
// exactly p.x/p.topY/p.width; hips fall away from it, the house widens to the
// neighbour gaps (always leaving an alley) and its facade runs off-screen.
// GORSEL-018 trial (user approved the style direction 2026-11-10; NOT final
// acceptance): Kıvılcım's first two samples -- a sharper, more saturated
// cream/ochre facade (350x1340 after a 60 px vertical crossfade so it tiles)
// and a glare-free roof strip cropped to exactly 6 tile periods (6 x 195 px)
// so it repeats without a seam. false = the original district assets.
const GORSEL018_TRIAL = true as boolean;
// GÖRÜNÜM REV (2026-11-12, kullanıcı: "Üçünü de yap"; Çizgi film yöneticisi
// değerlendirmesinin yeni maddeleri): ön planı arka plandan ayırmak için
// (1) arka plan biraz soluk, (2) iniş çatısı daha canlı + mahya vurgusu, merkez
// şeridi (puanı 0 olduğu için anlamsız beyaz çizgi) gizli, (3) ekran altında
// yumuşak geçiş. Hepsi kodla/var olan görselin işlenmesiyle; siluet aynı.
const GORUNUM_REV = true as boolean;
const HOUSE_ROOF_SOURCE = GORSEL018_TRIAL
  ? (GORUNUM_REV ? require("@/assets/environment/district/house/g018/roof-tiles-g018-canli.png") : require("@/assets/environment/district/house/g018/roof-tiles-g018.png"))
  : require("@/assets/environment/district/house/house-roof-tiles.png");
const HOUSE_GUTTER_SOURCE = require("@/assets/environment/district/house/house-gutter.png");
// GORSEL-018 (2026-11-10): 12 facade variants (4 plaster colours x 3 modules)
// in ONE horizontal atlas (350 px cells, 1340 px tall), so a recycled house slot
// switches variant with a layout offset only -- no React re-render, no new decode.
const FACADE_ATLAS = GORSEL018_TRIAL;
const HOUSE_FACADE_SOURCE = FACADE_ATLAS
  ? require("@/assets/environment/district/house/g018/facade-atlas-g018-24.jpg")
  : GORSEL018_TRIAL
    ? require("@/assets/environment/district/house/g018/facade-g018-cream.png")
    : require("@/assets/environment/district/house/house-facade-column.png");
// KAR CEPHE (2026-11-24, kullanıcı: "karlı bölümde kolonlarımız üzerinde hiç kar yok ... balkonlardaki çiçekler
// vb şeylerde karlı olsun", "kışın çiçekler açmaz solar yaprak döker"): kar yağan günde aynı atlasın kış hâli
// (yapraksız dallar, kuru saplar, kar). Pencere/panjur/kilim pikselleri ve 1035 tekrarı birebir aynı; ölçüler değişmez.
const KAR_CEPHE_ON = FACADE_ATLAS && (true as boolean);
const HOUSE_FACADE_KAR_SOURCE = require("@/assets/environment/district/house/g018/facade-atlas-g018-kar-24.jpg");
// MEVSIM-MAHALLE (2026-11-24): yağmurda çamaşır içeride (4 çamaşırlı hücrede ip boş; geri kalan piksel orijinal).
// Kar atlası da çamaşırsız sürümle güncellendi.
const HOUSE_FACADE_YAGMUR_SOURCE = require("@/assets/environment/district/house/g018/facade-atlas-g018-yagmur-24.jpg");
// MEVSIM-CEPHE (2026-11-24, kullanıcı: "Kabul" -> "1+2+3, önce mevsimi bağla"): kar yağmayan kış (yapraksız, kuru
// saplar, çamaşır yok) ve sonbahar (sarı-turuncu yaprak, solgun çiçek). Geometri birebir aynı.
const HOUSE_FACADE_KIS_SOURCE = require("@/assets/environment/district/house/g018/facade-atlas-g018-kis-24.jpg");
const HOUSE_FACADE_SONBAHAR_SOURCE = require("@/assets/environment/district/house/g018/facade-atlas-g018-sonbahar-24.jpg");
type CepheHal = "kar" | "yagmur" | "kis" | "sonbahar" | null;
function cepheKaynak(h: CepheHal) {
  if (!KAR_CEPHE_ON) return HOUSE_FACADE_SOURCE;
  return h === "kar" ? HOUSE_FACADE_KAR_SOURCE : h === "yagmur" ? HOUSE_FACADE_YAGMUR_SOURCE : h === "kis" ? HOUSE_FACADE_KIS_SOURCE : h === "sonbahar" ? HOUSE_FACADE_SONBAHAR_SOURCE : HOUSE_FACADE_SOURCE;
}
// CEPHE ÇEŞİDİ (2026-11-24, kullanıcı: "12 cepheye biraz daha varyasyon ekleyelim" -> "1+2+3"): 24 hücre;
// 12-23 kat karışımı + panjur rengi + kilim deseni (scripts/cephe-cesit.py, cephe-kilim.py). Tablolar cepheCesit.ts'de.
const FACADE_CELLS = FACADE_ATLAS ? CEPHE_HUCRE : 1;
// GORSEL-018 sartname 5: darker 3-unit outline + right-face shadow strip on the
// playable towers, and a warm glow on the target tower's cap while charging.
const KONTUR_PARILTI = true as boolean;
// 2026-11-11 user: glow only on the NEXT tower is meaningless for 2+ tower
// jumps; removed (a charge-predicted glow would be an aim assist). Kept off.
const HEDEF_PARILTI = false as boolean;
/** SIS-DUZELTME: sisli bölümde sıradaki çatı kenarı çizgisinin kalınlığı (dünya birimi; kamera 0,40 → ~4 pt). */
const SIS_KENAR_H = 10;
const HOUSE_EDGE_W = KONTUR_PARILTI ? 3 : 1.8;
const HOUSE_EDGE_COLOR = KONTUR_PARILTI ? "#2a1b12" : "#3a281c";
const HOUSE_SHADE_A = KONTUR_PARILTI ? 0.4 : 0.3;
const GLOW_W = 200;
const GLOW_H = 38;
// order: cream, light-pink, ochre, gray-blue x (window, balcony, kilim/laundry/cumba)
const FACADE_PERIOD_PX = CEPHE_DONEM_PX;
// calm wall rows per variant (cell px) -- the gutter never cuts through a window
const FACADE_STARTS_PX = CEPHE_BASLANGIC_PX;
const HOUSE_K = DISTRICT_SCALE;
const HOUSE_ROOF_W = 486 * HOUSE_K;
const HOUSE_ROOF_H = 47 * HOUSE_K;
const HOUSE_ROOF_TEX_PERIOD = GORSEL018_TRIAL ? (HOUSE_ROOF_W * 195) / 1170 : 86 * HOUSE_K;
const HOUSE_HIP_W = 40 * HOUSE_K;
const HOUSE_HIP_SLOPE = 47 / 40; // the district's own hip: 47 px drop over 40 px run
// The front roof face is ONE continuous tile image cut along both hip lines by
// two rotated clip boxes (fixed angle = the district's hip angle), so the
// tiles never restart at the landing edges.
const HOUSE_HIP_ANGLE = Math.atan(40 / 47);
const HOUSE_HIP_DEG = `${(HOUSE_HIP_ANGLE * 180) / Math.PI}deg`;
const HOUSE_HIP_NEG_DEG = `${(-HOUSE_HIP_ANGLE * 180) / Math.PI}deg`;
const HOUSE_SIN = Math.sin(HOUSE_HIP_ANGLE);
const HOUSE_COS = Math.cos(HOUSE_HIP_ANGLE);
const HOUSE_CLIP_L = 600; // distance of each clip box corner from its hip apex
const HOUSE_CLIP_S = 1200; // clip box side (covers any roof face)
const HOUSE_GUTTER_W = 584 * HOUSE_K;
const HOUSE_GUTTER_H = 16 * HOUSE_K;
const HOUSE_GUTTER_OVERLAP = 6;
// PENCERE BOYU (2026-11-22, kullanıcı: "diğer pencereler teyzenin cumbasıyla aynı ya da biraz küçük olsun"):
// yalnız görsel; cephe atlası bu katsayıyla büyütülür (kule, çatı, iniş çizgisi değişmez).
const PENCERE_BUYUK = 1.4 as number;
const HOUSE_COL_W = 140 * HOUSE_K * PENCERE_BUYUK;
const HOUSE_PERIOD = GORSEL018_TRIAL ? (HOUSE_COL_W * 1340) / 350 : 560 * HOUSE_K;
// Facade phase always starts at a floor boundary of the column asset.
const FACADE_PERIODS = FACADE_PERIOD_PX.map((v) => (v * HOUSE_COL_W) / 350);
const FACADE_STARTS = FACADE_STARTS_PX.map((row) => row.map((v) => (v * HOUSE_COL_W) / 350));
const HOUSE_FLOOR_STARTS = GORSEL018_TRIAL
  ? [0, 393, 725, 1018].map((v) => (v * HOUSE_COL_W) / 350) // calm wall rows of the g018 facade
  : [0, 163, 309, 407].map((v) => v * HOUSE_K);
const HOUSE_ALLEY = 30;
const HOUSE_R_MIN = 38;
// Deep enough to stay below the screen even while the dead-fall camera sinks.
const HOUSE_FACADE_H = 2200;
const HOUSE_DEFAULT_GAP = 220;

// Deterministic 0..1 from the platform's stable id; never reads the course RNG.
function houseHash(id: number, salt: number) {
  "worklet";
  const h = Math.imul((id * 31 + salt) ^ 0x27d4eb2d, 0x165667b1) >>> 0;
  return h / 4294967296;
}
// Hip run (world units) from the gaps to the neighbouring platforms.
function houseRun(p: any, left: any, right: any) {
  "worklet";
  const gl = left ? p.x - (left.x + left.width) : HOUSE_DEFAULT_GAP;
  const gr = right ? right.x - (p.x + p.width) : HOUSE_DEFAULT_GAP;
  return Math.max(HOUSE_R_MIN, Math.min(HOUSE_HIP_W, Math.min(gl, gr) / 2 - HOUSE_ALLEY / 2));
}

// POPUP-001: developer switch for the scene art only. "istanbul" renders the
// REVIZYON-054 tree unchanged; "popup" renders the Silgi Kacisi pop-up book
// page. Physics, course, camera and HUD are shared and untouched by this.
// REVIZYON-064 device diagnostics (both MUST stay false in normal play).
// PERF_PROBE: small on-screen counter of UI-thread frame intervals (from the
// game's own frame callback) and JS-thread rAF gaps, split by phase and by
// "a platform-list change happened this/previous frame".
// HOUSE_AB_FROZEN: one-variable A/B for the R062 hypothesis -- houses read a
// SharedValue that is set once per life (R061 behaviour: houses do NOT follow
// spawn/cleanup, visuals are wrong on purpose). Only for a timed comparison.
const PERF_PROBE = false as boolean;
// REVIZYON-067 one-variable device A/B: A = PERF_PROBE true (R066 overlay,
// 500 ms setTxt + JS rAF loop + UI-thread counters), B = PERF_PROBE false.
// B shows only this static tag (rendered once, never updated) so the phone's
// bundle can be identified. Empty string = no tag (final game).
// REVIZYON-068 diagnostic (R067-B otherwise unchanged): in the existing frame
// callback, airborne frame intervals are bucketed (<=12 / 12-20 / 20-25 / >25 ms)
// and the "held one frame, then a big jump" pattern is caught from the render
// camera's and the character's own per-frame screen steps. UI thread writes a
// few SharedValues only; JS reads them once, when Game Over appears.
const FRAME_DIAG = true as boolean;
// FAZ1 (2026-11-11, ANALIZ-2026-11-11): Turkish HUD/hint/result card, quip
// pool, big "+N" with a shout; build tag only as faint text on the result
// card; R068 counters keep running but their text is no longer shown.
const FAZ1_UI = true as boolean;
const SHOW_DIAG_TEXT = !FAZ1_UI;
// FAZ2 (2026-11-11): landing feel + character size trial. All visual-only:
// physics, collision, camera and the landing point are untouched.
const FAZ2_SQUASH = true as boolean; // re-enable GORSEL-017 landing squash (pivot = feet)
const FAZ2_DUST = true as boolean; // roof-dust puff on every new-tower landing
const FAZ2_HALO = true as boolean; // thin warm-white outline around the character
const CHAR_SIZE_TRIAL = 1.4 as number; // sprite drawn 1.4x around the same foot pivot (1 = accepted size)
// GAZ trial (2026-11-11, OSURUK-2026-11-11): fart sound on take-off sized by
// the charge + a short-lived cream puff trail behind the hips; both cut on
// landing ("pof"). Visual/audio only. 6 pooled puffs, transform+opacity only.
// 2026-11-11 KARAR (kullanıcı): "Her zıplamada kalsın" -- always on, no mode/unlock.
const FART_TRIAL = true as boolean;
const FART_N = 6;
const FART_SLOTS = [0, 1, 2, 3, 4, 5];
const FART_LIFE = 800; // ms
// v2 (user: "osuruk gibi olmamış"): classic cartoon gas cloud -- pale
// yellow-green lobes with an olive rim and shadow, big enough to read
// against the sea (box = ~45% of the character height). Fractions of FART_BOX.
const FART_LOBES = [
  { x: 0.1, y: 0.42, d: 0.56, c: "rgba(146,156,74,0.75)", b: 0 }, // olive under-shadow
  { x: 0.0, y: 0.26, d: 0.52, c: "rgba(214,222,150,0.97)", b: 1 },
  { x: 0.3, y: 0.04, d: 0.62, c: "rgba(224,230,166,0.97)", b: 1 },
  { x: 0.48, y: 0.32, d: 0.5, c: "rgba(206,214,138,0.97)", b: 1 },
  { x: 0.22, y: 0.3, d: 0.36, c: "rgba(236,240,190,0.9)", b: 0 }, // highlight
];
// KARLI ÇATI: iniş tozu beyaz kar pufu olur (biraz daha iri).
const DUST_SNOW_BASE = [
  { a: 195, r: 30, d: 17 }, { a: 228, r: 22, d: 14 }, { a: 255, r: 15, d: 12 },
  { a: 285, r: 15, d: 12 }, { a: 312, r: 22, d: 14 }, { a: 345, r: 30, d: 17 },
];
const DUST_SNOW = DUST_SNOW_BASE.map((q, i) => ({ ...q, c: i % 2 ? "rgba(236,243,252,0.95)" : "rgba(255,255,255,0.97)" }));
const DUST_PUFFS = [
  { a: 200, r: 26, d: 13, c: "rgba(236,220,194,0.95)" },
  { a: 230, r: 20, d: 11, c: "rgba(198,112,72,0.9)" },
  { a: 255, r: 14, d: 9, c: "rgba(236,220,194,0.9)" },
  { a: 285, r: 14, d: 9, c: "rgba(236,220,194,0.9)" },
  { a: 310, r: 20, d: 11, c: "rgba(198,112,72,0.9)" },
  { a: 340, r: 26, d: 13, c: "rgba(236,220,194,0.95)" },
];
const KILIM_DOTS = ["#c0472b", "#e2a33a", "#3e7a52", "#c0472b", "#e2a33a", "#3e7a52", "#c0472b", "#e2a33a", "#3e7a52"];
// REVIZYON-069 one-variable device A/B (measurement only, NOT a design): true
// turns off ONLY the two rotated overflow clips of each roof face (houseRoofClipL/R),
// so the roof face is cut by the outer band rectangle instead -- the hip corners
// look wrong on purpose. false = R068 (masks on). Everything else is unchanged.
const HOUSE_ROOF_MASK_DIAG = false as boolean;
const ROOF_MASK_OFF = HOUSE_ROOF_MASK_DIAG ? { overflow: "visible" as const } : null;
// REVIZYON-071-A one-variable device A/B (render cost): true removes ONLY the
// overflow clip of the two rounded-corner per-platform boxes -- the
// transparent tall `tower` box and the thin `playableChimneyCap` rim. Their
// corner radius stays; nothing they contain reaches outside the rounded
// shape, so the picture should not change. A rounded-corner clip with
// children forces a Core Animation offscreen pass per box per frame
// (Instruments B0: 17-86 offscreen passes/frame, render p90 11.3 ms).
// Roof clips (houseRoofClipL/R) are NOT touched. false = R068 layout.
const ROUNDED_CLIP_OFF = true as boolean;
const NO_CLIP = ROUNDED_CLIP_OFF ? { overflow: "visible" as const } : null;
// REVIZYON-072/075: the live-scene far background uses the game's NoClipImage
// (React Native Image + overflow "visible") instead of expo-image. expo-image's
// ImageView always clips, and under Fabric a clipping image wrapper gets a
// CAShapeLayer mask -> one full-screen offscreen pass per frame (Xcode "Color
// Offscreen-Rendered", R071-E/R074; see src/game/NoClipImage.tsx).
// Same source, resizeMode "stretch" == contentFit "fill". false = expo-image.
const LIVE_RN_IMAGE = true as boolean;
const AnimatedImage = Animated.createAnimatedComponent(Image);
// REVIZYON-077 (one variable, feel test -- KAMERA-HIS-001): in Spring Ninja the
// ground moves with the columns and the clouds at about half speed, so the
// whole world travels; here the far sea+skyline moved only ~8% of the house
// speed and stopped at the image edge (overscan clamp), so the houses looked
// like they slid in front of a still painting. true = the far image group is
// repeated as mirrored tiles (the art is not seamless; seams are a known test
// artifact) and scrolls without a clamp at BG_SCROLL_RATIO of the world speed.
// Y stays world-locked exactly as before. false = REVIZYON-030 clamped layer.
const BG_SCROLL_TEST = true as boolean;
const BG_SCROLL_RATIO = 0.45;
const BG_SCROLL_TILES = 4;
// KC-ARKA (2026-11-30, kullanıcı "Normal kulelerin arkasında"): Kapalıçarşı katmanları (uzak Haliç + çatı şeridi)
// normal kulelerin arkasında manzara; ayrı bölüm yok, kuleler/zıplama aynı. false = Boğaz manzarası.
const KC_ARKA_ON = true as boolean;
const KURUKAFA_TANIT_KEY = "carsamba.kurukafa.tanit.v1";
// EDITOR-DUZELTME (2026-12-03): hata ayıklama etiketi yayında görünmez (yalnız __DEV__).
const BUILD_TAG = !__DEV__ || PERF_PROBE ? "" : KC_ARKA_ON ? "KAPALICARSI ARKA PLAN v1" : CANLI_ON ? "CANLI YARIS v2 (GAME CENTER)" : HOUSE_ROOF_MASK_DIAG ? "R069-B: MASKE KAPALI (cati koseleri GECICI bozuk, olcum)" : GORUNUM_REV ? (TEST_START_TOWER > 0 ? `DENEME (${TEST_START_TOWER}. KULEDEN)` : PIJAMA_TEST_EARLY ? "PIJAMA DENEME (15. KULE)" : "KEDI TUTTUM v2") : DAILY_MAP ? "DURAK v2 + GUNUN HARITASI v1" : DURAK_SEFER ? "DURAK SEFERI v2 (15 KULE)" : FAZ2_IFADE ? "FAZ2 IFADE + HALE + GAZ" : FAZ2_HALO ? "FAZ2 HALE + GAZ" : FART_TRIAL ? "GAZ DENEME v3 GERCEK SES + FAZ2" : FAZ2_DUST || FAZ2_SQUASH || CHAR_SIZE_TRIAL !== 1 ? `FAZ2 ${SFX_ON ? "SES + " : ""}TOZ+ESNEME, KARAKTER x${CHAR_SIZE_TRIAL}` : FAZ1_UI ? "FAZ1 TR ARAYUZ + G018 KONTUR" : KONTUR_PARILTI ? (HEDEF_PARILTI ? "G018 KONTUR + PARILTI" : "G018 KONTUR") : FACADE_ATLAS ? "G018 12 CEPHE + R077" : GORSEL018_TRIAL ? "G018 DENEME + R077" : BG_SCROLL_TEST ? "R077: ARKA PLAN KAYAR" : NO_IMAGE_CLIP ? "R076: GORSEL KIRPMA YOK + SYNC PROPS" : ROUNDED_CLIP_OFF ? "R071-A: KOSE KIRPMA YOK" : FRAME_DIAG ? "R068-DIAG" : "R067-B: SAYAC KAPALI";
const DIAG_MAX_EXAMPLES = 6;
const HOUSE_AB_FROZEN = false as boolean;
// REVIZYON-066 experiment (one variable): expo-linear-gradient's iOS layer
// re-renders its whole bitmap on the CPU (UIGraphicsBeginImageContext at screen
// scale, needsDisplayOnBoundsChange) every time its bounds change. The two
// 2200-pt facade gradients sized 18%/28% of the house were re-drawn on every
// house appear/resize. true = the three facade gradients keep a fixed small
// box and get the house width as a scaleX transform (a horizontal stretch of a
// linear gradient looks the same), so their layers never change bounds.
// false = the R065 percentage-width layout.
const HOUSE_GRAD_FIXED = true as boolean;
const HOUSE_GRAD_W = 16;
const VISUAL_MODE = "istanbul" as "popup" | "istanbul";
const POPUP = VISUAL_MODE === "popup";
// Pop-up assets are drawn at 2 px per world unit (assets/popup/*, generated by
// code -- see AI_REVIEW.md POPUP-001), sky/back page at 1 px per world unit.
const PU_ROOF_MID_SOURCE = require("@/assets/popup/popup-roof-mid.png");
const PU_ROOF_HIP_L_SOURCE = require("@/assets/popup/popup-roof-hip-L.png");
const PU_ROOF_HIP_R_SOURCE = require("@/assets/popup/popup-roof-hip-R.png");
const PU_WALL_SOURCE = require("@/assets/popup/popup-wall.png");
const PU_SUN_SOURCE = require("@/assets/popup/popup-sun.png");
// POPUP-002: approved paper-sky backdrop, used as ONE screen-fixed matte (never
// tiled -> no repeated landmarks/clone seams); its embedded clouds/birds were
// removed so the moving clouds below (cut from the same art) and AmbientBirds
// are the only ones. Top 120 rows are a mirrored sky pad for camera lift.
const PU_BACKDROP_SOURCE = require("@/assets/popup/popup2-backdrop-full.jpg");
const PU_BACKDROP_W = 850;
const PU_BACKDROP_H = 1620;
const PU_BACKDROP_PAD = 120;
const PU_BACKDROP_YPAR = 0.10;
const PU_BACKDROP_YMAX = 56;
const PU_SKY_TOP = "#0075b7";
const PU_PAPER = "#f2d2a9";
const PU_CLOUD_A_SOURCE = require("@/assets/popup/popup2-cloud-a.png");
const PU_CLOUD_B_SOURCE = require("@/assets/popup/popup2-cloud-b.png");
const PU_CLOUD_C_SOURCE = require("@/assets/popup/popup2-cloud-c.png");
const PU_ERASER_SOURCE = require("@/assets/popup/popup-eraser.png");
const PU_ERASED_SOURCE = require("@/assets/popup/popup-erased-strip.png");
const PU_ROOF_H = 40;
const PU_HIP = 22;
const PU_ROOF_TILE_W = 240; // popup-roof-mid.png width / 2
const PU_ROOF_TILE_PERIOD = 20;
const PU_WALL_INSET = 7;
const PU_WALL_TEX_W = 140;
const PU_WALL_TEX_H = 300; // two floors; repeats vertically
const PU_SIDE = 14; // folded card side face
const PU_SHADOW_X = 18;
// The open book's page floor every house is glued to (below every possible
// cap: platformMaxTopY 320). Houses end in paper tabs on it.
const PAGE_FLOOR_Y = 640;
const PU_HOUSE_H = PAGE_FLOOR_Y + 330; // container height from the highest cap
const PU_ERASED_W = 84; // screen px; drawn BEHIND the world layer
// The master's sea->painted-roof row (1298) is world-locked just above the
// district roofline, so sea, its own roofs and the district move as ONE scene.
const BG_SEA_END_ROW = 1298;
const BG_SEA_END_WORLD_Y = DISTRICT_TOP_Y - 10;
const BG_SKY_TOP_COLOR = "#3EB8F2"; // measured top rows of the master (62,184,242)

// GORSEL-016 / OYUN_AKISI-003 (2026-09-23, user-authorized): new approved
// master scene, replacing the GORSEL-014/015 istanbul-parallax-portrait-v1
// source entirely for this task ("eski arka planı bu turda kullanma"). Same
// pipeline shape as before (FAR = whole image cover-fit, slow parallax; a
// world-anchored near/ground layer below) but the source is now
// bosphorus-rooftop-day-master-v1.png (941x1672, same dimensions as the old
// master by coincidence, not by design) -- day scene, Bosphorus + Hagia
// Sophia/Galata skyline up top, a real painted foreground rooftop band
// (terracotta roofs, chimneys, a cat, laundry line) at the bottom, measured
// via row-average RGB: sea (blue, B>R) transitions to warm rooftop tones
// (R>B) starting row ~1298, fully warm by row ~1320.
const MASTER_NEIGHBORHOOD_SOURCE = require("@/assets/environment/bosphorus-rooftop-day-master-v1.png");
// REVIZYON-056: hazed continuation of the master's bottom roof band (941x748).
const BG_LOW_SIL_SOURCE = require("@/assets/environment/bosphorus-low-silhouette.jpg");
// MEVSİM ARKA PLANI (2026-11-17, kullanıcı: "arka planlar eskisi gibi duruyor, sadece kolonlarda mevsimsel hareket
// yapıyoruz; tutarlılığa aykırı"). Onaylı arka plandan renk işlemiyle türetildi (scripts/mevsim-arkaplan.py, yeni çizim
// yok); asıl görselin üstüne aynı yerleşimle, yumuşak geçişle biner. Kar yağarken "kar", değilse mevsim.
const BG_VARIANTS = {
  kar: { m: require("@/assets/environment/mevsim/master-kar.jpg"), a: require("@/assets/environment/mevsim/alt-kar.jpg") },
  sonbahar: { m: require("@/assets/environment/mevsim/master-sonbahar.jpg"), a: require("@/assets/environment/mevsim/alt-sonbahar.jpg") },
  kis: { m: require("@/assets/environment/mevsim/master-kis.jpg"), a: require("@/assets/environment/mevsim/alt-kis.jpg") },
  // TUTARLILIK (2026-11-24): yağmurda çatıdaki kilim, üstündeki kedi ve çamaşırlar yok (Kıvılcım temiz arka plan).
  // MEVSIM-SILUET (2026-11-25, "Evet, 4 çizim" -> "Kabul, bağla"): kar/kış/sonbahar/yağmur master'ları Kıvılcım
  // çizimi (eskisi kodla renk kaydırma); siluet bandı kaynakla piksel hizalı (faz korelasyonu, ±1 px düzeltildi).
  yagmur: { m: require("@/assets/environment/mevsim/master-yagmur.jpg"), a: require("@/assets/environment/mevsim/alt-temiz.jpg") },
} as const;
const BG_LOW_SIL_H = 748;
// REVIZYON-023: start decoding every first-scene bitmap at module load (before
// the component mounts) into expo-image's memory cache, so the live scene and
// the start cover mount from cache instead of decoding on first render.
// KAPALIÇARŞI (2026-11-27, kullanıcı "Evet, bağla"; Kıvılcım 3 çağrı, ai_review_evidence/KAPALICARSI-2026-11-27/).
const CARSI_UZAK = require("@/assets/environment/carsi/uzak.jpg"); // 2172×724
const CARSI_SERIT = require("@/assets/environment/carsi/serit.png"); // 2172×724, şeffaf üst
// KC-KAR (2026-12-06, kullanıcı "Kabul, bağla"; Kıvılcım 2 çağrı, ai_review_evidence/KC-KAR-2026-12-06/).
// Arka plan mevsim kuralı: Kapalıçarşı katmanlarının hava/mevsim sürümleri. Seçim bgVariant ile (boğaz arka planıyla aynı).
// KC-MEVSIM (2026-12-06, "Kabul, bağla"; Kıvılcım 6 çağrı, ai_review_evidence/KC-MEVSIM-2026-12-06/): kış, sonbahar, yağmur.
const KC_VARIANTS: Partial<Record<"kar" | "kis" | "sonbahar" | "yagmur", { uzak: number; serit: number }>> = {
  kar: { uzak: require("@/assets/environment/carsi/uzak-kar.jpg"), serit: require("@/assets/environment/carsi/serit-kar.png") },
  kis: { uzak: require("@/assets/environment/carsi/uzak-kis.jpg"), serit: require("@/assets/environment/carsi/serit-kis.png") },
  sonbahar: { uzak: require("@/assets/environment/carsi/uzak-sonbahar.jpg"), serit: require("@/assets/environment/carsi/serit-sonbahar.png") },
  yagmur: { uzak: require("@/assets/environment/carsi/uzak-yagmur.jpg"), serit: require("@/assets/environment/carsi/serit-yagmur.png") },
};
// Parçalar: yürünen satır (ust) ve o satırdaki opak aralık (x0..x1) parcalar.json'dan; kubbe omzu (64), geçit ızgarası (110), ışıklık camı (8).
const CARSI_PARCA = [
  { src: require("@/assets/environment/carsi/parca-tonoz.png"), w: 479, h: 184, ust: 3, x0: 43, x1: 452 },
  { src: require("@/assets/environment/carsi/parca-kubbe.png"), w: 512, h: 307, ust: 64, x0: 166, x1: 340 },
  { src: require("@/assets/environment/carsi/parca-parapet.png"), w: 478, h: 171, ust: 1, x0: 3, x1: 455 },
  { src: require("@/assets/environment/carsi/parca-gecit.png"), w: 457, h: 202, ust: 110, x0: 18, x1: 444 },
  { src: require("@/assets/environment/carsi/parca-isiklik.png"), w: 427, h: 218, ust: 8, x0: 191, x1: 314 },
  { src: require("@/assets/environment/carsi/parca-baca.png"), w: 192, h: 286, ust: 4, x0: 46, x1: 152 },
] as const;
const PRELOAD_MODULES: number[] = [
  MASTER_NEIGHBORHOOD_SOURCE, DISTRICT_SOURCE, DISTRICT_BODY_SOURCE, HOUSE_ROOF_SOURCE, HOUSE_GUTTER_SOURCE, HOUSE_FACADE_SOURCE, BG_LOW_SIL_SOURCE,
  PU_ROOF_MID_SOURCE, PU_ROOF_HIP_L_SOURCE, PU_ROOF_HIP_R_SOURCE, PU_WALL_SOURCE, PU_BACKDROP_SOURCE, PU_SUN_SOURCE, PU_CLOUD_A_SOURCE, PU_CLOUD_B_SOURCE, PU_CLOUD_C_SOURCE, PU_ERASER_SOURCE, PU_ERASED_SOURCE,
  ...CHARGE_POSES.map((p) => p.source),
  ...(PIJAMA_ON ? [HAT_SOURCE, SLIPPER_SOURCE, DOOR_CLOSED_SOURCE, DOOR_OPEN_SOURCE] : []),
  ...(KIS_ON ? [WINTER_HAT_SOURCE, WINTER_SCARF_SOURCE] : []),
  ...(KURUKAFA_ON ? (IKSIR_ON ? [IKSIR_KIRMIZI, IKSIR_MAVI] : [SKULL_SOURCE]) : []),
  ...GOLGE_ON_YUKLE,
  ...(TERLIK_FIRLAT_ON ? TERLIK_ON_YUKLE : []), // KASILMA-DUSUS: ilk düşüşte çözme olmasın
  ...(KARAKTER_ON ? [...KODES_ON_YUKLE, ...KURE_ON_YUKLE, MAFYA_BANKNOT_1, CADI_SUPURGE, KORSAN_HARITA, KORSAN_PAPAGAN_1, KORSAN_PAPAGAN_2, DISKO_PERUK, DISKO_PERUK_CAM] : []), // MAFYA: düşüş sahnesi ilk seferde takılmasın (küçük görseller)
  ...(KC_ARKA_ON ? [CARSI_UZAK, CARSI_SERIT, ...Object.values(KC_VARIANTS).flatMap((v) => [v.uzak, v.serit])] : []),
  ...(MARTI_ON && BOLUM_TEMA === "carsi" ? [CARSI_UZAK, CARSI_SERIT, ...CARSI_PARCA.map((q) => q.src)] : []),
];
(async () => {
  try {
    const assets = await Asset.loadAsync(PRELOAD_MODULES);
    const uris = assets.map((a) => a.localUri ?? a.uri).filter(Boolean) as string[];
    await CachedImage.prefetch(uris, { cachePolicy: "memory-disk" });
  } catch {}
})();

const BG_IMG_W = 941;
const BG_IMG_H = 1672;
const BG_FAR_OVERSCAN = 1.19; // REVIZYON-030: was 1.4 (bg is now Y-world-locked; smaller scale keeps the skyline off the HUD)
const BG_FAR_PARALLAX_RATIO = 0.06;

// GORSEL-015 iPhone-reddi fix (2026-09-22), "GERÇEK ÇATI TABANI": every
// rooftop-chimney asset is rooted so its OWN rendered bottom edge sits at
// EXACTLY world Y = ROOFTOP_GROUND_Y (150), regardless of cat/width -- see
// rootedTopY's derivation in procedural-course.ts (topY = GROUND_Y -
// heightAboveGround, and the rendered image's bottom = topY +
// heightAboveGround = GROUND_Y, algebraically, for every asset). A ground
// band, placed as a CHILD of the world container (styles.world) so it rides
// the exact same camera transform as every platform, sized so its top edge
// sits comfortably above ROOFTOP_GROUND_Y (guaranteeing full overlap with
// every asset's base by construction, not by visual luck) and tall enough
// that even the highest camera pull-up (standing on a "long" tower) still
// keeps its top edge at or above 35% of screen height. This is a solid-color
// SAFETY layer (always covers the full camera range, unlike the single
// hero-art near image below, which is finite width) -- kept from GORSEL-015.
const ROOFTOP_BAND_TOP_Y = ROOFTOP_GROUND_Y - 800; // world Y, well above every asset's base
const ROOFTOP_BAND_BOTTOM_Y = ROOFTOP_GROUND_Y + 3000; // far below any visible frame
const ROOFTOP_BAND_MARGIN_X = 400; // world units of horizontal slack each side

// GORSEL-016, "Her baca kolonunu bu ana görselin ALT çatı bandına göm": the
// REAL painted rooftop crop of the new master, drawn on TOP of the solid
// safety band above, also world-anchored (child of styles.world, same
// transform as platforms) so it never drifts from camY. NEAR_IMG_CROP_TOP
// (1290) is the measured source row where the sea ends and the foreground
// roof band begins (a little before the R>B crossover at ~1298, so the soft
// blend edge is included rather than a hard seam). NEAR_IMG_ANCHOR_WORLD_Y
// is where that source row is placed in world space: ROOFTOP_GROUND_Y - 40,
// i.e. 40 world units (~25 screen px at cameraZoom 0.62) ABOVE the common
// ground line, so every chimney base (always exactly at world Y=150) sinks
// visibly INTO the rendered crop, comfortably past the "en az 2 görünür px"
// floor, without the seam sitting right at a chimney's own base line.
const NEAR_IMG_CROP_TOP = 1290;
const NEAR_IMG_WORLD_SCALE = 0.6; // world units per source px
const NEAR_IMG_ANCHOR_WORLD_Y = ROOFTOP_GROUND_Y - 40;
const NEAR_IMG_RENDERED_W = BG_IMG_W * NEAR_IMG_WORLD_SCALE;
const NEAR_IMG_RENDERED_H = (BG_IMG_H - NEAR_IMG_CROP_TOP) * NEAR_IMG_WORLD_SCALE;
const NEAR_IMG_START_X = -300; // world X of the first tile's left edge (a bit before the start tower)
const NEAR_IMG_TILE_COUNT = 8; // covers the "first screen + first 10 jumps" scope of this task

// GORSEL-012 (2026-09-22): the GORSEL-004A chimney-top.png overlay and the
// GORSEL-011/011B column/roof-island overlays are retired (see PlatformView
// below and AI_REVIEW.md for the reasoning) -- their asset files are left
// on disk, unbundled, per this project's "don't delete without approval"
// convention, but nothing in this file requires them any more.

// Preserve historical scores separately because the scoring rules changed.
const SFX_MUTED_KEY = "carsamba.sfxMuted.v1";
// PATLAMA EŞİĞİ (2026-11-12, FARK raporu B; kullanıcı: "Evet, başla"):
// tam şarja ulaşınca OVER_WINDOW_MS'lik "son an" penceresi açılır. Pencerenin
// son SWEET_FROM kısmında bırakmak "Tam kıvam" (+OVER_BONUS puan). Pencereyi
// kaçırırsan amca dayanamaz: en yüksek güçle kendiliğinden fırlar, gaz büyük.
// Fizik değişmez: fırlatma hızı yine jumpVelocity(1); değişen yalnız zamanlama.
const OVERCHARGE = true as boolean;
const OVER_WINDOW_MS = 500;
const SWEET_FROM = 0.6;
const OVER_BONUS = 2;
// PATLAMA (2026-11-12, kullanıcı: "çok basınca adam patlasın, boka bulansın" -> seçim b:
// tur devam eder, çizgi film tarzı): pencere dolunca kahverengi "şlap" patlaması,
// amca o tur boyunca lekeli ve başında sinekler döner. Yeniden başlayınca temizlenir.
const SPLAT_ON = true as boolean;
const SPLAT_BLOBS = Array.from({ length: 14 }, (_, i) => {
  const h = (n: number) => ((Math.sin(i * 37.7 + n * 11.3) * 9187.31) % 1 + 1) % 1;
  return { a: (i / 14) * Math.PI * 2 + h(1) * 0.4, r: 26 + h(2) * 46, d: 9 + Math.round(h(3) * 14), c: i % 3 === 0 ? "#5a3a1e" : i % 3 === 1 ? "#7a4e2a" : "#8d6236" };
});
const FARTHEST_TOWER_KEY = "carsamba.farthestTower.v1";
// DURAK SEFERİ: gökyüzü tonu durak başına bir adım (sabah, öğle, ikindi, gün batımı, gece).
const SKY_STEPS = [0, 1, 2, 3, 4];
// Gece yıldızları: sabit yerleşim (gökyüzü bandı, üst %32).
const NIGHT_STARS = Array.from({ length: 18 }, (_, i) => {
  const h = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { x: 3 + h(1) * 92, y: 4 + h(2) * 28, r: 2 + Math.round(h(3) * 2), o: 0.55 + h(4) * 0.45 };
});
const CONFETTI_COLORS = ["#c0472b", "#e2a33a", "#3e7a52", "#1f4e79", "#fff8ec", "#b5482c"];
const CONFETTI = Array.from({ length: 22 }, (_, i) => {
  const h = (n: number) => ((Math.sin(i * 91.17 + n * 23.71) * 9631.13) % 1 + 1) % 1;
  return { x: h(1), drift: (h(2) - 0.5) * 0.25, delay: h(3) * 0.35, size: 10 + Math.round(h(4) * 7), rot: (h(5) - 0.5) * 720, c: CONFETTI_COLORS[i % CONFETTI_COLORS.length] };
});
// 2026-11-12 video 13-15-13: ilk tonlar telefonda neredeyse fark edilmedi (gök mavisi ~%5 ısındı) -> güçlendirildi.
const SKY_TINTS = ["rgba(255,205,130,0)", "rgba(255,206,120,0.20)", "rgba(255,150,70,0.30)", "rgba(240,90,70,0.36)", "rgba(16,26,74,0.50)"];
// KAR-FILTRE (2026-11-25): kapalı karlı havada güneşin turuncu ikindi/gün batımı ışığı yok -> aynı kararma, soğuk gri ton.
const SKY_TINTS_KAR = ["rgba(200,210,225,0)", "rgba(196,206,222,0.08)", "rgba(150,160,184,0.16)", "rgba(110,112,148,0.26)", "rgba(16,26,74,0.50)"];
const BEST_SCORE_KEY = REFERENCE_TRIAL ? "jumpcharge.bestScore.reference.v1" : "jumpcharge.bestScore";
// EXPERIMENTAL_COURSE (see src/game/config.ts) swaps the fixed, measured
// REFERENCE_COURSE for the procedural generator below, independent of
// REFERENCE_TRIAL's physics constants. Only this one flag decides which
// tower source is used -- everywhere else in this file keep using
// REFERENCE_TRIAL for physics/scoring exactly as before.
const USE_REFERENCE_COURSE = REFERENCE_TRIAL && !EXPERIMENTAL_COURSE;
// GORSEL-017 / OYUN_AKISI-004 (2026-09-23, user-authorized): this delivery
// replaces procedural generation with a FIXED, hand-measured sequence baked
// into 4 approved panel paintings (see src/game/panel-course.ts) -- "önce
// iPhone kabulü olmadan 100 atlayış sistemi kurma" explicitly asked NOT to
// build the infinite/procedural version yet. The old procedural/reference
// course code paths are left in place (not deleted) behind this flag so a
// future task can flip back or extend without re-deriving them.
//
// GORSEL-017 ROLLBACK-01 (2026-09-23, user-authorized emergency revert): a
// real iPhone video after HOTFIX-01 showed the panel integration itself
// still broken on-device (long gray loading area at start, vertical
// color-crush stripes, falling into decor with no readable target, instant
// 0-score game over) -- worse than the pre-GORSEL-017 baseline. Flipped
// back to false so the DEFAULT flow is the last known-good behavior (the
// procedural/reference course + old rooftop-chimney rendering, from before
// GORSEL-017). Nothing panel-related was deleted (assets, panel-course.ts,
// the render branches in this file, the edge-strip assets) -- only this one
// flag, so a future task can pick the panel work back up once the on-device
// visual/collision architecture is redesigned, without re-deriving any of
// it. Do NOT flip this back to true without new on-device evidence.
const USE_FIXED_PANEL_COURSE = false;
const PW = CONFIG.playerWidth;
const PH = CONFIG.playerHeight;
// Render size is independent of the existing collision dimensions.
const CHARACTER_WIDTH = PW * 2.16;

// GORSEL-006: temporary single-pose main character (approved side-profile
// sprite, 1024x1024 RGBA, facing right) replacing the old layered character
// render. VISUAL ONLY: the sprite is placed relative to the existing physics
// point (px, py) and never feeds back into physics. Sprite measurements
// (from the PNG's alpha > 128): both feet span x=244..492 (249px, center
// x=368) and the lowest opaque row is y=922 (its bottom edge = 923).
// Scale from the physics side, read-only: the sprite's feet are drawn exactly
// as wide as the sole span landing detection already uses (CONFIG.footSoles
// over CHARACTER_WIDTH*0.8), so the visible feet match what can land.
// Uniform scale only (no stretch): world units per sprite pixel.
const SOLE_BODY_WIDTH = CHARACTER_WIDTH * 0.8;
const SOLE_LEFT = CONFIG.footSoles[0][0];
const SOLE_RIGHT = CONFIG.footSoles[1][1];
const SOLE_CENTER_OFFSET = ((SOLE_LEFT + SOLE_RIGHT) / 2 - 0.5) * SOLE_BODY_WIDTH;
const SPRITE_SCALE = ((SOLE_RIGHT - SOLE_LEFT) * SOLE_BODY_WIDTH) / POSE_FEET_SPAN_PX;
// GAZ trial: puffs leave from the hips, a little behind the body.
const FART_CHAR_H = CHARGE_POSES[0].h * SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
// KORSAN-YALNIZ: papağanın omuz noktası, ayak tabanına göre (px'e göre x, tabandan yukarı y). Gözle; simde ayarlandı.
const PAPAGAN_OMUZ_DX = SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE - FART_CHAR_H * 0.06;
const PAPAGAN_OMUZ_Y = FART_CHAR_H * 0.66;
const PAPAGAN_UCUS_MS = 2200;
// EDITOR-DUZELTME-2: şarj çubuğu ölçüleri (dünya birimi; yalnız çizim).
const SARJ_CUBUK_ON = false as boolean;
const SARJ_W = 36;
const SARJ_H = Math.round(FART_CHAR_H * 0.9);
const SARJ_KONTUR = 7;
const SARJ_DX = 92;
// KALKIŞTA SİLKELENME: 8 kar tanesi, dünya biriminde (amca boyuna göre), ~0,8 sn yerçekimiyle düşer.
const SHED_FLAKES = Array.from({ length: 8 }, (_, i) => {
  const h = (n: number) => ((Math.sin(i * 31.7 + n * 17.3) * 7919.3) % 1 + 1) % 1;
  const H = CHARGE_POSES[0].h * SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
  return { ox: (h(1) - 0.5) * H * 0.3, vx: (h(2) - 0.65) * H * 0.9, vy: -(0.15 + h(3) * 0.45) * H, d: H * (0.022 + h(4) * 0.02) };
});
// İÇ SES (2026-11-20): amcanın başının üstünde düşünce balonu; ekran uzayında (yazı kamera yakınlaştırmasıyla küçülmesin).
const THINK_HEAD_H = CHARGE_POSES[0].h * SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
function ThoughtBubble({ text, px, py, camX, camY }: { text: string; px: SharedValue<number>; py: SharedValue<number>; camX: SharedValue<number>; camY: SharedValue<number> }) {
  const st = useAnimatedStyle(() => {
    const s = CONFIG.cameraZoom;
    const x = (px.value + SOLE_CENTER_OFFSET - camX.value) * s;
    const y = (py.value + PH / 2 - THINK_HEAD_H * 0.98 - camY.value) * s;
    return { transform: [{ translateX: x - 24 }, { translateY: y - 70 }] };
  });
  return (
    <Animated.View pointerEvents="none" entering={FadeIn.duration(180)} exiting={FadeOut.duration(250)} style={[{ position: "absolute", left: 0, top: 0, zIndex: 30 }, st]}>
      <View style={{ maxWidth: 210, backgroundColor: "rgba(255,252,244,0.97)", borderRadius: 18, borderWidth: 2, borderColor: "#5b3a24", paddingHorizontal: 12, paddingVertical: 7 }}>
        <Text style={{ color: "#3b2516", fontSize: 15, fontWeight: "700", fontStyle: "italic" }}>{text}</Text>
      </View>
      <View style={{ position: "absolute", left: 18, bottom: -12, width: 10, height: 10, borderRadius: 5, backgroundColor: "rgba(255,252,244,0.97)", borderWidth: 2, borderColor: "#5b3a24" }} />
      <View style={{ position: "absolute", left: 10, bottom: -22, width: 6, height: 6, borderRadius: 3, backgroundColor: "rgba(255,252,244,0.97)", borderWidth: 1.5, borderColor: "#5b3a24" }} />
    </Animated.View>
  );
}

// MAHALLE (2026-11-20): teyzenin/kedinin konuşma balonu; dünya noktası (wx, wy) ekrana çevrilir.
function SpeechBubble({ text, wx, wy, camX, camY, screenW }: { text: string; wx: number; wy: number; camX: SharedValue<number>; camY: SharedValue<number>; screenW: number }) {
  // Balon ekranın içinde kalır (video: kamera kayınca "…a geldi!" gibi yarım görünüyordu).
  const maxX = Math.max(8, screenW - 8 - Math.min(200, 24 + text.length * 8.6));
  const st = useAnimatedStyle(() => {
    const s = CONFIG.cameraZoom;
    const x = Math.min(maxX, Math.max(8, (wx - camX.value) * s - 20));
    return { transform: [{ translateX: x }, { translateY: (wy - camY.value) * s - 50 }] };
  });
  return (
    <Animated.View pointerEvents="none" entering={FadeIn.duration(160)} exiting={FadeOut.duration(250)} style={[{ position: "absolute", left: 0, top: 0, zIndex: 31 }, st]}>
      <View style={{ maxWidth: 200, backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#7a3b1f", paddingHorizontal: 10, paddingVertical: 5 }}>
        <Text style={{ color: "#5a2a14", fontSize: 15, fontWeight: "900" }}>{text}</Text>
      </View>
      <View style={{ position: "absolute", left: 14, bottom: -7, width: 0, height: 0, borderLeftWidth: 7, borderRightWidth: 7, borderTopWidth: 9, borderLeftColor: "transparent", borderRightColor: "transparent", borderTopColor: "#7a3b1f" }} />
    </Animated.View>
  );
}

// HANIM ARIYOR (2026-11-20): oyun sonunda üstten kayan telefon bildirimi.
function HanimBanner({ text, top, onClose }: { text: string; top: number; onClose: () => void }) {
  return (
    <Animated.View entering={FadeInDown.duration(380)} exiting={FadeOut.duration(260)} style={{ position: "absolute", left: 10, right: 10, top, zIndex: 120, alignItems: "center" }}>
      <Pressable onPress={onClose} testID="hanim-banner" style={{ width: "100%", maxWidth: 420, backgroundColor: "rgba(246,244,240,0.97)", borderRadius: 22, paddingHorizontal: 14, paddingVertical: 11, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.22, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }}>
        <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: "#34c759", alignItems: "center", justifyContent: "center", marginRight: 11 }}>
          <Text style={{ fontSize: 22 }}>📞</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={{ fontSize: 15, fontWeight: "700", color: "#111" }}>Hanım 💕</Text>
            <Text style={{ fontSize: 13, color: "#8a8a8e" }}>şimdi</Text>
          </View>
          <Text style={{ fontSize: 15, color: "#1c1c1e", marginTop: 1 }}>{text}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function ShedFlake({ f, shed, shedX, shedY, shedAmt }: { f: (typeof SHED_FLAKES)[number]; shed: SharedValue<number>; shedX: SharedValue<number>; shedY: SharedValue<number>; shedAmt: SharedValue<number> }) {
  const H = CHARGE_POSES[0].h * SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
  const st = useAnimatedStyle(() => {
    const t = shed.value;
    const T = t * 0.8;
    return {
      opacity: t > 0 && t < 1 ? (1 - t) * Math.min(1, shedAmt.value * 2.2) : 0,
      transform: [{ translateX: shedX.value + f.ox + f.vx * T }, { translateY: shedY.value + f.vy * T + 2.2 * H * T * T }],
    };
  });
  return <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: f.d, height: f.d, borderRadius: f.d / 2,
    backgroundColor: "#ffffff", borderWidth: 1, borderColor: "rgba(110,135,170,0.6)" }, st]} />;
}
// PİJAMA ANI: çatı kapısı ayaktaki amcadan ~%30 uzun (dünya birimi).
const DOOR_H = FART_CHAR_H * DOOR_HEIGHT_RATIO;
// KURUKAFA: amcanın gövdesinin yarı genişliği (çizilen pozun ~%60'ı, kollar dahil).
const SKULL_BADGE_W = 280; // dünya birimi (kamera 0,4 -> ~110 nokta)
const SKULL_BADGE_H = 100;
const BUBBLE_W = 560;
// Saçak buz sarkıtları (kar): yüzde konum, uzunluk/genişlik dünya birimi; sabit yerleşim.
const ICICLES = Array.from({ length: 11 }, (_, i) => {
  const h = (n: number) => ((Math.sin(i * 19.19 + n * 7.7) * 4373.1) % 1 + 1) % 1;
  return { x: 3 + (i / 11) * 92 + h(1) * 4, h: 12 + Math.round(h(2) * 22), w: 4 + Math.round(h(3) * 3) };
}); // dünya birimi (kamera ~0,4)
const BUBBLE_H = 260;
const CHAR_BODY_HALF_W = (CHARGE_POSES[0].w * SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL * 0.6) / 2;
const DOOR_W = DOOR_H * DOOR_ASPECT;
const FART_FEET_DX = SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
// 2026-11-11 user: gas came out too high (chest level in ScreenRecording
// 15-04-35); the newest puff now sits on the seat of the tracksuit.
const FART_HIP = FART_CHAR_H * 0.27;
const FART_BACK = FART_CHAR_H * 0.11;
const FART_BOX = FART_CHAR_H * 0.45;
const MARTI_SOURCE = require("@/assets/environment/ambient/marti.png");
const POOL = 14; // fixed pool of platform views (only ~5 are visible at once)
const POOL_IDX = Array.from({ length: POOL }, (_, i) => i);
const BOLUM_IDX = Array.from({ length: BOLUM_N }, (_, i) => i);
// REVIZYON-060: a pool slot shows the platform whose id % POOL equals the
// slot, NOT the platform at that array index. Array-index slots re-targeted
// every slot (all their layout props) whenever cleanup sliced the list -- a
// mid-flight UI-thread layout burst measured as the iPhone freezes. With id
// slots a cleanup changes no slot and a spawn changes exactly one. The live
// list never exceeds 10 platforms (sim, zoom 0.40), so ids never collide.
function slotPlatform(list: any[], slot: number) {
  "worklet";
  for (let i = 0; i < list.length; i++) {
    // MARTI KAPTI: deniz yüzeyleri kendi havuzunda (DenizSlot) çizilir; kule yuvalarını işgal etmez.
    if (list[i].id % POOL === slot && !list[i].deniz) return list[i];
  }
  return undefined;
}
// TASARIM 2026-11-16: emoji yerine tek renkli iOS simgeleri (el çizimi sanatla çatışmasın).
function Ico({ name, size = 22, color = "#6e4632" }: { name: string; size?: number; color?: string }) {
  return <SymbolView name={name as any} size={size} tintColor={color} type="monochrome" style={{ width: size, height: size }} />;
}

// KARTPOSTAL OYUN SONU (2026-11-16): kullanıcı "tasarım sıkıcı"; editörlerin ortak önerisi:
// kartpostal + posta damgası, sayarak artan skor, amcanın ifadeli kafası çıkartma. Yeni görsel yok.
const PC_STICKER = {
  rec: require("@/assets/characters/charge-100-r12-ifade.png"),
  mid: require("@/assets/characters/charge-050-r12-ifade.png"),
  low: require("@/assets/characters/charge-000-r12.png"),
};
const PC_STICKER_YAGMUR = {
  rec: { src: RAIN_POSE_SOURCES[8], h: 892 },
  mid: { src: RAIN_POSE_SOURCES[4], h: 1005 },
  low: { src: RAIN_POSE_SOURCES[0], h: 1103 },
};
const PC_STAMP = require("@/assets/postcards/kartpostal-galata.jpg");
const PC_HAND = Platform.OS === "ios" ? "Noteworthy-Bold" : undefined;
const PC_TYPE = Platform.OS === "ios" ? "AmericanTypewriter-Bold" : undefined;
const PC_SCRIPT = Platform.OS === "ios" ? "SnellRoundhand-Bold" : undefined;
const TR_MONTHS_TITLE = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const TR_MONTHS = ["OCAK", "ŞUBAT", "MART", "NİSAN", "MAYIS", "HAZİRAN", "TEMMUZ", "AĞUSTOS", "EYLÜL", "EKİM", "KASIM", "ARALIK"];
const countUpMs = (n: number) => (n <= 0 ? 0 : Math.min(900, 300 + n * 12));
function CountUp({ to, style }: { to: number; style: any }) {
  const [v, setV] = useState(0);
  const pop = useSharedValue(1);
  useEffect(() => {
    const dur = countUpMs(to);
    if (dur === 0) { setV(0); return; }
    const start = Date.now();
    const id = setInterval(() => {
      const k = Math.min(1, (Date.now() - start) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k >= 1) {
        clearInterval(id);
        pop.value = withSequence(withTiming(1.14, { duration: 110 }), withSpring(1, { damping: 9, stiffness: 220 }));
      }
    }, 16);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  return <Animated.Text style={[style, st]}>{v}</Animated.Text>;
}
function Postmark({ delay, styles, label = "YENİ REKOR", small = false }: { delay: number; styles: any; label?: string; small?: boolean }) {
  const k = useSharedValue(0);
  useEffect(() => {
    k.value = withDelay(delay + 120, withSpring(1, { damping: 7, stiffness: 160, mass: 0.8 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const st = useAnimatedStyle(() => ({
    opacity: Math.min(1, k.value * 1.6) * 0.9,
    transform: [{ rotate: "-14deg" }, { scale: 2.3 - 1.3 * k.value }],
  }));
  const d = new Date();
  return (
    <Animated.View pointerEvents="none" style={[styles.pcPostmark, small && styles.pcPostmarkSm, st]}>
      <View style={[styles.pcPostmarkInner, small && styles.pcPostmarkInnerSm]}>
        {!small && <Text style={styles.pcPostmarkSmall} numberOfLines={1}>BYZANTION</Text>}
        <Text style={[styles.pcPostmarkBig, small && { fontSize: 11 }]} numberOfLines={1} adjustsFontSizeToFit>{label}</Text>
        {!small && <Text style={styles.pcPostmarkSmall} numberOfLines={1}>{d.getDate()} {TR_MONTHS[d.getMonth()]}</Text>}
      </View>
    </Animated.View>
  );
}

// HAYALET YARIŞ: yarışın canlı durumu (JS tarafı).
type RaceState = {
  seed: number; startedAt: number; pausedAt: number; pausedTotal: number; ended: boolean; waiting: boolean;
  far: number; best: number; runs: number; log: RaceLog;
  ghost: RaceData | null; oppName: string; matchID?: string;
  // CANLI YARIŞ: kurallar durumu + rakip olay akışı (test rakibi = bot, yalnız geliştirme; ya da GKMatch: ag).
  canli?: { d: CanliDurum; rivalLog: RaceLog; bot: TestRakip | null; respawnAt: number; ag: boolean };
};
// CANLI YARIŞ 2. aşama: Game Center maç oturumu (eşleşmeden kopuşa kadar). Yarış içi hakem alanları yarış başında sıfırlanır.
type CanliAgOturum = {
  localId: string; rakipId: string; rakipAd: string; host: boolean;
  asama: "hello" | "geri" | "yaris" | "bitti";
  helloGeldi: boolean; startGitti: boolean;
  bekleyenEv: [number, number, number, number][];
  hakem: Hakem | null; sonS: number; dusus: number; dogusBekle: number;
  kopukTimer: ReturnType<typeof setTimeout> | null;
  helloTimer: ReturnType<typeof setInterval> | null;
  geriTimer: ReturnType<typeof setInterval> | null;
  basladi: number;
};
function raceElapsed(rc: RaceState) {
  return (rc.pausedAt || Date.now()) - rc.startedAt - rc.pausedTotal;
}
// Bitmiş yarış sonucu, meydan okuyanın açısından: 1 kazandım, -1 kaybettim, 0 berabere.
function raceOutcome(c: { race?: string; replyRace?: string; score: number; reply?: number }) {
  const a = decodeRace(c.race);
  const b = decodeRace(c.replyRace);
  if (a && b) return compareRace(a, b);
  const r = c.reply ?? 0;
  return r > c.score ? -1 : r === c.score ? 0 : 1;
}
// Sayaç + ilerleme şeridi kendi içinde yeniden çizilir (ana bileşen her saniye render edilmez).
const RaceHud = memo(function RaceHud(props: {
  raceRef: { current: RaceState | null };
  ghostRef: { current: { idx: number; tower: number; far: number; falling: boolean } };
  towerRef: { current: number };
  tick: () => void;
  onTimeUp: () => void;
  bottom: number;
  top?: number;
}) {
  const { raceRef, ghostRef, towerRef, tick, onTimeUp, bottom, top } = props;
  const [, force] = useState(0);
  useEffect(() => {
    let last = "";
    const id = setInterval(() => {
      const rc = raceRef.current;
      if (!rc || rc.ended) return;
      tick();
      if (rc.ended) return;
      const left = RACE_MS - raceElapsed(rc);
      if (!rc.canli && left <= 0) { onTimeUp(); return; } // canlı yarışta süre yok
      const g = ghostRef.current;
      const cd = rc.canli?.d;
      const key = `${rc.canli ? "" : clockText(left)}|${towerRef.current}|${rc.far}|${g.tower}|${g.far}|${cd ? `${cd.ben}|${cd.rakip}|${cd.kedi}` : ""}`;
      if (key !== last) { last = key; force((n) => n + 1); }
    }, 100);
    return () => clearInterval(id);
  }, [raceRef, ghostRef, towerRef, tick, onTimeUp]);
  const rc = raceRef.current;
  if (!rc) return null;
  if (rc.canli) {
    // CANLI YARIŞ: üstte 0..25 şeridi, iki oyuncu + kedi işareti.
    const d = rc.canli.d;
    const rk = ghostRef.current.tower;
    const pos = (k: number) => `${Math.min(100, Math.max(0, (k / CANLI_BITIS) * 100))}%` as const;
    const kediK = d.kedi === BEN ? d.ben : d.kedi === RAKIP ? rk : CANLI_KEDI_KULE;
    return (
      <View pointerEvents="none" style={{ position: "absolute", left: 60, right: 16, top: top ?? 90, alignItems: "center", zIndex: 40 }} testID="canli-hud">
        <View style={{ width: "100%", maxWidth: 420, borderRadius: 14, paddingVertical: 6, paddingHorizontal: 12, backgroundColor: "rgba(42,27,18,0.78)" }}>
          <Text style={{ color: "#fff", fontSize: 14, fontWeight: "900", textAlign: "center" }} numberOfLines={1}>
            Sen {Math.min(d.ben, CANLI_BITIS)}/{CANLI_BITIS} · Rakip {Math.min(rk, CANLI_BITIS)}/{CANLI_BITIS}
          </Text>
          <View style={{ height: 8, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.18)", marginTop: 10, marginBottom: 4, marginHorizontal: 7 }}>
            {CANLI_KEDI_ON && CANLI_BALIK.map((b) => <View key={b} style={{ position: "absolute", top: 1, width: 6, height: 6, marginLeft: -3, borderRadius: 3, backgroundColor: "#7fc4e8", left: pos(b) }} />)}
            {CANLI_KEDI_ON && <Text style={{ position: "absolute", top: -12, fontSize: 14, marginLeft: -9, left: pos(kediK) }}>🐈</Text>}
            <View style={{ position: "absolute", top: -3, width: 14, height: 14, marginLeft: -7, borderRadius: 7, backgroundColor: "#b9a0ff", left: pos(rk) }} />
            <View style={{ position: "absolute", top: -3, width: 14, height: 14, marginLeft: -7, borderRadius: 7, backgroundColor: "#ff9a3c", borderWidth: 2, borderColor: "#fff", left: pos(d.ben) }} />
            <Text style={{ position: "absolute", top: -6, right: -10, fontSize: 12 }}>🏁</Text>
          </View>
          {!!rc.canli.bot && <Text style={{ color: "#ffd66b", fontSize: 11, fontWeight: "900", textAlign: "center", marginTop: 2 }}>TEST RAKİBİ</Text>}
        </View>
      </View>
    );
  }
  const left = RACE_MS - raceElapsed(rc);
  const g = ghostRef.current;
  const me = towerRef.current;
  const myFar = Math.max(rc.far, me);
  const span = Math.max(20, myFar, g.far, me, g.tower) * 1.1;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 16, right: 16, bottom, alignItems: "center", zIndex: 40 }} testID="race-hud">
      <View style={{ width: "100%", maxWidth: 420, borderRadius: 16, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "rgba(42,27,18,0.78)" }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={{ color: left < 20000 ? "#ffb4a0" : "#fff", fontSize: 22, fontWeight: "900" }}>⏱ {clockText(left)}</Text>
          <Text style={{ color: "#ffd66b", fontSize: 13, fontWeight: "800" }}>Sen: kule {me} · en uzak {myFar}</Text>
        </View>
        {rc.ghost && (
          <Text style={{ color: "#d9c8ff", fontSize: 13, fontWeight: "800", textAlign: "right", marginTop: 2 }} numberOfLines={1}>
            👻 {rc.oppName || "Rakip"}: kule {g.tower} · en uzak {g.far}
          </Text>
        )}
        <View style={{ height: 8, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.18)", marginTop: 6 }}>
          {rc.ghost && <View style={{ position: "absolute", top: -3, width: 14, height: 14, borderRadius: 7, backgroundColor: "#b9a0ff", left: `${Math.min(97, (g.tower / span) * 100)}%` }} />}
          <View style={{ position: "absolute", top: -3, width: 14, height: 14, borderRadius: 7, backgroundColor: "#ff9a3c", borderWidth: 2, borderColor: "#fff", left: `${Math.min(97, (me / span) * 100)}%` }} />
        </View>
      </View>
    </View>
  );
});

function platformById(list: any[], id: number) {
  "worklet";
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) return list[i];
  }
  return undefined;
}

// tiny helper to avoid repeating absolute-fill spread
function absoluteFill() {
  return { position: "absolute" as const, top: 0, left: 0, right: 0, bottom: 0 };
}

// KARGA (2026-11-23): kulenin kendi koordinatında tünek; house view ile aynı hesap. slot>=0 kulenin kendi
// kargası, slot<0 herhangi bir tünek (tuz = -slot; uçup gelen karga için). wx/wy dünya koordinatı.
function kargaYer(g: any, slot: number) {
  "worklet";
  if (!KARGA_ON || !g || (MAHALLE_ON && sakin(g.p.id) !== 0)) return null;
  const id = g.p.id;
  const q = Math.floor(houseHash(id, 1) * 4) % 4;
  let v = Math.floor(houseHash(id, 4) * FACADE_CELLS) % FACADE_CELLS;
  if (v === Math.floor(houseHash(id - 1, 4) * FACADE_CELLS) % FACADE_CELLS) v = (v + 1 + Math.floor(houseHash(id, 5) * (FACADE_CELLS - 1))) % FACADE_CELLS;
  const d = slot >= 0
    ? kargaTunek(id, slot, v, FACADE_PERIOD_PX[v], FACADE_STARTS_PX[v][q], 30, KARGA_MAX_Y)
    : kargaTunekAny(id, -slot, v, FACADE_PERIOD_PX[v], FACADE_STARTS_PX[v][q], 30, KARGA_MAX_Y);
  if (!d) return null;
  const s = HOUSE_COL_W / 350;
  const B = FART_CHAR_H * KARGA_BOX_K;
  const x = (g.fw - HOUSE_COL_W) / 2 + d.x * s;
  const y = g.rise + HOUSE_GUTTER_H - HOUSE_GUTTER_OVERLAP + d.y * s;
  if (x - B * 0.27 < 0 || x + B * 0.27 > g.fw) return null; // dar kulede kenardan taşmasın
  return { x, y, wx: g.p.x - g.r + x, wy: g.p.topY + y, flip: d.flip, seed: d.seed };
}
function kargaGeom(list: any[], id: number) {
  const p = platformById(list, id);
  if (!p) return null;
  const r = houseRun(p, platformById(list, id - 1), platformById(list, id + 1));
  return { p, r, rise: r * HOUSE_HIP_SLOPE, fw: p.width + 2 * r };
}
const OYUN_SONU_TEST = false as boolean; // GEÇİCİ: toast/çip konum denemesi (teslimde false)
const DUSUS_ON = true as boolean; // düşüş kesinleşince "eyvah" çırpınması (2026-11-23, plan AMCA-DUSUS)
const BEDEN_ON = true as boolean; // amcanın inişten sonraki beden dili pozları (2026-11-23)
const BEDEN_TEST = false as boolean; // GEÇİCİ: her inişte sırayla 3 poz (simülatör denemesi); teslimde false
const KARGA_POOL_IDX = Array.from({ length: KARGA_HAVUZ }, (_, i) => i);
const KARGA_POOL_SRC = [KARGA_TUNEMIS, KARGA_BAKIS, KARGA_HAVALANMA, KARGA_YEM]; // poz: 0 tünemiş, 1 bakış, 2 uçuş, 3 yem

// PERF-KAYIT: Game'in hangi useState'inin değiştiğini izler (yalnız EXPO_PUBLIC_PERF=1; aksi halde düz useState).
let stSira = -1;
const stSarici = new WeakMap<Function, Function>();
function useStateIz<T>(ilk: T | (() => T)): [T, (v: T | ((o: T) => T)) => void] {
  const r = useStateReact(ilk);
  if (stSira < 0) return r;
  const n = stSira++;
  let w = stSarici.get(r[1]);
  if (!w) {
    const asil = r[1];
    w = (v: unknown) => { let a = ""; try { a = typeof v === "function" ? "fn" : JSON.stringify(v)?.slice(0, 18) ?? ""; } catch {} perfIz(`st${n}=${a}`, 1); asil(v as T); };
    stSarici.set(asil, w);
  }
  return [r[0], w as (v: T | ((o: T) => T)) => void];
}
const useState = PERF_KAYIT_ON ? useStateIz : useStateReact;

export default function Game() {
  if (PERF_KAYIT_ON) stSira = 0;
  const perfRenderT0 = PERF_KAYIT_ON ? performance.now() : 0; // PERF-KAYIT: Game render+commit süresi
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useStyles();
  const { width: W, height: H } = useWindowDimensions();

  // --- JS-side reactive state (events only, never per-frame) ---------------
  const [score, setScoreState] = useState(0);
  // TAKILMA: canlı skor depoda; Game durumu yalnız 0↔>0 ve rekor sınırı geçişlerinde ve oyun sonunda güncellenir.
  const skorDepo = useRef(depo(0)).current;
  const skorStateRef = useRef(0);
  const setScore = useCallback((v: number) => {
    skorDepo.set(v);
    const c = skorStateRef.current, b = bestRef.current;
    if ((v === 0) !== (c === 0) || (v > b) !== (c > b)) { skorStateRef.current = v; setScoreState(v); }
  }, [skorDepo]);
  const skorEsitle = () => { skorStateRef.current = scoreRef.current; setScoreState(scoreRef.current); };
  const [lastJump, setLastJump] = useState<{ ms: number; percent: number; visualPercent: number; pressToFirstFrameMs: number } | null>(null);
  const reportJump = useCallback((ms: number, power: number, launchVX: number, launchVY: number, width: number, fromId: number, lastVisualCharge: number, pressToFirstFrameMs: number) => {
    setLastJump({ ms: Math.round(ms), percent: Math.round(power * 100), visualPercent: Math.round(lastVisualCharge * 100), pressToFirstFrameMs: Math.round(pressToFirstFrameMs) });
    // TEMPORARY diagnostic fields (visualCharge, pressToFirstFrameMs) added
    // per CLAUDE_CHARGE_TIMING_RESULT.md to compare what the player saw
    // against the launch-determining native-timestamp charge on a real
    // device. Safe to remove once the mismatch question is settled.
    console.info("[jump-measurement]", JSON.stringify({ heldMs: ms, charge: power, visualCharge: lastVisualCharge, pressToFirstFrameMs, vx: launchVX, vy: launchVY, screenWidth: width, fromPlatformId: fromId }));
  }, []);
  const [best, setBest] = useState(0);
  // FAZ2 kapanış (2026-11-12): ses aç/kapa, kalıcı.
  const [sfxMuted, setSfxMutedState] = useState(false);
  useEffect(() => {
    if (!DURAK_SEFER) return;
    storage.getItem<number>(FARTHEST_TOWER_KEY, 0).then((v) => {
      if (typeof v === "number" && v > 0) {
        freeFarthestRef.current = v;
        if (modeRef.current === "free") {
          farthestRef.current = v;
          recordFlagId.value = v;
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    storage.getItem<boolean>(SFX_MUTED_KEY, false).then((m) => {
      if (m === true) {
        setSfxMuted(true);
        setSfxMutedState(true);
      }
    });
  }, []);
  const toggleSfx = useCallback(() => {
    setSfxMutedState((prev) => {
      const next = !prev;
      setSfxMuted(next);
      storage.setItem(SFX_MUTED_KEY, next);
      return next;
    });
  }, []);
  const [gameOver, setGameOver] = useState(false);
  // PUAN İSTE: her yeni oyunda artar; puan penceresi gecikmeli istenirken oyuncu yeni oyuna geçtiyse sorulmaz.
  const oyunNoRef = useRef(0);
  // DURAK OYUNU (Harem Bagaj İstifi): açıkken ana oyun durur (running = 0).
  const [bagaj, setBagaj] = useState(false);
  const bagajRef = useRef(false); // bu koşuda açıldı mı
  // AÇILIŞ MENÜSÜ (2026-11-16): kullanıcı "oyunun ilk açılışında bir menü olmalı, hemen oyun açılıyor".
  const [menuOpen, setMenuOpen] = useState(MENU_ON);
  // GERÇEK İSTANBUL (2026-11-17): hava, saat, ay, pil.
  const [istWeather, setIstWeather] = useState<IstWeather | null>(null);
  const [weatherTest, setWeatherTest] = useState(-1); // -1 = gerçek hava
  const [sceneTest, setSceneTest] = useState(0); // uzun basış: 0 kapalı, 1 gece+dolunay+pil az, 2 şarjda
  const [battery, setBattery] = useState<{ level: number; charging: boolean } | null>(null);
  const [clockTick, setClockTick] = useState(0);
  const realSkyRef = useRef(ISTANBUL_ON ? realSkyStep() : 0);
  const lowBatteryToldRef = useRef(false);
  const [gcPlayer, setGcPlayer] = useState<GameCenter.GameCenterPlayer | null>(null);
  const gcNameRef = useRef("");
  useEffect(() => { gcNameRef.current = gcPlayer?.displayName ?? ""; }, [gcPlayer]);
  const [coverMounted, setCoverMounted] = useState(true);
  const coverOpacity = useSharedValue(1);
  const coverStyle = useAnimatedStyle(() => ({ opacity: coverOpacity.value }));
  const [gameReady, setGameReady] = useState(false);
  const [loadedArt, setLoadedArt] = useState<Record<string, boolean>>({});
  const [artError, setArtError] = useState(false);
  // Temporary device measurement: JS-observed native image events, not separate network/decode timings.
  const [artOrigin] = useState(() => performance.now());
  const [artTimings, setArtTimings] = useState({ starts: {} as Record<string, number>, ends: {} as Record<string, number> });
  const artClock = useRef({ origin: artOrigin, starts: {} as Record<string, number>, ends: {} as Record<string, number> });
  // 2026-09-22 (iPhone test rejection, item 4): was defaulting to visible,
  // so this dev-only debug box (already __DEV__-gated at render below) sat
  // on top of the charge area on every single launch, blocking the first
  // tap until "Kapat" was pressed -- that, not the asset loading itself,
  // was the "slow/dirty startup" the tester saw. It no longer auto-opens;
  // the underlying measurement still runs (markArtStarted/Loaded always
  // fire), it is just not shown unless something sets this true.
  const [showArtTiming, setShowArtTiming] = useState(false);
  const markArtStarted = useCallback((name: string) => {
    const clock = artClock.current;
    if (clock.starts[name] === undefined) clock.starts[name] = performance.now() - clock.origin;
  }, []);
  const markArtLoaded = useCallback((name: string) => {
    const clock = artClock.current;
    if (clock.ends[name] === undefined) {
      clock.ends[name] = performance.now() - clock.origin;
      setArtTimings({ starts: { ...clock.starts }, ends: { ...clock.ends } });
      console.info("[art-load]", name, JSON.stringify({ startMs: clock.starts[name], readyMs: clock.ends[name] }));
    }
    setLoadedArt(previous => previous[name] ? previous : { ...previous, [name]: true });
  }, []);
  const poseLoads = useRef(0); // all 9 R12 pose bitmaps must be decoded before the first live frame
  const failArt = useCallback(() => setArtError(true), []);
  const artReady = loadedArt.background && loadedArt.character && loadedArt.bricks;
  // REVIZYON-022 (2026-09-24): first playable frame waits for the three
  // visible layers (background, RooftopDistrict, character idle) so nothing
  // pops in late; an asset error releases the gate instead of soft-locking.
  // REVIZYON-038A: R038 deliberately reduced the three category-specific
  // rooftop render trees to one shared rooftop image. Waiting for the removed
  // rooftop1/rooftop2 onLoad callbacks kept the cover mounted forever and
  // disabled the responder, so the game appeared not to start on iPhone.
  // REVIZYON-042: the shaft is synchronous View/gradient art and has no asset
  // gate. Background + district + character are the only visible bitmaps that
  // must decode before input is enabled.
  // REVIZYON-056: with the back row switched off nothing loads the district image.
  const districtReady = loadedArt.district || (!POPUP && !SHOW_BACK_DISTRICT);
  const assetsReady = gameReady && ((loadedArt.background && districtReady && loadedArt.character) || artError);

  useEffect(() => {
    if (assetsReady) {
      // Örtüyü anında kaldır, menü bir kare çizilince açılış ekranını kapat -> doğrudan menü.
      coverOpacity.value = 0;
      setCoverMounted(false);
      requestAnimationFrame(() => requestAnimationFrame(hideOpening));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetsReady]);

  // TAKILMA: "Tam isabet!" yazısı depoda (Game yeniden çizilmez).
  const popDepo = useRef(depo<PopDurum>({ vis: false, label: "Tam isabet!", sub: "", n: 0 })).current;
  const setPerfectVisible = (v: boolean) => { const o = popDepo.get(); if (o.vis !== v || v) popDepo.set({ ...o, vis: v, n: v ? o.n + 1 : o.n }); };
  const setLandingLabel = (l: string) => { const o = popDepo.get(); if (o.label !== l) popDepo.set({ ...o, label: l }); };
  const setLandingSub = (t: string) => { const o = popDepo.get(); if (o.sub !== t) popDepo.set({ ...o, sub: t }); };
  const [quip, setQuip] = useState(GAME_OVER_LINE);
  const [goInfo, setGoInfo] = useState({ prevBest: 0, newRecord: false });
  // EDITOR-DUZELTME (2026-12-03): menü kartı Amca'nın kafasını örtmesin (kart ölçülür, gerekirse yukarıdan küçülür).
  const [menuKart, setMenuKart] = useState<{ y: number; h: number } | null>(null);
  const [menuAmcaUst, setMenuAmcaUst] = useState<number | null>(null);
  // Düşüş geri bildirimi ("Az bastın!" / "Fazla bastın!") ve bitiş kartının kısa beklemesi (yalnız arayüz).
  const [fallMsg, setFallMsg] = useState<{ text: string; x: number; k: number } | null>(null);
  const [terlik, setTerlik] = useState<{ x: number; k: number } | null>(null);
  // CADI-DUSUS (kullanıcı: "sopası ekrana fırlasın"): süpürge, cadı bıraktığı anda elinden kalkıp cama uçar (oyun bitişini beklemez).
  const [cadiSupurge, setCadiSupurge] = useState<{ x: number; y?: number; k: number } | null>(null);
  const cadiAtildi = useRef(false);
  const cadiBirak = useCallback((x: number, y?: number) => {
    cadiAtildi.current = true;
    setCadiSupurge({ x: Math.max(30, Math.min(W - 30, x)), y, k: Date.now() });
    setTimeout(() => { if (SFX_ON) playSfx("terlik"); if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); }, TERLIK_UCUS_MS);
  }, [W]);
  const [goBekle, setGoBekle] = useState(false);
  const goBekleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // BULUTLU KULE · YILDIRIM denemesi: durum (bayrak kapalıyken hep başlangıç değerinde; hiçbir şey çizilmez).
  const bulutAktif = useSharedValue(1);
  const yId = useSharedValue(-1);
  const yT = useSharedValue(0);
  const bulutSaat = useSharedValue(0);
  const diken = useSharedValue(0);
  // KÖMÜR AMCA (2026-12-10): ikinci şimşek doğrudan çarpınca (yalnız çizim/ses).
  const komur = useSharedValue(0);
  const komurAt = useSharedValue(0);
  const duman = useSharedValue(0);
  const izX = useSharedValue(0), izY = useSharedValue(0), izOp = useSharedValue(0);
  const silkT = useSharedValue(0), silkX = useSharedValue(0), silkY = useSharedValue(0);
  const bulutTimer2 = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bulutOncekiRef = useRef(-1); // BULUT ALTINDAN GEÇİŞ: bir önceki iniş kulesi
  const vurSayRef = useRef(0);
  const [vurSay, setVurSay] = useState(0);
  // TAKILMA: şimşek depoda; çakınca dünya ağacı (bütün kuleler) yeniden çizilmez, yalnız DepoSimsek.
  const simsekDepo = useRef(depo<Simsek | null>(null)).current;
  const setSimsek = simsekDepo.set;
  const [yildirimSay, setYildirimSay] = useState(0);
  const yildirimSayRef = useRef(0);
  const dikenKalanRef = useRef(0);
  const bulutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sonFlasRef = useRef(0);
  const bulutBantRef = useRef(false);
  const bulutInisRef = useRef<(id: number) => void>(() => {});
  const hareketAzalt = useReducedMotion();
  useFrameCallback((f) => {
    "worklet";
    bulutSaat.value = f.timestamp;
  }, BULUT_ON);
  // Bitiş kartı çıkartması: koşuda yağmur kıyafeti (kasket + mont) giyildiyse aynı kıyafetli poz.
  const [goYagmur, setGoYagmur] = useState(false);
  // Hava satırı koşunun ilk inişinden sonra gelir (ilk anda yalnız "Basılı tut" ipucu).
  const havaBekliyorRef = useRef(false);
  const announceDayRef = useRef<() => void>(() => {});
  // Kurukafa tanıtımı: oyuncu başına bir kez (kalıcı).
  const kurukafaTanitRef = useRef(true);
  // OYNANIS-2026-11-26 ilk paket: hataya göre ipucu (ilk IPUCU_MAX oyun sonunda) + hızlı yeniden başlama.
  const [ipucu, setIpucu] = useState<string | null>(null);
  const ipucuSayRef = useRef(0);
  const goAtRef = useRef(0);
  const sonPatladiRef = useRef(false);
  // HAREKET PAKET A: koşu içi tepki sayaçları
  const kusursuzSeriRef = useRef(0);
  const tamSeriRef = useRef(0); // tam isabet ses merdiveni
  // TAM KIVAM İNİŞTE (editör puanlaması 2026-12-16, kullanıcı: "Evet, senin sıranla başla"): bonus parmak kalkınca
  // değil, o zıplama yeni kuleye inince verilir; düşülen zıplama puan/rekor kazandırmaz.
  const kivamRef = useRef(false);
  const tamIlkRef = useRef(false); // bu oyunda tam isabet yazısı bir kez gösterildi mi
  const ohbeSayRef = useRef(0);
  const rekorKutlandiRef = useRef(false);
  useEffect(() => { storage.getItem<number>(IPUCU_KEY, 0).then((n) => { ipucuSayRef.current = Number(n) || 0; }); }, []);
  useEffect(() => { storage.getItem<number>(KURUKAFA_TANIT_KEY, 0).then((n) => { kurukafaTanitRef.current = Number(n) > 0; }); }, []);
  // AMCANIN SESİ + LAKAP (2026-11-20)
  const runStatsRef = useRef(newRunStats());
  const [thought, setThought] = useState<{ k: number; text: string } | null>(null);
  const thoughtTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showThought = useCallback((text: string) => {
    setThought({ k: Date.now(), text });
    if (thoughtTimer.current) clearTimeout(thoughtTimer.current);
    thoughtTimer.current = setTimeout(() => setThought(null), 2400);
  }, []);
  const [speech, setSpeech] = useState<{ k: number; text: string; wx: number; wy: number } | null>(null);
  const speechTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showSpeech = useCallback((text: string, wx: number, wy: number) => {
    setSpeech({ k: Date.now(), text, wx, wy });
    if (speechTimer.current) clearTimeout(speechTimer.current);
    speechTimer.current = setTimeout(() => setSpeech(null), 2200);
  }, []);
  const catsRef = useRef<string[]>([]);
  const catWoken = useSharedValue(-1); // amcanın indiği kedili kule: turuncu kedi gerinir
  const neighborLook = useSharedValue(-1); // amcanın indiği cumbalı kule: teyze başını kaldırıp bakar
  // PEŞİMDEKİ KEDİ (gri kutu): kedinin beklediği kule, bir önceki kulesi (sıçrama yayı), sıçrama 0→1, pencere finali.
  const rehberId = useSharedValue(-1);
  const rehberEski = useSharedValue(-1);
  const rehberHop = useSharedValue(1);
  const rehberFinal = useSharedValue(0);
  const rehberBak = useSharedValue(0); // izlenmeyince kedi amcaya döner bakar
  const rehberNefes = useSharedValue(0);
  // TUTTUM!: kurtarış hakkı (1/0), uyku (1/0), kurtarış animasyonu 0→1 (1 = yok), uyanınca hakkı geri kazanma (borç).
  const kediHak = useSharedValue(1);
  const kediUyku = useSharedValue(0);
  const kediTut = useSharedValue(1);
  const kediBorcRef = useRef(false);
  const kediUykuSayRef = useRef(0);
  useEffect(() => {
    if (REHBER_ON) rehberNefes.value = withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.sin) }), -1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rehberAdimRef = useRef(0);
  const otoZiplaRef = useRef<() => void>(() => {});
  const rehberYerlesRef = useRef<() => void>(() => {});
  // KARGALAR: kaba saat (250 ms; her karede değil, 14 kule × 8 katman eşleyici her karede koşmasın),
  // kaçan kuleler ve son kaçışın ilerlemesi.
  const kTick = useSharedValue(0);
  const kGone = useSharedValue<number[]>([]); // havalanmış kule kargaları: id*4+slot
  const kAmcaX = useSharedValue(-1e9); // amcanın son indiği yer (kafa çevirme yönü)
  const kPool = useSharedValue<any[]>([]); // uçan / yeni yerine konmuş kargalar (dünya koordinatı)
  const kP0 = useSharedValue(1), kP1 = useSharedValue(1), kP2 = useSharedValue(1), kP3 = useSharedValue(1), kP4 = useSharedValue(1), kP5 = useSharedValue(1), kP6 = useSharedValue(1), kP7 = useSharedValue(1);
  const kPs = [kP0, kP1, kP2, kP3, kP4, kP5, kP6, kP7];
  const kRng = useRef(kargaRngYap(Date.now())); // karga çeşitliliği için ayrı üreteç
  const kSonGelen = useRef(0); // son yeni gelen karganın JS saati (KARGA-DONGU: en az 8 sn arayla)
  useEffect(() => {
    if (!KARGA_ON) return;
    const t0 = Date.now();
    const h = setInterval(() => { kTick.value = Date.now() - t0; }, 250);
    return () => clearInterval(h);
  }, []);
  // KARGALAR: amca landedId kulesine inince (ratio = kule içindeki yer) yakın kargalar havalanır.
  const kargaKacirRef = useRef<(landedId: number, ratio: number) => void>(() => {});
  kargaKacirRef.current = (landedId: number, ratio: number) => {
      // KARGALAR (2026-11-23 çeşitlilik, Claudex planı KARGA-VARYASYON): amca bir kuleye inince o kulenin ve iki
      // yanındaki kulelerin kargaları kişiliklerine göre tepki verir: çoğu hemen kalkar, bazıları önce bakıp geç kalkar,
      // cesurlar (komşu kuledeyse) kalmaz-kalkmaz. Uçuş süresi/yay/dalgalanma/hedef (ileri, geri, gider) her seferinde farklı;
      // arada ekran dışından yeni kargalar gelir. Rastgelelik yalnız kRng'den (oyunun paylaşılan akışına dokunmaz).
      const R = kRng.current;
      const now = Date.now(); // uçuş bitişleri JS saatinde tutulur (UI'deki animasyon değerini JS'ten okumaya güvenilmez)
      const list = platforms.value;
      const lpk = platformById(list, landedId);
      if (lpk) kAmcaX.value = lpk.x + ratio * lpk.width;
      const gone = kGone.value.slice();
      const pool: any[] = KARGA_POOL_IDX.map((i) => kPool.value[i] ?? { on: 0, id: -999 });
      const flights: any[] = [];
      for (let id = landedId - 1; id <= landedId + 1; id++) {
        const g = kargaGeom(list, id);
        if (!g) continue;
        for (let slot = 0; slot < 2; slot++) {
          const key = id * 4 + slot;
          if (gone.includes(key)) continue;
          const d = kargaYer(g, slot);
          if (!d) continue;
          const r = R();
          if (id !== landedId && r < 0.15) continue; // cesur: komşu kuleye inişte yerinde kalır
          flights.push({ x0: d.wx, y0: d.wy, seed: d.seed, slot: -1, late: r >= 0.15 && r < 0.4, key, kac: 0 });
        }
      }
      for (let i = 0; i < KARGA_HAVUZ; i++) {
        const e = pool[i];
        if (!e.on || e.id === -999 || now < (e.until ?? 0) || Math.abs(e.id - landedId) > 1) continue;
        const r = R();
        if (e.id !== landedId && r < 0.15) continue;
        flights.push({ x0: e.x1, y0: e.y1, seed: e.seed, slot: i, late: r >= 0.15 && r < 0.4, kac: e.kac ?? 1 });
      }
      // Yeni gelen: havuzda boş yer varsa ekran dışından bir karga.
      // KARGA-DONGU: %10 ve en az 8 sn arayla (aynı aralığa sürekli yeni karga konup kovalamaca döngüsü olmasın).
      if (lpk && now - kSonGelen.current >= 8000 && R() < 0.1 && pool.some((e) => !e.on)) {
        kSonGelen.current = now;
        flights.push({ arrive: 1, kac: 0, x0: kAmcaX.value + 900 + R() * 400, y0: lpk.topY - 700 - R() * 300, seed: R(), slot: -1, late: false });
      }
      // Dolu tünekler: havuzda konmuş/konmakta olanlar (yeniden uçacaklar hariç).
      const reflying = flights.filter((f) => f.slot >= 0).map((f) => f.slot);
      const occupied: number[][] = [];
      pool.forEach((e, i) => { if (e.on && e.id !== -999 && !reflying.includes(i)) occupied.push([e.x1, e.y1]); });
      const isFree = (x: number, y: number) => occupied.every((o) => Math.abs(o[0] - x) >= 12 || Math.abs(o[1] - y) >= 12);
      const tryTower = (id: number) => {
        const g = kargaGeom(list, id);
        if (!g) return null;
        for (let slot = 0; slot < 2; slot++) { // hedef kulenin yerinde duran kendi kargaları
          const d0 = kargaYer(g, slot);
          if (d0 && !gone.includes(id * 4 + slot)) occupied.push([d0.wx, d0.wy]);
        }
        for (let salt = 1; salt <= 8; salt++) {
          const d = kargaYer(g, -salt);
          if (d && isFree(d.wx, d.wy)) return d;
        }
        return null;
      };
      const pickRange = (lo: number, hi: number) => {
        const ids = list.map((q: any) => q.id).filter((id: number) => id - landedId >= lo && id - landedId <= hi);
        for (let k = ids.length - 1; k > 0; k--) { const m = Math.floor(R() * (k + 1)); const t = ids[k]; ids[k] = ids[m]; ids[m] = t; }
        for (const id of ids) { const d = tryTower(id); if (d) return { d, T: id }; }
        return null;
      };
      const starts: { s: number; delay: number; dur: number; ease: number }[] = [];
      flights.forEach((f) => {
        // Slot: önce boş, sonra işi bitmiş (gitmiş) ya da en geride konmuş olan; UÇMAKTA olan slot asla kullanılmaz.
        // Slot yoksa karga yerinde kalır (kule kargası kGone'a eklenmez → kaybolmaz).
        let s = f.slot;
        if (s < 0) {
          const freeOf = (i: number) => !starts.some((q) => q.s === i) && !reflying.includes(i);
          s = pool.findIndex((e, i) => !e.on && freeOf(i));
          if (s < 0) s = pool.findIndex((e, i) => e.on && e.id === -999 && now >= (e.until ?? 0) && freeOf(i));
          if (s < 0) {
            let best = -1;
            for (let i = 0; i < KARGA_HAVUZ; i++) if (freeOf(i) && pool[i].on && now >= (pool[i].until ?? 0) && (best < 0 || pool[i].id < pool[best].id)) best = i;
            s = best;
          }
        }
        if (s < 0) return;
        // Hedef (KARGA-DONGU): türü kargaHedefTuru(kac) seçer — ilk kaçış çoğunlukla ileri, yeniden kaçan karga
        // gider / geri / uzak ileri (amca hemen yetişip yine kaçırmasın). Seçilen aralıkta yer yoksa sırayla öbür
        // aralıklar denenir; "gider"e yalnız seçimle ya da listede hiç boş tünek kalmadıysa düşülür.
        let pick: any = null;
        let leave = false;
        if (f.arrive) pick = pickRange(3, 6) ?? pickRange(2, 8);
        else {
          const tur = kargaHedefTuru(f.kac ?? 0, R());
          if (tur === "ileri") pick = pickRange(2, 5) ?? pickRange(6, 9) ?? pickRange(-4, -2) ?? pickRange(-7, -5);
          else if (tur === "uzak") pick = pickRange(6, 9) ?? pickRange(-4, -2) ?? pickRange(-7, -5) ?? pickRange(2, 5);
          else if (tur === "geri") pick = pickRange(-4, -2) ?? pickRange(-7, -5) ?? pickRange(6, 9) ?? pickRange(2, 5);
          else leave = true;
        }
        if (f.arrive && !pick) return;
        let dest: any, T: number;
        if (pick && !leave) { dest = pick.d; T = pick.T; occupied.push([dest.wx, dest.wy]); }
        else { dest = { wx: f.x0 + (R() < 0.5 ? -1 : 1) * (1200 + R() * 400), wy: f.y0 - 900 - R() * 300, seed: f.seed }; T = -999; } // gider
        if (f.key !== undefined) gone.push(f.key);
        const dur = 1100 + R() * 900;
        pool[s] = { on: 1, id: T, x0: f.x0, y0: f.y0, x1: dest.wx, y1: dest.wy, seed: dest.seed ?? f.seed,
          arc: 0.6 + R() * 1.8, wob: R() * 0.25, wobN: 1 + Math.floor(R() * 2), dur, wait: f.late ? 1 : 0, kac: f.arrive ? 0 : (f.kac ?? 0) + 1 };
        const delay = f.late ? 300 + R() * 500 : R() * 200;
        pool[s].until = now + delay + dur + 50; // bu ana kadar slot "uçuşta" sayılır, yeniden kullanılmaz
        starts.push({ s, delay, dur, ease: R() < 0.5 ? 0 : 1 });
      });
      kGone.value = gone.slice(-60);
      kPool.value = pool;
      if (SFX_ON && starts.length > 0) mahalleSes({ tur: "karga", gecikmeMs: Math.min(...starts.map((q) => q.delay)) });
      starts.forEach(({ s, delay, dur, ease }) => {
        kPs[s].value = 0;
        kPs[s].value = withDelay(delay, withTiming(1, { duration: dur, easing: ease ? Easing.out(Easing.cubic) : Easing.inOut(Easing.quad) }));
      });
  };
  useEffect(() => {
    if (!KARGA_ON || !KARGA_TEST) return;
    // GEÇİCİ simülatör denemesi: 12 sn sonra her 3 sn sırayla ilerleyen kuleye inilmiş gibi kargaları kaçırır.
    let n = 1;
    let h: any = null;
    const t = setTimeout(() => { h = setInterval(() => { kargaKacirRef.current(n, 0.5); n++; }, 3000); }, 12000);
    return () => { clearTimeout(t); if (h) clearInterval(h); };
  }, []);
  // Uçan / yeni yerine konmuş kargalar: poz 0 tünemiş, 1 bakış, 2 uçuş, 3 yem. Dünya koordinatında (kule kırpması yok).
  const kargaPoolStyle = (i: number, pose: number) => {
    const P = kPs[i];
    return useAnimatedStyle(() => {
      const pool = kPool.value;
      const p = P.value;
      const tick = kTick.value;
      const ax = kAmcaX.value;
      const e = pool[i];
      const KOFF = { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] };
      if (!KARGA_ON || !e || !e.on || (e.id === -999 && p >= 1)) return KOFF;
      const B = FART_CHAR_H * KARGA_BOX_K;
      let x = e.x1, y = e.y1, face = 1, want = 2, sy = 1;
      if (p <= 0) {
        // Kalkış beklerken tünekte: geç kaçan bakış pozunda, gövde amcaya dönük (aynalanmaz).
        x = e.x0; y = e.y0;
        want = e.wait ? 1 : 0;
        face = ax < -1e8 ? 1 : ax < x ? -1 : 1;
      } else if (p < 1) {
        const u = kargaUcus(e, p, B);
        x = u.x; y = u.y; sy = u.sy;
        face = e.x1 >= e.x0 ? 1 : -1;
      } else {
        const b = kargaBekle(tick, e.seed);
        want = b === 2 ? 3 : b;
        face = ax < -1e8 ? 1 : ax < x ? -1 : 1; // bakışta da gövde aynı yönde (yalnız baş döner)
      }
      if (want !== pose) return KOFF;
      return { opacity: 1, transform: [{ translateX: x - MAHALLE_BOX / 2 }, { translateY: y - B * KARGA_FOOT_Y + B / 2 - MAHALLE_BOX / 2 }, { scaleX: (face * B) / MAHALLE_BOX }, { scaleY: (sy * B) / MAHALLE_BOX }] };
    });
  };
  const kargaPoolStyles = KARGA_POOL_IDX.flatMap((i) => [0, 1, 2, 3].map((pose) => kargaPoolStyle(i, pose)));
  const [cats, setCats] = useState<string[]>([]);
  const [catBook, setCatBook] = useState(false);
  useEffect(() => {
    if (!MAHALLE_ON) return;
    storage.getItem<string>(KEDI_DEFTER_KEY, "").then((raw) => {
      catsRef.current = raw ? raw.split(",").filter(Boolean) : []; setCats(catsRef.current);
      ILK_KEDI.value = catsRef.current.length === 0 && !raceRef.current ? 1 : 0; // 5. kulede ilk kedi
    });
  }, []);
  // GÜNLÜK DURAK HEDEFİ (2026-12-03): tarih başına bir hedef durak; ilk varışta kutlama, menüde "tamam".
  const [gununHedefi, setGununHedefi] = useState<GununHedefi | null>(null);
  const gununHedefiRef = useRef<GununHedefi | null>(null);
  const ara5Ref = useRef(false); // bu koşuda 5. kule ara durak bandı gösterildi mi
  useEffect(() => {
    if (!DURAK_SEFER || !menuOpen) return;
    const key = todayKey();
    if (gununHedefiRef.current?.date === key) return;
    let alive = true;
    (async () => {
      const raw = await storage.getItem<string>(GUNUN_HEDEFI_KEY, "");
      let g: GununHedefi | null = null;
      try { const d = raw ? (JSON.parse(raw) as GununHedefi) : null; if (d && d.date === key && d.stop > 0) g = d; } catch {}
      if (!g) {
        const far = await storage.getItem<number>(FARTHEST_TOWER_KEY, 0);
        const bst = await storage.getItem<number>(BEST_SCORE_KEY, 0);
        const rekor = Math.max(Number(far) || 0, Number(bst) || 0);
        g = { date: key, stop: gununHedefDuragi(rekor, key), done: false };
        storage.setItem(GUNUN_HEDEFI_KEY, JSON.stringify(g));
      }
      if (!alive) return;
      gununHedefiRef.current = g;
      setGununHedefi(g);
    })();
    return () => { alive = false; };
  }, [menuOpen]);
  // SATILIK KARAKTER (2026-12-11): seçili karakter + sahip olunan karakter ürünleri (önce yerel önbellek, sonra Apple kayıtları).
  const [karakter, setKarakterState] = useState<Karakter>("amca");
  const [karakterSahip, setKarakterSahipState] = useState<string[]>([]);
  const [karakterOpen, setKarakterOpen] = useState(false);
  // SATIS-ANI (2026-12-22): oturumdaki 3. düşüşten sonra, oturumda bir kez, alınmamış bir karakterin önizlemesi (isteğe bağlı).
  const [satisAni, setSatisAni] = useState<Exclude<Karakter, "amca"> | null>(null);
  const dususSayRef = useRef(0);
  // GÖLGE İŞİ BIRAKTI: sahne konumları (ekran noktası) ve bu koşuda oynadı mı (kart satırı için).
  const [golge, setGolge] = useState<{ fx: number; fy: number; tx: number; ty: number; k: number } | null>(null);
  const [golgeAcik, setGolgeAcikState] = useState(true);
  const golgeAcikRef = useRef(true);
  const setGolgeAcik = useCallback((a: boolean) => { golgeAcikRef.current = a; setGolgeAcikState(a); storage.setItem(GOLGE_ACIK_KEY, a ? "1" : "0"); }, []);
  useEffect(() => { storage.getItem<string>(GOLGE_ACIK_KEY, "1").then((v) => { golgeAcikRef.current = v !== "0"; setGolgeAcikState(v !== "0"); }); }, []);
  const satisGosterildiRef = useRef(false);
  const setKarakter = useCallback((k: Karakter) => { setKarakterState(k); storage.setItem(KARAKTER_KEY, k); }, []);
  const karakterSahipRef = useRef<string[]>([]);
  const setKarakterSahip = useCallback((ids: string[]) => {
    const benim = ids.filter((i) => KARAKTER_URUNLER.includes(i));
    karakterSahipRef.current = benim;
    setKarakterSahipState(benim);
    storage.setItem(KARAKTER_SAHIP_KEY, benim.join(","));
    // İade/geri alma: sahip olunmayan karakter seçili kalmaz.
    if (!MAFYA_TEST_ACIK) setKarakterState((k) => { const u = KARAKTERLER.find((x) => x.id === k)?.urun; return u && !benim.includes(u) ? "amca" : k; });
  }, []);
  useEffect(() => {
    if (!KARAKTER_ON) return;
    // Apple listesi yerel kaydı yalnız büyütür; boş/eksik gelen liste satın alınan karakteri kilitlemesin
    // (editör puanlaması 2026-12-16). İade yalnız revoked olayıyla düşer.
    const ekle = (ids: string[]) => setKarakterSahip(Array.from(new Set([...karakterSahipRef.current, ...ids])));
    Promise.all([storage.getItem<string>(KARAKTER_KEY, "amca"), storage.getItem<string>(KARAKTER_SAHIP_KEY, "")]).then(([k, raw]) => {
      const sahip = raw ? raw.split(",").filter(Boolean) : [];
      karakterSahipRef.current = sahip;
      setKarakterSahipState(sahip);
      const u = KARAKTERLER.find((x) => x.id === k)?.urun;
      if (u && (MAFYA_TEST_ACIK || sahip.includes(u))) setKarakterState(k as Karakter);
    }).then(() => GameCenter.storeOwned()).then((ids) => { if (GameCenter.gameCenterAvailable) ekle(ids); });
    const sub = GameCenter.onStoreUpdate((e) => {
      if (e.revoked) setKarakterSahip(karakterSahipRef.current.filter((i) => i !== e.id));
      else GameCenter.storeOwned().then(ekle);
    });
    return () => sub?.remove();
  }, [setKarakterSahip]);
  const mafya = KARAKTER_ON && karakter === "mafya";
  const cadi = KARAKTER_ON && karakter === "cadi";
  const korsan = KARAKTER_ON && karakter === "korsan";
  const disko = KARAKTER_ON && karakter === "disko";
  /** Amca dışı karakter: Amca'ya özgü kıyafet/kömür/çamur katmanları çizilmez. */
  const ozel = KARAKTER_ON && karakter !== "amca";
  const [hanim, setHanim] = useState<string | null>(null);
  const hanimTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [lakapText, setLakapText] = useState<string | null>(null);
  const [runsDone, setRunsDone] = useState(0); // öğretici yazı ilk 3 koşudan sonra gizlenir (editörler, video 2026-11-20)
  // ÖZEL GÜN (2026-11-20): gerçek tarih ya da (test) menü başlığına dokunarak önizleme
  const [eventTest, setEventTest] = useState(-1);
  const [eventDay, setEventDay] = useState(() => todaysEvent());
  const curEvent = !OZEL_GUN_ON ? null : eventTest >= 0 ? OZEL_GUNLER[OZEL_GUN_TEST_ORDER[eventTest]] : eventDay;
  useEffect(() => { if (menuOpen) setEventDay(todaysEvent()); }, [menuOpen]);
  const eventRef = useRef(curEvent);
  eventRef.current = curEvent;
  const [shareOpen, setShareOpen] = useState(false); // PAYLAŞIM KARTPOSTALI (2026-11-18)
  const [debug, setDebug] = useState({
    charge: 0, vx: 0, vy: 0, dist: 0, width: 0, offset: 0, fps: 0, p50: 0, p95: 0, dropped: 0,
  });
  const scoreRef = useRef(0);
  // DURAK SEFERİ state
  const lastTowerRef = useRef(TEST_START_TOWER);
  const [dukkanSoz, setDukkanSoz] = useState<{ id: number; tur: number } | null>(null);
  const dukkanTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const farthestRef = useRef(0);
  // TAKILMA: durak, kural ve köprü bantları depoda; inişte açılıp kapanınca Game yeniden çizilmez.
  const stopDepo = useRef(depo<{ key: number; title: string; sub: string; pier?: boolean } | null>(null)).current;
  const setStopBanner = stopDepo.set;
  const [pierFx, setPierFx] = useState(0); // final kutlaması anahtarı (0 = yok)
  const [bigCard, setBigCard] = useState<number | null>(null); // albümde büyütülen kart
  // MEYDAN OKUMA
  const seedRef = useRef(0); // bu koşunun harita tohumu
  const challengeRef = useRef<Challenge | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeText, setCodeText] = useState("");
  const [codeError, setCodeError] = useState("");
  const [copied, setCopied] = useState(false);
  // MEYDAN OKUMA · ARKADAŞ (Game Center sıra tabanlı maç)
  const [incoming, setIncoming] = useState<GameCenter.FriendChallenge[]>([]);
  const [friendResults, setFriendResults] = useState<GameCenter.FriendChallenge[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [tekirKart, setTekirKart] = useState(false); // PEŞİMDEKİ KEDİ finali: "Tekir'in penceresi" kartpostalı
  // OYUN SONU (2026-11-23, Claudex planı): toast konumu için ölçülen HUD ve oyun sonu kartı alt kenarları.
  const [hudBottom, setHudBottom] = useState<number | null>(null);
  const [goCardBottom, setGoCardBottom] = useState<number | null>(null);
  const [friendSheet, setFriendSheet] = useState(false);
  const [friends, setFriends] = useState<GameCenter.GameCenterFriend[]>([]);
  const [friendsMsg, setFriendsMsg] = useState<string | null>(null);
  // ARKADAŞ BAYRAKLARI
  const rakiplerRef = useRef<Rakip[]>([]);
  const [rakipEtiket, setRakipEtiket] = useState<{ label: string; lift: number }[]>([]);
  const [rakipSonuc, setRakipSonuc] = useState<string | null>(null);
  const [sendingTo, setSendingTo] = useState<string | null>(null);
  // HAYALET YARIŞ
  const raceRef = useRef<RaceState | null>(null);
  const ghostRef = useRef({ idx: 0, tower: 0, far: 0, falling: false });
  const [raceOn, setRaceOn] = useState(false);
  // ARKADAŞ SKOR TABLOSU: canlı yarış galibiyetleri rakip başına (telefonda).
  const [skorTablo, setSkorTablo] = useState<SkorTablo>({});
  const skorRef = useRef<SkorTablo>({});
  useEffect(() => { if (SKOR_ON) storage.getItem<string>(SKOR_KEY, "").then((raw) => { skorRef.current = skorOku(raw); setSkorTablo(skorRef.current); }); }, []);
  const [raceResult, setRaceResult] = useState<null | { me: RaceSummary; opp: RaceSummary | null; oppName: string; seed: number; race: string; canli?: { kazanan: Sahip; ben: number; rakip: number; kedi: Sahip; test: boolean; ayrildi: boolean; skorId?: string } }>(null);
  // CANLI YARIŞ 2. aşama: lobi (seçim / rastgele arama 30 sn / bağlanıyor / 3-2-1) ve Game Center maç oturumu.
  const [canliLobi, setCanliLobi] = useState<null | { asama: "secim" | "araniyor" | "baglaniyor" | "geri"; kalan: number; not?: string; rakip?: string }>(null);
  const agRef = useRef<CanliAgOturum | null>(null);
  const geriSayimRef = useRef(false); // geri sayımda dokunuş yok sayılır
  const aramaNoRef = useRef(0);
  const aramaTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const agOnBellek = useRef<{ t: number; e: GameCenter.MatchDataEvent }[]>([]); // oturum kurulmadan gelen mesajlar
  const agGonderRef = useRef<(m: Mesaj) => void>(() => {});
  const agKapatRef = useRef<() => void>(() => {});
  // Kendi olayımızı (log'un son 4 sayısı) online rakibe gönderir; online değilse hiçbir şey yapmaz.
  const agEvRef = useRef((rc: RaceState) => {
    if (!rc.canli?.ag || rc.log.length < 4) return;
    const n = rc.log.length;
    agGonderRef.current({ k: "E", e: [rc.log[n - 4], rc.log[n - 3], rc.log[n - 2], rc.log[n - 1]] });
  });
  const [sheetMode, setSheetMode] = useState<"score" | "race">("score");
  const respawnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const restartRef = useRef<() => void>(() => {});
  // CANLI YARIŞ: kural olaylarını tek yerden işler (onLanding/onGameOver/advanceGhost'tan; tanımı aşağıda).
  const canliOtoRef = useRef<() => void>(() => {});
  const canliOlayRef = useRef<(kim: 0 | 1, tur: "inis" | "dusus" | "dogus", kule: number, oran: number) => number>(() => 0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showToast = useCallback((t: string) => {
    setToast(t);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  // App Store (IAP iade kuralı): iade edilen ürün sessizce kaybolmasın, nedeni söylensin.
  useEffect(() => {
    const sub = GameCenter.onStoreUpdate((e) => {
      if (!e.revoked) return;
      const k = KARAKTERLER.find((x) => x.urun === e.id);
      if (k) showToast(`${k.ad} iade edildi, Amca'ya dönüldü.`);
    });
    return () => sub?.remove();
  }, [showToast]);
  // EDITOR-DUZELTME-2: kural bildirimleri (sis, kurukafa, dar/geniş kuleler) üst-ortada büyük başlık bandı, ~2 sn.
  // Yalnız görünüş; oyun durmaz, dokunuşları almaz.
  const kuralDepo = useRef(depo<{ baslik: string; alt: string; k: number } | null>(null)).current;
  const setKuralBant = kuralDepo.set;
  const kuralTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showKural = useCallback((baslik: string, alt: string) => {
    // Durak levhası ekrandaysa üst üste binmesin: levha kalkınca göster ("Mahalle girişi" + "Bulutlu çatı!").
    if (stopDepo.get()) {
      const birak = stopDepo.sub(() => { if (!stopDepo.get()) { birak(); setTimeout(() => showKural(baslik, alt), 300); } });
      return;
    }
    setKuralBant({ baslik, alt, k: Date.now() });
    if (kuralTimer.current) clearTimeout(kuralTimer.current);
    kuralTimer.current = setTimeout(() => setKuralBant(null), 2100);
  }, []);
  // TUTTUM!: kedi amcayı tuttu (UI iş parçacığından çağrılır).
  const kediKurtardi = useCallback(() => {
    kediUykuSayRef.current = 0;
    showToast("🐈 Tuttum! Tekir seni yakandan yakaladı.");
    setTimeout(() => showThought("Sen dinlen, ben dikkatli olurum."), 1700);
    if (REHBER_OTO) setTimeout(() => otoZiplaRef.current(), 3200);
  }, [showToast, showThought]);
  useEffect(() => {
    if (!OYUN_SONU_TEST) return;
    if (gameOver) { const t = setTimeout(() => showToast("Uzun deneme bildirimi: Arkadaşın Mehmet Ali Kadıköylüoğlu senin 48 puanını oynadı ve 52 yaptı, seni geçti! Bu metin bilerek çok uzun yazıldı; iki satırdan sonrası üç nokta ile kısalmalı ve kart ile çakışmamalı."), 900); return () => clearTimeout(t); }
    if (!menuOpen) { const t = setTimeout(() => showToast("🐈 Tekir ile tanıştın! Kedi defteri: 3"), 700); return () => clearTimeout(t); }
  }, [gameOver, menuOpen, showToast]);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [arrivalCard, setArrivalCard] = useState<number | null>(null); // varışta kayan küçük kart
  const arrivalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bridgeDepo = useRef(depo<{ name: string; from: string; to: string; progress: number } | null>(null)).current;
  const setBridgeStrip = bridgeDepo.set;
  // KARTPOSTAL ALBÜMÜ
  const unlockedRef = useRef<number[]>([]);
  const [unlocked, setUnlocked] = useState<number[]>([]);
  const runNewCardsRef = useRef<number[]>([]);
  const [runNewCards, setRunNewCards] = useState<number[]>([]);
  const [albumOpen, setAlbumOpen] = useState(false);
  useEffect(() => {
    if (!POSTCARDS_ON) return;
    storage.getItem<string>(POSTCARDS_KEY, "").then((raw) => {
      const u = parseUnlocked(raw);
      unlockedRef.current = u;
      setUnlocked(u);
    });
  }, []);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [runEnd, setRunEnd] = useState<{ lastTower: number; stops: number }>({ lastTower: 0, stops: 0 });
  const bestRef = useRef(0);
  // GÜNÜN HARİTASI: oyun modu. bestRef/best ve farthestRef/recordFlagId her
  // zaman AKTİF modun değerini tutar; serbest mod değerleri ayrıca saklanır.
  const [mode, setMode] = useState<"free" | "daily">("free");
  const modeRef = useRef<"free" | "daily">("free");
  const freeBestRef = useRef(0);
  const freeFarthestRef = useRef(0);
  const dailyRef = useRef<DailyRecord>({ date: "", best: 0, farthest: 0 });
  const perfectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- Shared (UI-thread) game state ---------------------------------------
  const px = useSharedValue(0);
  const py = useSharedValue(0);
  const vx = useSharedValue(0);
  const vy = useSharedValue(0);
  const phase = useSharedValue<number>(PHASE.IDLE);
  const tepki = useSharedValue(0); // BEDEN DİLİ: 0 yok, 1 silkele, 2 denge, 3 oh be
  const dusus = useSharedValue(0); // DÜŞÜŞ: 0 yok, 1/2 çırpınma karesi
  const dususAt = useSharedValue(0);
  const tepkiP = useSharedValue(1); // tepki pozunun yerleşme ilerlemesi (0→1, 180 ms)
  const bedenTest = useRef(0);
  const charge = useSharedValue(0);
  // __DEV__-only visual pose freeze (0/25/50/75/100 % screenshot QA), never
  // touches `charge` itself. Declared here (not next to poseCharge below)
  // so onPressIn/cancelCharge can force it back to "off" (-1) at the start
  // of every real charge -- see the 2026-09-22 device-rejection fix note at
  // those call sites: the on-screen dev buttons sit inside the tappable
  // play area and have no visual "armed" indicator, so an accidental tap
  // during normal play could freeze the pose on a crouch frame indefinitely
  // with no way for a player to know why. This guarantees any such freeze
  // cannot survive past the very next legitimate press.
  const poseOverride = useSharedValue(-1);
  const touchStartedAt = useSharedValue(0);
  // TEST BOTU (yalnız EXPO_PUBLIC_TEST_BOT=1): 0 bekliyor, 1 plan hazır (şarja başlayacak), 2 şarjda; botHold basma süresi (ms).
  const botDurum = useSharedValue(0);
  const botHold = useSharedValue(0);
  const botBosta = useSharedValue(0);
  // Diagnostic only (not read by the charge formula below): records the
  // display-link timestamp of the first frame tick seen while CHARGING, so
  // onPressOut can report how long press-processing took to reach the frame
  // loop. See CLAUDE_CHARGE_TIMING_RESULT.md.
  const firstChargeFrameSeen = useSharedValue(0);
  const firstChargeFrameTs = useSharedValue(0);
  const releasedCharge = useSharedValue(0); // visual compression held during flight
  const visualCharge = useSharedValue(0);
  const jacketOpen = useSharedValue(0);
  const jacketPopped = useSharedValue(0);
  const puffAge = useSharedValue(1);
  const headTilt = useSharedValue(0);
  const headVelocity = useSharedValue(0);
  // HAREKET PAKET A: yalnız çizim (fizik okumaz). Açı derece; esne/kabar 0..1.
  const ucusAci = useSharedValue(0);
  const ucusV0 = useSharedValue(1);
  const ucusEsne = useSharedValue(0);
  const sallan = useSharedValue(0);
  const kabar = useSharedValue(0);
  // KIZARAN YÜZ FENER: sis görünürlüğü (0..1) ve ışık ölçeği. Yalnız çizim.
  const fenerOp = useSharedValue(0);
  const perfOlay = usePerfKayit({ phase, fenerOp, kule: () => lastTowerRef.current }); // PERF-KAYIT: yalnız EXPO_PUBLIC_PERF=1
  useLayoutEffect(() => { if (PERF_KAYIT_ON) { const ms = performance.now() - perfRenderT0; perfIz("game", ms); if (ms > 8) perfOlay("render", ms, perfIzler() || undefined); } });
  // KENAR DURUŞU (15:16 videosu: "kolonun çok kenarına inmeme rağmen duruşu aynı kaldı"): kenarda durdukça
  // kollar açık denge pozu + sürekli hafif sallanma. -1 arka kenar, +1 ön kenar, 0 yok. Yalnız çizim.
  const kenar = useSharedValue(0);
  const kenarSal = useSharedValue(0);
  const sendeleSV = useSharedValue(0); // 1 = bu inişte Amca sendeleme kareleri oynuyor (döndürme yok)
  // AKICILIK (17:01 videosu: "tek kare olarak düşünmeyelim, akıcı olsun"): poz değişiminde kısa darbe + süzülürken canlılık.
  const kolOnceki = useSharedValue(0);
  const kolGecis = useSharedValue(0); // 1 → 0 sönen darbe
  const kolYon = useSharedValue(1);
  const suzulFaz = useSharedValue(0); // süzülme pozunda geçen süre (sn)
  // GECIS (19:57 videosu, Paket 1): iniş çömelmesi, açı telafisi, yumuşak eğim çarpanı, süzülme zarfı, poz tutma süresi.
  const inisCok = useSharedValue(0);
  // UCUS-SAYFA: inişte releasedCharge sıfırlandığı için son atışın gücü burada tutulur (çömelme karesi için).
  const sonAtis = useSharedValue(0);
  const telafi = useSharedValue(0);
  const araKareSV = useSharedValue(1);
  const suzZarf = useSharedValue(0);
  const kolSure = useSharedValue(1);
  // RIG: parçalı amca görünür mü (0/1) ve özel gün şapkası var mı (kıyafet sayılır → eski pozlar).
  const rigGor = useSharedValue(0);
  const sapkaSV = useSharedValue(0);
  useEffect(() => { sapkaSV.value = curEvent?.hat ? 1 : 0; }, [curEvent?.hat]);
  const fenerS = useSharedValue(FENER_MIN);
  const camX = useSharedValue(0);
  // Render Y is fixed at the spawn composition for the entire life.
  const camYR = useSharedValue(0);
  // Spring Ninja's measured horizontal player anchor stays at 422/1320 px
  // through ordinary and long flights. X follows the player's world position.
  const camXR = useSharedValue(0);
  const baseY = useSharedValue(0);
  const landPulse = useSharedValue(0);
  const platforms = useSharedValue<any[]>([]);
  const housePlatformsFrozen = useSharedValue<any[]>([]);
  // REVIZYON-064 PERF_PROBE counters (UI thread writes, JS reads twice a second).
  const pFrames = useSharedValue(0);
  const pHitch = useSharedValue(0); // > 25 ms
  const pHitchBig = useSharedValue(0); // > 40 ms
  const pAirFrames = useSharedValue(0);
  const pAirHitch = useSharedValue(0);
  const pListAir = useSharedValue(0); // platform-list changes while airborne
  const pHitchNearList = useSharedValue(0); // hitch on the frame of / after a list change
  const pMaxMs = useSharedValue(0);
  const pListFrame = useSharedValue(-10);
  // REVIZYON-065 attribution (PERF_PROBE only): hitches by phase, and each
  // in-flight hitch tied to what happened on the frame before it -- a house
  // appearing (slot null -> geometry), disappearing, or moving/resizing; a
  // list change that wrote no house; or nothing. Event counts give the rate.
  const pHitchIdle = useSharedValue(0);
  const pHitchCharge = useSharedValue(0);
  const pHitchDead = useSharedValue(0);
  const pHouseFrame = useSharedValue(-10); // last frame a house wrote houseGeom
  const pHouseKind = useSharedValue(0); // bitmask of that frame: 1 appear, 2 gone, 4 move
  const pEvAppear = useSharedValue(0); // in-flight house writes by kind
  const pEvGone = useSharedValue(0);
  const pEvMove = useSharedValue(0);
  const pListNoHouse = useSharedValue(0); // in-flight list changes with no house write
  const pHitchAppear = useSharedValue(0);
  const pHitchGone = useSharedValue(0);
  const pHitchMove = useSharedValue(0);
  const pHitchListOnly = useSharedValue(0);
  const pHitchNoEvent = useSharedValue(0);
  const pListPending = useSharedValue(0); // 1 = previous frame changed the list while airborne
  const houseProbe = useMemo(
    () => (PERF_PROBE ? { pFrames, phase, pHouseFrame, pHouseKind, pEvAppear, pEvGone, pEvMove } : null),
    // SharedValues are stable for the screen's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  // R068 FRAME_DIAG (cumulative since the app opened; Play Again does not reset).
  const dB12 = useSharedValue(0);
  const dB20 = useSharedValue(0);
  const dB25 = useSharedValue(0);
  const dBOver = useSharedValue(0);
  const dHold = useSharedValue(0); // frames: tiny step after a normal one, then a big step
  const dShortLong = useSharedValue(0); // airborne interval pairs: <=12 ms followed by >=20 ms
  const dPrevCam = useSharedValue(0);
  const dPrevPy = useSharedValue(0);
  const dPrevChX = useSharedValue(0);
  const dPrevStep = useSharedValue(-1); // previous airborne |camera screen step| px, -1 = none
  const dPrevRaw = useSharedValue(0);
  const dEma = useSharedValue(0); // airborne mean |camera screen step| px per frame
  const dExamples = useSharedValue<any[]>([]);
  const [diagText, setDiagText] = useState("");
  const idCounter = useSharedValue(1);
  const lastLandedId = useSharedValue(0);
  // Visual-only, unrelated to score: which platform the character is
  // currently standing on, and the world-space point the column-smoke
  // effect anchors to. Distinct from lastLandedId, which only advances on a
  // NEW high-score platform and must not be repurposed for this (see
  // GORSEL-004 task notes).
  const standingPlatformId = useSharedValue(0);
  // GORSEL-004A: whether the platform above is a "chimney" (visualType),
  // read directly from platform data at landing time -- this, not a bare id
  // hash, is what ColumnSmoke now gates on. standingPlatformId above is kept
  // only for the TEMP DEBUG panel display.
  const standingPlatformIsChimney = useSharedValue(false);
  const lastOffset = useSharedValue(0);
  const fps = useSharedValue(60);
  const dbgAcc = useSharedValue(0);
  // OYUN_AKISI-002 (2026-09-22, item C): real device-friendly frame-time
  // p50/p95 + a dropped-frame counter, __DEV__/DEBUG_MODE-only, default
  // OFF (DEBUG_MODE is false in production, see config.ts). A small fixed
  // ring buffer of the RAW (unclamped) per-frame duration -- the `dt` used
  // for physics below is clamped for stability, this is the true value, so
  // a real hitch still shows up here even though it never destabilises
  // gameplay. "Dropped" = a frame that took >25ms (>1.5x a 60Hz budget).
  const FRAME_HISTORY_LEN = 120;
  const frameTimes = useSharedValue<number[]>(new Array(120).fill(16.7));
  const frameTimeIdx = useSharedValue(0);
  const droppedFrames = useSharedValue(0);
  const running = useSharedValue(0); // 1 while a round is active

  // Seeded procedural generation. A fresh random seed is drawn each run so
  // every restart produces a different map; supplying a fixed seed reproduces
  // the exact same tower sequence (foundation for future shared-seed modes).
  const rngState = useSharedValue(1);
  const runSeed = useSharedValue(1);
  const dukkanRun = useSharedValue(0); // DÜKKÂN: yalnız tek kişilik koşuda 1
  const dukkanAnim = useSharedValue(0); // DÜKKÂN canlandırması 0..1 (yalnız çizim)
  const dukkanAnimId = useSharedValue(-1);

  // Perfect-landing particle burst
  const burst = useSharedValue(0);
  const skyStep = useSharedValue(START_SKY);
  const nightAmt = useDerivedValue(() => Math.max(0, Math.min(1, skyStep.value - 3)));

  // GERÇEK İSTANBUL: saat (dakikada bir), hava (önbellek + 30 dk'da bir), pil (dakikada bir).
  useEffect(() => {
    if (!ISTANBUL_ON) return;
    const tick = () => {
      const real = HAVA_GALERI ? 1 : sceneTest === 1 ? 4 : realSkyStep();
      realSkyRef.current = real;
      // Koşu sırasında yalnız kararabilir; menüde/başta doğrudan gerçek saate.
      if (real > skyStep.value) skyStep.value = withTiming(real, { duration: 1200 });
      else if (scoreRef.current === 0 && !raceRef.current) skyStep.value = withTiming(Math.max(START_SKY, real), { duration: 1200 });
      setClockTick((n) => n + 1);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneTest]);
  useEffect(() => {
    if (!ISTANBUL_ON) return;
    let alive = true;
    const refresh = async () => {
      const cached = parseWeather(await storage.getItem<string>(WEATHER_CACHE_KEY, ""));
      if (alive && cached && Date.now() - cached.at < WEATHER_STALE_MS) setIstWeather((w) => w ?? cached);
      if (cached && Date.now() - cached.at < WEATHER_REFRESH_MS) return;
      // Önce Apple WeatherKit; yanıt yoksa (yetki/ağ) deneme süresince Open-Meteo yedeği.
      const fresh = fromApple(await GameCenter.istanbulWeather()) ?? (OPEN_METEO_FALLBACK && GameCenter.denemeKurulumu ? await fetchWeather() : null);
      if (!alive) return;
      if (fresh) {
        setIstWeather(fresh);
        storage.setItem(WEATHER_CACHE_KEY, JSON.stringify(fresh));
      } else if (!cached || Date.now() - cached.at >= WEATHER_STALE_MS) {
        setIstWeather(null); // çevrimdışı ve bilgi eski: açık hava + gerçek saat
      }
    };
    const pollBattery = async () => { const b = await GameCenter.battery(); if (alive) setBattery((o) => (o && b && o.charging === b.charging && Math.round(o.level * 100) === Math.round(b.level * 100) ? o : b)); };
    refresh();
    pollBattery();
    const id = setInterval(() => { refresh(); pollBattery(); }, 60_000);
    const sub = AppState.addEventListener("change", (st) => { if (st === "active") { refresh(); pollBattery(); } });
    return () => { alive = false; clearInterval(id); sub.remove(); };
  }, []);
  // GEÇİCİ (HAVA_GALERI): editör değerlendirmesi için oyunda hava 4 sn'de bir sırayla değişir, gökyüzü gündüz.
  useEffect(() => {
    if (!HAVA_GALERI || !HAVA_GALERI_DONGU || menuOpen) return;
    const id = setInterval(() => setWeatherTest((i) => (i + 1 >= WEATHER_TEST_CYCLE.length ? 0 : i + 1)), 7000);
    return () => clearInterval(id);
  }, [menuOpen]);
  const shownWeather: IstWeather | null = weatherTest >= 0
    ? { ...WEATHER_TEST_CYCLE[weatherTest], temp: istWeather?.temp ?? 14, at: Date.now(), test: true }
    : istWeather;
  const weatherRef = useRef(shownWeather);
  weatherRef.current = shownWeather;
  const moon = useMemo(() => {
    const m = moonInfo();
    return sceneTest === 1 ? { ...m, illum: 1, full: true, waxing: true, name: "Dolunay" } : m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clockTick, sceneTest]);
  const shownBattery = sceneTest === 1 ? { level: 0.1, charging: false } : sceneTest === 2 ? { level: 0.6, charging: true } : battery;
  const batteryMood: "low" | "charging" | null = !ISTANBUL_ON || !shownBattery || shownBattery.level < 0 ? null
    : shownBattery.charging ? "charging" : shownBattery.level < 0.21 ? "low" : null;
  const isNightNow = (sceneTest === 1 ? 4 : realSkyRef.current) >= 4;
  // MEVSİM + kolonlara hava izi (2026-11-17): takvim temel, gerçek sıcaklık düzeltir; denemede test girdisi.
  const testEntry = weatherTest >= 0 ? WEATHER_TEST_CYCLE[weatherTest] : null;
  const season: Season = testEntry?.season ?? seasonFor(Date.now(), istWeather ? istWeather.temp : null);
  const roofWx: "kar" | "yagmur" | null = !ISTANBUL_ON ? null : shownWeather?.kind === "kar" ? "kar" : shownWeather?.kind === "yagmur" ? "yagmur" : null;
  // Kış yağmurunda yaz bitkisi olmasın: yağmur + kış -> kış cephesi (zaten çamaşırsız).
  const cepheHal: CepheHal = !ISTANBUL_ON ? null : roofWx === "kar" ? "kar" : roofWx === "yagmur" ? (season === "kis" ? "kis" : "yagmur") : season === "kis" ? "kis" : season === "sonbahar" ? "sonbahar" : null;
  const bgVariant: keyof typeof BG_VARIANTS | null = !ISTANBUL_ON ? null : roofWx === "kar" ? "kar" : season === "kis" ? "kis" : roofWx === "yagmur" ? "yagmur" : season === "sonbahar" ? "sonbahar" : null;
  const kcVariant = KC_ARKA_ON && bgVariant ? KC_VARIANTS[bgVariant] ?? null : null;
  // Gece (gerçek saat ya da gece durakları): skor koyu gökte okunsun diye açık renk.
  const nightHud = ISTANBUL_ON && (isNightNow || (DURAK_SEFER && stopsPassed(lastTowerRef.current) >= NIGHT_STOP));
  // Sisli bölüm (fener): skor ve rekor satırı kararmada okunsun diye açık renk (yalnız görünüş).
  const menuKartOlcek = menuKart && menuAmcaUst != null && menuKart.y + menuKart.h > menuAmcaUst - 8
    ? Math.max(0.72, (menuAmcaUst - 8 - menuKart.y) / menuKart.h) : 1;
  const fogHud = FENER_ON && !SIS_YENI_ON && !raceOn && fenerAktif(lastTowerRef.current); // YENİ SİS: üst kısım açık, HUD normal renkte
  // Koşuda önceki rekor geçilince alt satır etiketi (rekorun kaydı oyun sonunda, değişmedi).
  // EDITOR-INCELEME TUR 4: "YENİ REKOR!" her kulede duruyordu; artık rekor geçildiği anda ~2,2 sn parlar,
  // sonra üst yazı güncel rekoru (bu koşunun skoru) gösterir.
  const [rekorFlash, setRekorFlash] = useState(false);
  const rekorFlashRef = useRef(false);
  const rekorGecildi = FAZ1_UI && !raceOn && best > 0 && score > best;
  useEffect(() => {
    if (!rekorGecildi || rekorFlashRef.current) return;
    rekorFlashRef.current = true;
    setRekorFlash(true);
    const t = setTimeout(() => setRekorFlash(false), 2200);
    return () => clearTimeout(t);
  }, [rekorGecildi]);
  const yeniRekorHud = rekorGecildi && rekorFlash;
  // Günün ilk koşusunda bir satır İstanbul havası; pil azsa (oturumda bir kez) amcanın şarj şakası öncelikli.
  const announceDay = useCallback(async () => {
    if (!ISTANBUL_ON) return;
    if (batteryMood === "low" && !lowBatteryToldRef.current) {
      lowBatteryToldRef.current = true;
      showToast("Şarjın bitiyor.");
      return;
    }
    const today = trDayKey();
    const w = shownWeather ?? { kind: "acik" as const, wind: null, temp: 0, at: 0 };
    if (!shownWeather?.test && (await storage.getItem<string>(WEATHER_TOAST_KEY, "")) === today) return;
    if (!shownWeather?.test) storage.setItem(WEATHER_TOAST_KEY, today);
    showToast(weatherLine(w, isNightNow, moon.full));
  }, [batteryMood, shownWeather, isNightNow, moon.full, showToast]);
  announceDayRef.current = announceDay;
  // Menüde Amca'nın (kasket payıyla) ekrandaki üst kenarı; kart bunun üstünde kalmalı.
  useEffect(() => {
    if (!menuOpen || !assetsReady) return;
    const t = setTimeout(() => setMenuAmcaUst((py.value + PH / 2 - FART_CHAR_H * 1.12 - camYR.value) * CONFIG.cameraZoom), 80);
    return () => clearTimeout(t);
  }, [menuOpen, assetsReady, W, H]);
  const overT = useSharedValue(-1); // patlama eşiği ilerlemesi (-1 = pencere yok)
  const dirty = useSharedValue(0); // 1 = amca bu tur lekeli
  // PİJAMA ANI (2026-11-16): gece başlarken çatı kapısı + gece külahı/terlik.
  const pajama = useSharedValue(0); // 1 = gece kıyafeti
  const winterWear = useSharedValue(0); // 1 = kış bere + atkı (koşu başında belirlenir)
  // KARLI AMCA (2026-11-17): birikmiş kar, burun kızarması, buhar, kalkışta dökülen taneler.
  const snowAmt = useSharedValue(0);
  const noseRed = useSharedValue(0);
  const breath = useSharedValue(0);
  const snowingSV = useSharedValue(0);
  const coldSV = useSharedValue(0);
  const shed = useSharedValue(1);
  const shedX = useSharedValue(0);
  const shedY = useSharedValue(0);
  const shedAmt = useSharedValue(0);
  // ŞEMSİYE (2026-11-17): umbMode 0 yok / 1 yağmur / 2 hafif yağmur; umbArmed 1 = bu uçuşta açıldı; umbV0 = kalkış |vy|.
  const umbMode = useSharedValue(0);
  const umbVis = useSharedValue(0);
  const umbOpen = useSharedValue(0);
  const umbFlip = useSharedValue(0);
  const umbArmed = useSharedValue(0);
  const umbV0 = useSharedValue(1);
  const seasonRef = useRef<Season>(season);
  seasonRef.current = season;
  // Kıyafet koşu ortasında değişmez: yalnız koşu başlamadan (skor 0) ya da yeniden başlarken uygulanır.
  useEffect(() => {
    if (!KIS_ON) return;
    if (scoreRef.current === 0) { winterWear.value = season === "kis" ? 1 : 0; setOzelMevsim(mevsimSec()); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [season]);
  // YAĞMUR KIYAFETİ (2026-11-17): yağmurda kasket + mont; koşu başında belirlenir (kış kıyafeti gibi).
  const rainWear = useSharedValue(0);
  const rainingNow = YAGMUR_ON && ISTANBUL_ON && shownWeather?.kind === "yagmur";
  const rainingRef = useRef(rainingNow);
  rainingRef.current = rainingNow;
  const [rainMounted, setRainMounted] = useState(rainingNow);
  // MEVSIM-KIYAFET (2026-12-21): Amca dışı karakterin takımı (Amca gibi koşu başında; pijama kapı anında). Yağmur kışı örter.
  const botMevsimN = useRef(0);
  const mevsimSec = (): Mevsim | null => TEST_BOT_ON && TEST_BOT_MEVSIMLER.length
    ? ((m) => (m === "normal" ? null : (m as Mevsim)))(TEST_BOT_MEVSIMLER[botMevsimN.current % TEST_BOT_MEVSIMLER.length]) : (YAGMUR_ON && rainingRef.current ? "yagmur" : KIS_ON && seasonRef.current === "kis" ? "kis" : null);
  const [ozelMevsim, setOzelMevsim] = useState<Mevsim | null>(mevsimSec);
  useEffect(() => { if (TEST_BOT_ON) console.log(`[BOT] ozelMevsim=${ozelMevsim}`); }, [ozelMevsim]);
  const ozelPijama = useCallback((ms: number) => { setTimeout(() => setOzelMevsim("pijama"), ms); }, []);
  useEffect(() => {
    if (!YAGMUR_ON) return;
    if (rainingNow) setRainMounted(true);
    if (scoreRef.current === 0) { rainWear.value = rainingNow ? 1 : 0; setOzelMevsim(mevsimSec()); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rainingNow]);
  // İÇ SES: oyun başında 9 sn hiç zıplanmazsa amca söylenir (koşu başına bir kez).
  useEffect(() => {
    if (!ICSES_ON || menuOpen || gameOver || score !== 0 || raceOn) return;
    const t = setTimeout(() => {
      if (scoreRef.current !== 0) return;
      const line = icSesIdle();
      if (line) showThought(line);
    }, 9000);
    return () => clearTimeout(t);
  }, [menuOpen, gameOver, score, raceOn, showThought]);
  const doorLock = useSharedValue(0); // 1 = kapı anı sürüyor, dokunma yok sayılır
  const doorOp = useSharedValue(0);
  const doorOpen = useSharedValue(0);
  const doorX = useSharedValue(0);
  const doorBottom = useSharedValue(0);
  const charOp = useSharedValue(1);
  const walkX = useSharedValue(0); // kapıya yürüme (yalnız görüntü)
  // HAYALET YARIŞ: yarış sürüyor mu + rakip hayaletin durumu (yalnız çizim).
  const raceLive = useSharedValue(0);
  const gOn = useSharedValue(0);
  const gMode = useSharedValue(0); // 0 duruyor, 1 zıplıyor, 2 düşüyor
  const gFromId = useSharedValue(0);
  const gFromR = useSharedValue(0.5);
  const gToId = useSharedValue(0);
  const gToR = useSharedValue(0.5);
  const gProg = useSharedValue(0);
  // RAKIP-KARE (29.11 videosu "odun gibi dümdüz"): inişten sonra kısa çömelme (1 → 0).
  const gInis = useSharedValue(0);
  // CANLI-PERDE (29.11 videosu "kasılmalar"): düşüşten sonra ekran ~0,5–1 sn donuk kalıp harita birden kuruluyordu.
  // Düşüşte kısa karartma, yeniden kurulum karanlıkta, sonra açılış.
  const canliPerde = useSharedValue(0);
  // CANLI YARIŞ: kedinin sahibi (-2 kapalı, -1 4. kulede bekliyor, 0 ben, 1 rakip) + balık tabelaları görünür mü.
  const cKedi = useSharedValue(-2);
  // KURUKAFA (2026-11-16)
  const skullX = useSharedValue(0);
  const skullY = useSharedValue(0);
  const skullVis = useSharedValue(0);
  const skullOwner = useSharedValue(-1); // görünen kurukafanın taşındığı kule kimliği
  const skullTaken = useSharedValue(-1); // alınan kurukafanın kule kimliği
  const effectK = useSharedValue(1); // 1.2 / 0.8 / 1
  const effectLeft = useSharedValue(0); // kalan iniş
  const skullBob = useSharedValue(0); // süzülme (0..1 döngü)
  const iksirFaz = useSharedValue(0); // İKSİR: 0..1 döngü; <0,5 kırmızı yanık, ≥0,5 mavi
  // İKSİR RENGİ SABİT (editör puanlaması 2026-12-16): parmak kalkınca döngü durur, alınan renk o an görünen renktir;
  // inişte ya da yeni oyunda kaldığı yerden sürer.
  const iksirDevam = () => {
    "worklet";
    const f = iksirFaz.value;
    iksirFaz.value = withSequence(
      withTiming(1, { duration: IKSIR_RENK_MS * 2 * (1 - f), easing: Easing.linear }),
      withTiming(0, { duration: 0 }),
      withRepeat(withTiming(1, { duration: IKSIR_RENK_MS * 2, easing: Easing.linear }), -1, false),
    );
  };
  // MARTI KAPTI (gri kutu): simit, taşınma, deniz bölümü.
  const simitX = useSharedValue(0);
  const simitY = useSharedValue(0);
  const simitVis = useSharedValue(0);
  const simitAlindi = useSharedValue(0);
  const martiIzin = useSharedValue(1); // yarış/meydan okumada 0
  const tasT0 = useSharedValue(0);
  const tasX0 = useSharedValue(0);
  const tasY0 = useSharedValue(0);
  const tasX1 = useSharedValue(0);
  const tasY1 = useSharedValue(0);
  const tasId = useSharedValue(-1);
  const tasU = useSharedValue(-1); // -1 taşınmıyor, 0..1 taşınma ilerleyişi (martı çizimi)
  const denizT = useSharedValue(0); // kayıkların saati (sn)
  const denizIlk = useSharedValue(-1);
  const denizSon = useSharedValue(-1);
  const govdeX0 = useSharedValue(0);
  const govdeX1 = useSharedValue(0);
  const govdeY = useSharedValue(0);
  const ayakOfs = useSharedValue(0);
  const carsiAktif = useSharedValue(0); // Kapalıçarşı katmanları görünür mü
  const segX0 = useSharedValue(0);
  const segX1 = useSharedValue(1);
  const flas = useSharedValue(0); // beyaz parlama
  useEffect(() => {
    if (KURUKAFA_ON) skullBob.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.linear }), -1, false);
    if (KURUKAFA_ON && IKSIR_ON) iksirDevam();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const walkY = useSharedValue(0);
  const splat = useSharedValue(1); // 0..1 patlama animasyonu (1 = bitti)
  const papaganSV = useSharedValue(0); // 1 = Korsan: aşırı basışta pislenme yok, papağanın sesi kısılır
  const ozelSV = useSharedValue(0); // 1 = Amca dışı karakter: gaz bulutu ve pislenme yok (2026-12-13, "aynı şekilde diğer karakterler")
  // KORSAN papağanı: her zıplayışta omuzdan kalkıp yanında uçar, inişte omza konar, düşüşte uçup gider.
  // yalnizSV 1 = Korsan'ın uçuş kareleri papağansız; pgTakip 1 = papağan Korsan'ı izliyor (kare döngüsü), pgAz kalkış/konuş payı.
  const yalnizSV = useSharedValue(0), pgTakip = useSharedValue(0), pgAz = useSharedValue(0);
  const pgX = useSharedValue(0), pgY = useSharedValue(0), pgT = useSharedValue(0), pgFaz = useSharedValue(0), pgYon = useSharedValue(-1);
  // MAFYA-CANTA: mafyaSV 1 = Mafya seçili; cantaGitti 1 = bu uçuşta çanta patladı (çantasız kareler); paraAn saçılma 0 -> 1.
  const mafyaSV = useSharedValue(0), cantaGitti = useSharedValue(0), paraAn = useSharedValue(1), paraX = useSharedValue(0), paraY = useSharedValue(0);
  const tabAn = useSharedValue(1), tabN = useSharedValue(3); // PARA TABANCASI: her zıplayışta 3/4/5 banknot (paraX/Y noktasından)
  // DISKO-PERUK: diskoSV 1 = Dansçı seçili; perukGitti 1 = bu uçuşta peruk kafada kalmadı (kel kareler); perukAn 0 -> 1 peruğun düşüşü.
  const diskoSV = useSharedValue(0), perukGitti = useSharedValue(0), perukAn = useSharedValue(1), perukX = useSharedValue(0), perukY = useSharedValue(0);
  // CADI-CALI: cadiSV 1 = Cadı seçili; çalının açılması, dönüşü, alevi ve yanığı (CadiCali.tsx).
  const cadiSV = useSharedValue(0), caliAci = useSharedValue(0), caliFaz = useSharedValue(0), caliAlev = useSharedValue(0), caliYanik = useSharedValue(0);
  const caliDurum = useMemo<CaliDurum>(() => ({ aci: caliAci, faz: caliFaz, alev: caliAlev, yanik: caliYanik }), [caliAci, caliFaz, caliAlev, caliYanik]);
  const govdeX = useDerivedValue(() => px.value + SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE);
  const ayakY = useDerivedValue(() => py.value + PH / 2);
  const splatX = useSharedValue(0);
  const splatY = useSharedValue(0);
  const flyT = useSharedValue(0);
  const recordFlagId = useSharedValue(0);
  const rakipFlagIds = useSharedValue<number[]>([]);
  const rakipDevrik = useSharedValue<boolean[]>([]);
  const rakipSecRef = useRef<Rakip[]>([]);
  // Bayraklar: önce kendi rekorunun ilerisindeki en yakın arkadaşlar, sonra gerisindekiler (en uzak önce).
  const bayraklariKur = useCallback(() => {
    const own = recordFlagId.value;
    const rs = rakiplerRef.current.filter((r) => r.tower > 0);
    const ileri = rs.filter((r) => r.tower > own).sort((a, b) => a.tower - b.tower);
    const geri = rs.filter((r) => r.tower <= own).sort((a, b) => b.tower - a.tower);
    const sec = [...ileri, ...geri].slice(0, ARKADAS_BAYRAK_MAX);
    const kat: Record<number, number> = {};
    if (own > 0) kat[own] = 1;
    const et = sec.map((r) => {
      const n = kat[r.tower] ?? 0;
      kat[r.tower] = n + 1;
      return { label: `${r.ad} · ${r.score}`, lift: n * 30 };
    });
    rakipFlagIds.value = sec.map((r) => r.tower);
    rakipDevrik.value = sec.map(() => false);
    rakipSecRef.current = sec;
    // TAKILMA: etiketler aynıysa durumu değiştirme; her oyun başında dünya ağacı yeniden çizilmesin.
    setRakipEtiket((o) => (JSON.stringify(o) === JSON.stringify(et) ? o : et));
  }, [recordFlagId, rakipFlagIds, rakipDevrik]);
  const loadRakipler = useCallback(async () => {
    if (!ARKADAS_BAYRAK_ON) return;
    let list: Rakip[];
    if (ARKADAS_TEST) {
      list = [{ ad: "Ayşe", score: 6, tower: 6 }, { ad: "Ali", score: 14, tower: 13 }, { ad: "Can", score: 22, tower: 20 }];
    } else {
      if (!GAME_CENTER_ON || !GameCenter.gameCenterAvailable) return;
      const r = await GameCenter.loadFriends(LEADERBOARD_ID);
      if (r.status !== "ok") return;
      list = r.friends.filter((f) => (f.score ?? 0) > 0).map((f) => ({ ad: kisaAd(f.name || f.alias), score: f.score ?? 0, tower: f.tower ?? 0 }));
    }
    rakiplerRef.current = list;
    bayraklariKur();
  }, [bayraklariKur]);
  const dust = useSharedValue(1);
  const fartPuffs = useSharedValue<any[]>([]);
  const fartNow = useSharedValue(0);
  const fartCut = useSharedValue(0);
  const fartOn = useSharedValue(0);
  const fartIdx = useSharedValue(0);
  const fartLastEmit = useSharedValue(-1e9);
  const fartLaunchAt = useSharedValue(-1);
  const fartSize = useSharedValue(1);
  const dustX = useSharedValue(0);
  const dustY = useSharedValue(0);
  const burstX = useSharedValue(0);
  const burstY = useSharedValue(0);

  // Game Center sign-in once at launch (no-op without the native module).
  useEffect(() => {
    if (!GAME_CENTER_ON || !GameCenter.gameCenterAvailable) return;
    let alive = true;
    GameCenter.authenticate().then((p) => {
      if (!alive) return;
      setGcPlayer(p);
      // Arkadaş izni ilk zıplayıştan önce sorulmasın; ilk oyunun sonunda skor gönderilince sorulur.
      if (ARKADAS_BAYRAK_ON && p.authenticated) storage.getItem<number>(BEST_SCORE_KEY, 0).then((b) => { if (alive && Number(b) > 0) loadRakipler(); });
      if (MEYDAN_ON && p.authenticated) {
        GameCenter.loadChallenges().then((r) => {
          if (!alive) return;
          setIncoming(r.incoming);
          setFriendResults(r.results);
        });
      }
    });
    const offIn = GameCenter.onChallenge("onChallenge", (c) => {
      setIncoming((list) => (list.some((x) => x.matchID === c.matchID) ? list : [...list, c]));
      showToast(c.race ? `🏁 ${c.from || "Bir arkadaşın"} sana 2 dakikalık meydan okudu: ${c.score}. kule` : `${c.from || "Bir arkadaşın"} sana meydan okudu: ${c.score} puan`);
    });
    const offRes = GameCenter.onChallenge("onChallengeResult", (c) => {
      setFriendResults((list) => (list.some((x) => x.matchID === c.matchID) ? list : [...list, c]));
      showToast(c.race ? `🏁 ${c.replier || "Arkadaşın"} meydan okumanı oynadı: ${c.reply ?? 0}. kule` : `${c.replier || "Arkadaşın"} meydan okumanı oynadı: ${c.reply ?? 0} puan`);
    });
    return () => {
      alive = false;
      offIn();
      offRes();
    };
  }, [showToast, loadRakipler]);
  useEffect(() => { if (ARKADAS_TEST) loadRakipler(); }, [loadRakipler]);

  const openLeaderboard = useCallback(async () => {
    let p = gcPlayer;
    if (!p?.authenticated) {
      showToast("Game Center'a bağlanılıyor…");
      p = await GameCenter.authenticateSureli();
      if (p.authenticated) setGcPlayer(p);
    }
    if (p.authenticated) GameCenter.showLeaderboard(HAFTALIK_ON ? HAFTALIK_ID : LEADERBOARD_ID);
    else showToast("Sıralama için Game Center'a giriş yap (Ayarlar > Game Center).");
  }, [gcPlayer, showToast]);

  // ------------------------------------------------------------------------
  // Load persisted best score once.
  // ------------------------------------------------------------------------
  useEffect(() => {
    let alive = true;
    (async () => {
      const saved = await storage.getItem<number>(BEST_SCORE_KEY, 0);
      if (alive && typeof saved === "number") {
        freeBestRef.current = saved;
        if (modeRef.current === "free") {
          bestRef.current = saved;
          setBest(saved);
        }
      }
      if (DAILY_MAP) {
        const raw = await storage.getItem<string>(DAILY_KEY, "");
        try {
          const d = raw ? (JSON.parse(raw) as DailyRecord) : null;
          if (alive && d && typeof d.date === "string") dailyRef.current = d;
        } catch {}
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // ------------------------------------------------------------------------
  // Seeded RNG (mulberry32) + tower generator. Both are worklet-safe and used
  // by UI-thread initialisation and spawning, consuming one continuous seeded
  // stream so a given seed always reproduces the same tower sequence.
  // ------------------------------------------------------------------------
  const rand = () => {
    "worklet";
    const r = mulberry32Step(rngState.value);
    rngState.value = r.nextState;
    return r.value;
  };

  // Procedural math itself lives in src/game/procedural-course.ts (a single
  // source of truth also imported by offline test scripts, avoiding a
  // hand-duplicated copy that could silently drift from the live game).
  const makeNextPlatform = (prev: any, id: number) => {
    "worklet";
    const measured = USE_REFERENCE_COURSE ? referencePlatform(id, W, CONFIG.cameraZoom) : null;
    if (measured) return measured;
    const generated = generateProceduralPlatform(prev, id, rand, W);
    const width = USE_REFERENCE_COURSE ? referenceTowerWidth(W, CONFIG.cameraZoom) : generated.width;
    const out: any = { ...generated, width, visualType: classifyPlatformVisualType(id) };
    // DÜKKÂN: seçili kule sağa doğru teras olur (sol kenar aynı); ayrı karma, RNG akışına dokunmaz.
    if (DUKKAN_ON && dukkanRun.value === 1) {
      const tur = dukkanTuru(runSeed.value, id);
      if (tur >= 0) { out.dukkan = tur; out.width = dukkanGenislik(runSeed.value, id, out.width); }
    }
    // KURUKAFA: prev -> bu kule arasındaki boşlukta mı? Ayrı karma; RNG akışına dokunmaz.
    if (KURUKAFA_ON && DURAK_SEFER && skullAfter(runSeed.value, prev.id)) out.skull = skullPoint(prev, out, PH / 2, W, skullLift(runSeed.value, prev.id));
    return out;
  };

  // ------------------------------------------------------------------------
  // (Re)initialise the world. A fresh seed is drawn unless one is supplied
  // (deterministic-seed hook for future shared-map modes). Snaps the camera
  // into place so restart is instant with no slide.
  // ------------------------------------------------------------------------
  const initWorld = useCallback((seed?: number, startAt = 0) => {
    const seedVal =
      (seed !== undefined
        ? seed
        : (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0) >>> 0;
    seedRef.current = seedVal;
    // Native SharedValue writes from JS are asynchronous. Build and publish
    // the entire round on the UI thread before rendering or advancing it.
    const solo = seed === undefined;
    runOnUI((seedVal: number, startAt: number) => {
      "worklet";
      running.value = 0;
      const s = CONFIG.cameraZoom;
      const viewW = W / s;
      runSeed.value = seedVal;
      rngState.value = seedVal;
      dukkanRun.value = solo ? 1 : 0;
      dukkanAnim.value = 0;
      dukkanAnimId.value = -1;

      const first = USE_FIXED_PANEL_COURSE
        ? FIXED_PANEL_PLATFORMS[0]
        : (USE_REFERENCE_COURSE ? referencePlatform(0, W, CONFIG.cameraZoom) : null)
          // OYUN_AKISI-002 (2026-09-22): the starting tower is also rooted to
          // the shared rooftop ground (rootedTopY), not a hardcoded topY: 0 --
          // "Başlangıç platformu ortak çatı zeminine bağlansın."
          // GORSEL-015 iPhone-reddi fix (2026-09-22): was cat:0 (long/wide) --
          // "uzun varyantı başlangıçta kullanma". Switched to cat:1 (medium)
          // so the very first tower's cap sits at a moderate height instead of
          // the long asset's much taller one.
          ?? { id: TEST_START_TOWER, x: 0, topY: 0, width: CONFIG.startTowerWidth, cat: 0, visualType: "normal" as PlatformVisualType };
      let list: any[] = [first];

      // Reference video: character's rest stance sits ~0.53-0.58 of the way
      // across the first tower's width (measured from two frame features,
      // 11-12-55 reference), not 0.42. Centering here (0.5) is a conservative
      // read of that range. See CLAUDE_TAKEOFF_RESULT.md.
      px.value = first.x + first.width * 0.5;
      py.value = first.topY - PH / 2;
      vx.value = 0;
      vy.value = 0;
      charge.value = 0;
      releasedCharge.value = 0;
      visualCharge.value = 0;
      jacketOpen.value = 0;
      jacketPopped.value = 0;
      puffAge.value = 1;
      headTilt.value = 0;
      headVelocity.value = 0;
      landPulse.value = 0;
      cancelAnimation(pgFaz);
      pgFaz.value = 0;
      pgTakip.value = 0;
      yalnizSV.value = 0;
      cantaGitti.value = 0; cancelAnimation(paraAn); paraAn.value = 1; cancelAnimation(tabAn); tabAn.value = 1;
      perukGitti.value = 0; cancelAnimation(perukAn); perukAn.value = 1;
      cancelAnimation(caliAci); caliAci.value = 0; caliAlev.value = 0; caliYanik.value = 0;
      if (SEMSIYE_ON) { cancelAnimation(umbOpen); cancelAnimation(umbFlip); umbOpen.value = 0; umbFlip.value = 0; umbArmed.value = 0; }
      baseY.value = first.topY;
      kAmcaX.value = first.x + first.width * 0.55; // kargalar baştan amcaya dönük
      phase.value = PHASE.IDLE;
      if (MARTI_ON) { simitVis.value = 0; simitAlindi.value = 0; tasU.value = -1; tasId.value = -1; denizIlk.value = -1; denizSon.value = -1; govdeX1.value = govdeX0.value; ayakOfs.value = 0; carsiAktif.value = 0; flas.value = 0; }

      if (USE_FIXED_PANEL_COURSE) {
        // GORSEL-017: the entire course for this delivery IS this fixed
        // list -- no procedural spawn-ahead, no infinite generation.
        for (let i = 1; i < FIXED_PANEL_PLATFORMS.length; i++) list.push(FIXED_PANEL_PLATFORMS[i]);
      } else if (startAt > 0) {
        // CANLI YARIŞ yeniden doğuş: aynı tohumla kuleleri 0'dan aynen üret (RNG akışı aynı), startAt kulesine
        // + normal ileri tamponuna kadar; sonra startAt-1'den öncekileri at. Amca + kamera startAt kulesinde.
        while (list.length <= startAt) list.push(makeNextPlatform(list[list.length - 1], TEST_START_TOWER + list.length));
        const sp = list[startAt];
        const sx = sp.x + sp.width * 0.5;
        while (list[list.length - 1].x + list[list.length - 1].width < sx + viewW + CONFIG.spawnAhead || list.length < startAt + 3) {
          list.push(makeNextPlatform(list[list.length - 1], TEST_START_TOWER + list.length));
        }
        idCounter.value = TEST_START_TOWER + list.length;
        list = list.slice(startAt - 1);
        px.value = sx;
        py.value = sp.topY - PH / 2;
        baseY.value = sp.topY;
        kAmcaX.value = sp.x + sp.width * 0.55;
      } else {
        // Pre-generate the whole visible route + buffer so the next towers already
        // exist and are on-screen before the first jump.
        while (
          list[list.length - 1].x + list[list.length - 1].width <
          px.value + viewW + CONFIG.spawnAhead
        ) {
          list.push(makeNextPlatform(list[list.length - 1], TEST_START_TOWER + list.length));
        }
        // Guarantee the starting tower + at least the next TWO upcoming towers,
        // regardless of viewport size, so a run never starts under-populated.
        while (list.length < 3) {
          list.push(makeNextPlatform(list[list.length - 1], TEST_START_TOWER + list.length));
        }
      }
      if (startAt > 0 && !USE_FIXED_PANEL_COURSE) {
        const sp = list[1];
        lastLandedId.value = sp.id;
        standingPlatformId.value = sp.id;
        standingPlatformIsChimney.value = sp.visualType === "chimney";
      } else {
        idCounter.value = TEST_START_TOWER + list.length;
        lastLandedId.value = TEST_START_TOWER;
        standingPlatformId.value = first.id;
        standingPlatformIsChimney.value = first.visualType === "chimney";
      }
      platforms.value = list;
      housePlatformsFrozen.value = list;

      // OYUN_AKISI-002: snap camera to the START fraction (no initial
      // slide) -- distinct from cameraDeadZoneRight, which only governs the
      // ONGOING follow in the frame loop below.
      // GORSEL-017: clamped to >=0 in fixed-panel mode -- panel-01's own art
      // starts at world X=0, so a negative camX would reveal empty sky-only
      // space left of it (measured live: without the clamp this left an
      // 81px blank strip on a 390px screen before the panel began).
      const camXStart = px.value - (CONFIG.cameraStartFraction * W) / s;
      camX.value = USE_FIXED_PANEL_COURSE ? Math.max(0, camXStart) : camXStart;
      // Restart/start is the only time the visible vertical plane can change.
      camYR.value = baseY.value - (CONFIG.cameraPlayerAnchorY * H) / s;
      camXR.value = camX.value;
      running.value = 1;
      runOnJS(setGameReady)(true);
    })(seedVal, startAt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, H]);

  // Initialise only once real screen dimensions are known, so the starting
  // tower + camera are computed correctly. gameReady gates the first playable
  // frame — no partially initialised state is ever rendered or interactive.
  useEffect(() => {
    if (W > 0 && H > 0 && !gameReady) {
      initWorld();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, H, gameReady]);

  // ------------------------------------------------------------------------
  // JS callbacks triggered from the worklet (rare, event-based).
  // ------------------------------------------------------------------------
  const onLandingOlc = (perfect: number, towersCrossed: number, landedId: number, ratio = 0.5) => {
    const t = performance.now();
    onLandingRef.current(perfect, towersCrossed, landedId, ratio);
    if (PERF_KAYIT_ON) { perfOlay("inis", performance.now() - t); perfIz("inis", performance.now() - t); }
  };
  const onLandingRef = useRef<(a: number, b: number, c: number, d?: number) => void>(() => {});
  const onLanding = useCallback((perfect: number, towersCrossed: number, landedId: number, ratio = 0.5) => {
    sonPatladiRef.current = false; // ipucu: yalnız son zıplamanın patlaması sayılır
    if (BULUT_ON) bulutInisRef.current(landedId);
    // DÜKKÂN: terasa inip DUKKAN_BEKLE_MS durursa sahip ikram eder (yalnız tek kişilik, yalnız çizim).
    if (DUKKAN_ON && dukkanTimer.current) { clearTimeout(dukkanTimer.current); dukkanTimer.current = null; }
    if (DUKKAN_ON && dukkanRun.value === 1) {
      const tur = dukkanTuru(seedRef.current, landedId);
      if (tur >= 0) {
        dukkanTimer.current = setTimeout(() => {
          dukkanTimer.current = null;
          if (lastTowerRef.current !== landedId || phase.value !== PHASE.IDLE) return;
          setDukkanSoz({ id: landedId, tur });
          runOnUI((id: number) => {
            "worklet";
            dukkanAnimId.value = id;
            dukkanAnim.value = 0;
            dukkanAnim.value = withTiming(1, { duration: DUKKAN_ANIM_MS, easing: Easing.linear });
          })(landedId);
          setTimeout(() => setDukkanSoz((o) => (o && o.id === landedId ? null : o)), DUKKAN_ANIM_MS + 150);
        }, DUKKAN_BEKLE_MS);
      }
    }
    let durakKonustu = false; // HAREKET "tek sözcü": durak bandı/komşu konuşuyorsa amca poz yapmaz
    const rcL = raceRef.current;
    if (YARIS_ON && rcL && !rcL.ended) { pushEvent(rcL.log, raceElapsed(rcL), EV_LAND, landedId, ratio); agEvRef.current(rcL); }
    if (YARIS_ON && rcL && !rcL.ended && rcL.canli) canliOlayRef.current(BEN, "inis", landedId, ratio);
    if (DURAK_SEFER) {
      lastTowerRef.current = landedId;
      const before = stopsPassed(landedId - towersCrossed);
      const after = stopsPassed(landedId);
      // GÜZERGÂH 2026-11-16: köprü üstündeyken üstte "Anadolu ●━━○ Avrupa" şeridi.
      const onBridge = bridgeAt(landedId);
      setBridgeStrip(onBridge ? { name: onBridge.bridge.name, from: onBridge.bridge.from, to: onBridge.bridge.side, progress: onBridge.progress } : null);
      if (after > before) {
        // Büyük an = final (Rumeli Feneri): konfeti + çift düdük. Köprüden karşıya varış = kısa kutlama (çift düdük, konfetisiz).
        const finale = after === FINAL_STOP;
        const arrived = bridgeArrivingAt(after);
        const foot = bridgeFromFoot(after);
        const pier = finale || !!arrived;
        let newCard = false;
        if (POSTCARDS_ON && after <= POSTCARDS.length && !unlockedRef.current.includes(after)) {
          newCard = true;
          unlockedRef.current = [...unlockedRef.current, after];
          setUnlocked(unlockedRef.current);
          storage.setItem(POSTCARDS_KEY, JSON.stringify(unlockedRef.current));
          runNewCardsRef.current = [...runNewCardsRef.current, after];
        }
        const card = newCard ? " · 📮 yeni kartpostal" : "";
        if (newCard && !raceRef.current) {
          // KARTPOSTAL v2: oyun durmadan köşede küçük kart belirir (~1,6 sn), dokunma kilidi yok.
          setArrivalCard(after);
          if (arrivalTimer.current) clearTimeout(arrivalTimer.current);
          arrivalTimer.current = setTimeout(() => setArrivalCard(null), 1600);
        }
        const sub = arrived
          ? `${arrived.arrive} ${finale ? "🚢" : "🌉"}${card}`
          : foot
            ? `Sıradaki: ${foot.name} 🌉${card}`
            : `${after > FINAL_STOP ? "🌙 " : ""}${stopTowerId(after)}. kule${card}`;
        setStopBanner({ key: landedId, title: stopName(after), sub, pier });
        durakKonustu = true;
        if (stopTimer.current) clearTimeout(stopTimer.current);
        stopTimer.current = setTimeout(() => setStopBanner(null), finale ? 2600 : pier || foot ? 2000 : 1400);
        if (SFX_ON) playSfx("record");
        if (Platform.OS !== "web") {
          if (pier) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
          else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        }
        if (pier && SFX_ON) setTimeout(() => playSfx("record"), 650);
        // İSKELE ANI konfetisi artık yalnız finalde (kilim renkleri).
        if (finale && !raceRef.current) setPierFx(landedId); // yarışta konfeti yok
        skyStep.value = withTiming(Math.max(skyStepForStops(after), realSkyRef.current), { duration: 900 });
        // GÜNLÜK DURAK HEDEFİ: hedef durağa ilk varış (yalnız tek kişilik serbest koşu; puan yok).
        const gh = gununHedefiRef.current;
        if (gh && !gh.done && gh.date === todayKey() && !raceRef.current && modeRef.current === "free" && TEST_START_TOWER === 0 && before < gh.stop && after >= gh.stop) {
          const g2 = { ...gh, done: true };
          gununHedefiRef.current = g2;
          setGununHedefi(g2);
          storage.setItem(GUNUN_HEDEFI_KEY, JSON.stringify(g2));
          // EDITOR-INCELEME-TUR7 (2026-12-08): bildirim durak bandının "Harem" başlığını kapatıyordu; bant kapandıktan sonra gelir.
          setTimeout(() => showToast(`🎯 Günün hedefi tamam! ${stopName(gh.stop)}`), (finale ? 2600 : pier || foot ? 2000 : 1400) + 250);
        }
      } else if (!raceRef.current && !ara5Ref.current && after === 0 && landedId >= ILK_KEDI_KULE && landedId - towersCrossed < ILK_KEDI_KULE) {
        // 5. KULEDE ARA ÖDÜL: koşu başına bir kez küçük "ara durak" bandı (puan yok).
        ara5Ref.current = true;
        const kalan = FIRST_STOP - landedId;
        setStopBanner({ key: landedId, title: "Mahalle girişi", sub: `${landedId}. kule · ${stopName(1)}'e ${kalan} kule` });
        durakKonustu = true;
        if (stopTimer.current) clearTimeout(stopTimer.current);
        stopTimer.current = setTimeout(() => setStopBanner(null), 1400);
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      }
    }
    if (BAGAJ_ON && !bagajRef.current && !raceRef.current && !challengeRef.current) {
      const durak = DURAK_SEFER ? stopsPassed(landedId) : 0;
      const varis = DURAK_SEFER && stopsPassed(landedId - towersCrossed) < BAGAJ_DURAK && durak >= BAGAJ_DURAK;
      if (BAGAJ_TEST || varis) {
        bagajRef.current = true;
        runOnUI(() => {
          "worklet";
          running.value = 0;
          if (phase.value === PHASE.CHARGING) { phase.value = PHASE.IDLE; charge.value = 0; }
          // Mola uzun sürünce gaz izinin saati durur, bulutlar havada asılı kalıyordu (14:12 videosu): temizle.
          if (FART_TRIAL) { fartPuffs.value = []; fartOn.value = 0; }
        })();
        setTimeout(() => setBagaj(true), 450);
      }
    }
    const kivam = kivamRef.current ? OVER_BONUS : 0;
    kivamRef.current = false;
    const gained =
      towersCrossed * CONFIG.scorePerLanding +
      (towersCrossed > 1 ? towersCrossed * CONFIG.scoreMultiTowerBonus : 0) +
      (perfect ? CONFIG.scorePerfectBonus : 0) +
      kivam;
    scoreRef.current += gained;
    setScore(scoreRef.current);
    if (ARKADAS_BAYRAK_ON && modeRef.current !== "daily" && !raceRef.current && rakiplerRef.current.length) {
      // ARKADAŞI GEÇME ANI (editör tur 4): bu inişte, önceki rekorun yetmediği bir arkadaş geçildiyse bant + bayrak devrilir.
      const sc = scoreRef.current, once = sc - gained;
      const gecilen = rakiplerRef.current.filter((r) => r.score >= once && r.score < sc && r.score >= bestRef.current).sort((a, b) => b.score - a.score)[0];
      if (gecilen) {
        const sonraki = rakiplerRef.current.filter((r) => r.score >= sc).sort((a, b) => a.score - b.score)[0];
        const bant = () => showKural(`${adEki(gecilen.ad, "i")} geçtin!`, sonraki ? `Sıradaki: ${sonraki.ad} · ${sonraki.score}` : "Arkadaşlarının hepsinin önündesin!");
        // Durak kulesinde durak tabelası aynı yerde çıkar: bant ondan sonra gelsin.
        if (DURAK_SEFER && lastTowerRef.current > 0 && lastTowerRef.current % 15 === 0) setTimeout(bant, 1900); else bant();
        const sec = rakipSecRef.current;
        rakipDevrik.value = sec.map((r, k) => !!rakipDevrik.value[k] || (r.score < sc && r.score >= bestRef.current));
      }
    }
    if (ICSES_ON || LAKAP_ON) {
      const rs = runStatsRef.current;
      noteLanding(rs, ratio, towersCrossed, perfect > 0);
      // Komşu ya da kedi konuşacaksa iç ses susar (video: iki balon üst üste biniyordu).
      if (ICSES_ON && !raceRef.current && !(MAHALLE_ON && sakin(landedId) !== 0)) {
        const line = icSesAfterLanding(rs, ratio, towersCrossed, scoreRef.current, bestRef.current);
        if (line) setTimeout(() => showThought(line), 350);
      }
    }
    if (KARGA_ON) kargaKacirRef.current(landedId, ratio);
    if (REHBER_ON && !raceRef.current && rehberId.value >= 0) {
      // TUTTUM!: kedi peşinden gelir; uyuyorsa sayar, uyanınca öne geçer, onun kulesine inersen hak geri gelir.
      const list = platforms.value;
      const lp = platformById(list, landedId);
      const sicra = (hedef: number, gecikme: number) => {
        rehberEski.value = rehberId.value >= 0 ? rehberId.value : landedId;
        rehberId.value = hedef;
        cancelAnimation(rehberHop);
        rehberHop.value = 0;
        rehberHop.value = withDelay(gecikme, withTiming(1, { duration: 800, easing: Easing.linear }));
      };
      if (kediUyku.value === 1) {
        kediUykuSayRef.current += 1;
        if (kediUykuSayRef.current >= KEDI_UYKU_N && lp) {
          const hedef = rehberHedef(list, landedId, lp.x + lp.width * ratio, W, CHARACTER_WIDTH * 0.8);
          if (hedef >= 0) {
            kediUyku.value = 0;
            kediBorcRef.current = true;
            sicra(hedef, 300);
            setTimeout(() => showToast("🐈 Tekir uyandı! Çatısına in, hakkın dönsün."), 300);
          }
        }
      } else if (kediBorcRef.current) {
        if (landedId === rehberId.value) {
          kediBorcRef.current = false;
          kediHak.value = 1;
          setTimeout(() => showToast("🐈 Tekir yine arkanda: bir kez tutar."), 300);
        } else if (lp) {
          const hedef = rehberHedef(list, landedId, lp.x + lp.width * ratio, W, CHARACTER_WIDTH * 0.8);
          if (hedef >= 0 && hedef !== rehberId.value) sicra(hedef, 200);
        }
      } else if (rehberId.value !== landedId) {
        sicra(landedId, 150);
      }
      if (REHBER_OTO) setTimeout(() => otoZiplaRef.current(), DUKKAN_TEST ? 4600 : 1700);
    }
    if (MAHALLE_ON && !raceRef.current) {
      const kind = sakin(landedId);
      const list = platforms.value;
      const lp = kind ? platformById(list, landedId) : null;
      if (lp) {
        const r = houseRun(lp, platformById(list, landedId - 1), platformById(list, landedId + 1));
        const g = { p: lp, r, rise: r * HOUSE_HIP_SLOPE, fw: lp.width + 2 * r };
        if (kind === 1) {
          // CUMBA (2026-11-21): yazı yok; teyze başını kaldırıp amcaya bakar ("vay sen misin" pozu).
          if (cumbaBox(g, HOUSE_GUTTER_H, FART_CHAR_H).w > 0) neighborLook.value = landedId;
        } else if (kind !== 2) {
          const b = teyzeBox(g, HOUSE_GUTTER_H, pencereAspect(kind));
          if (MAHALLE_SPEECH_ON) setTimeout(() => showSpeech(pencereLafi(kind, ratio), lp.x - r + b.left + b.w * 0.62, lp.topY + b.top + b.h * 0.3), 250);
        } else {
          const b = kediBox(g, kediGri(landedId) ? KEDI_GRI_ASPECT : KEDI_ASPECT, FART_CHAR_H, HOUSE_GUTTER_H);
          if (b.w > 0) {
            if (!kediGri(landedId)) catWoken.value = landedId;
            // Balon oluğun altında, cephenin üstünde: amcanın ayaklarını ve kediyi örtmesin (video 63. sn).
            if (MAHALLE_SPEECH_ON) setTimeout(() => showSpeech(kediLafi(), lp.x - r + b.left + b.w * 0.2, lp.topY + g.rise + HOUSE_GUTTER_H + 150), 250);
            const name = kediAdi(landedId);
            if (!catsRef.current.includes(name)) {
              catsRef.current = [...catsRef.current, name];
              storage.setItem(KEDI_DEFTER_KEY, catsRef.current.join(","));
              setCats(catsRef.current);
              setTimeout(() => showToast(`🐈 ${name} ile tanıştın! Kedi defteri: ${catsRef.current.length}`), 900);
            }
          }
        }
      }
    }
    if (SFX_ON && towersCrossed > 1) playSfx("multi");
    if (SFX_ON) mahalleSes({ tur: "inis", perfect, ratio, towersCrossed });
    if (FENER_ON && !raceRef.current && (FENER_TEST ? landedId === 1 : landedId - towersCrossed < FENER_BAS && landedId >= FENER_BAS)) {
      showKural(FENER_BASLIK, FENER_ALT);
    }
    // EDITOR-DUZELTME: kurukafa ilk kez önde görününce tek satırlık tanıtım (oyuncu başına bir kez).
    let tanitildi = false;
    if (KURUKAFA_ON && !raceRef.current && !kurukafaTanitRef.current && effectLeft.value <= 0) {
      const ileri = platforms.value.some((q: any) => q.skull && q.id > landedId && q.id <= landedId + 2);
      if (ileri) {
        kurukafaTanitRef.current = true;
        tanitildi = true;
        storage.setItem(KURUKAFA_TANIT_KEY, 1);
        setTimeout(() => (IKSIR_ON ? showKural("İksir!", "Kırmızıyken al: daralır. Maviyken al: genişler.") : showKural("Tavla zarı!", "Değersen kuleler büyür ya da küçülür.")), 450);
      }
    }
    // Hava satırı ilk inişten sonra (aynı anda tanıtım varsa bir sonraki inişe kalır).
    if (havaBekliyorRef.current && !tanitildi) {
      havaBekliyorRef.current = false;
      setTimeout(() => announceDayRef.current(), 600);
    }
    if (BEDEN_ON) {
      // İniş başına tek karar (öncelik: 3+ kule > kıl payı > kusursuz); çoğu inişte tepki yok.
      let k = towersCrossed >= 3 ? 3 : ratio <= 0.12 || ratio >= 0.88 ? 2 : perfect > 0 ? 1 : 0;
      if (HAREKET_ON) {
        // HAREKET PAKET A: tepki sonuca göre (rastgele değil); sıradan inişler sessiz.
        // Öncelik: rekoru ilk geçiş > tek sözcü (durak/komşu konuşuyorsa sus) > 3+ kule (koşu başına OHBE_MAX) > kıl payı > kusursuz seri (2.'den itibaren).
        const prevScore = scoreRef.current - gained;
        const best = bestRef.current;
        const rekor = !rekorKutlandiRef.current && best > 0 && prevScore <= best && scoreRef.current > best;
        if (rekor) rekorKutlandiRef.current = true;
        kusursuzSeriRef.current = perfect > 0 ? kusursuzSeriRef.current + 1 : 0;
        const komsu = MAHALLE_ON && !raceRef.current && sakin(landedId) !== 0;
        if (rekor) k = 3;
        else if (durakKonustu || komsu) k = 0;
        else if (towersCrossed >= 3 && ohbeSayRef.current < OHBE_MAX) { k = 3; ohbeSayRef.current += 1; }
        else if (ratio <= 0.12 || ratio >= 0.88) k = 2;
        else if (perfect > 0 && kusursuzSeriRef.current >= 2) k = 1;
        else k = 0;
        // Göğüs kabartma: kıyafetliyken poz çizilmese de görünür (yalnız dönüşüm).
        if (k === 3 || (k === 1 && kusursuzSeriRef.current >= 3)) {
          cancelAnimation(kabar);
          kabar.value = withSequence(withTiming(1, { duration: 130, easing: Easing.out(Easing.quad) }), withDelay(220, withTiming(0, { duration: 260, easing: Easing.inOut(Easing.quad) })));
        }
      }
      // SENDELEME-TELEFON (2026-12-21, telefon kaydı): eski sallanma kenar.value ile %15/%85'te başlıyor, sendeleme ise yalnız
      // k === 2'de (%12/%88, komşu konuşunca / rekor / 3+ kule k'yı eziyordu). Aynı eşik ve öncelik: kenardaysa her zaman sendele.
      const kiyafetVar = Math.max(YAGMUR_ON ? rainWear.value : 0, PIJAMA_ON ? pajama.value : 0,
        SPLAT_ON ? dirty.value : 0, SEMSIYE_ON ? umbVis.value : 0, eventRef.current?.hat ? 1 : 0) > 0.01;
      if (HAREKET_ON && SENDELE_ON && (ratio <= 0.15 || ratio >= 0.85) && (ozelSV.value === 1 || !kiyafetVar)) k = 2;
      if (TEST_BOT_ON) console.log(`[BOT] inis oran=${ratio.toFixed(3)} tepki=${k}`);
      if (BEDEN_TEST) { bedenTest.current = (bedenTest.current % 3) + 1; k = bedenTest.current; }
      if (k > 0) {
        cancelAnimation(tepki);
        cancelAnimation(tepkiP);
        tepkiP.value = 0;
        // AMCA-SENDELEME / SENDELEME-HEPSI: kıl payı kenarda çizilmiş sendeleme kareleri (her karakter); döndürme sallanması kapanır.
        // Kış (bere + atkı, kar birikimi dahil) kışlık karelerle; yağmurluk, pijama, çamur, şemsiye, özel gün şapkasında eski sallanma.
        // Öteki karakterlerin kıyafet katmanı yok (ChargePoses'a verilmez): hep normal kareleri (k 18–23, sendele-pozlar.ts).
        const ozelK = ozelSV.value === 1;
        const kis = !ozelK && KIS_ON && Math.max(winterWear.value, snowAmt.value) > 0.01;
        if (HAREKET_ON && SENDELE_ON && k === 2 && (ozelK || !kiyafetVar)) {
          const kk = sendeleKareleri(ratio >= 0.5, kis);
          kenar.value = 0; // sendeleme bitince dik durur: eski denge kolu ve dönme sallanması gelmez
          tepki.value = 0;
          tepki.value = withSequence(withDelay(140, withTiming(kk[0], { duration: 0 })),
            ...kk.slice(1).map((x, i) => withDelay(SENDELE_MS[(kk[i] - SENDELE_K0) % 6], withTiming(x, { duration: 0 }))),
            withDelay(SENDELE_MS[5], withTiming(0, { duration: 0 })));
          tepkiP.value = withDelay(140, withTiming(1, { duration: 180, easing: Easing.out(Easing.quad) }));
          sendeleSV.value = 1;
          if (TEST_BOT_ON) console.log(`[BOT] sendele ${kk.length === 6 ? "on" : "arka"}${kis ? " kis" : ""}`);
        } else if (HAREKET_ON) {
          // GECIS: tepki pozu iniş çömelmesinden sonra başlar (~140 ms); süresi aynı.
          tepki.value = 0;
          tepki.value = withSequence(withDelay(140, withTiming(k, { duration: 0 })), withDelay(k === 3 ? 1100 : 900, withTiming(0, { duration: 0 })));
          tepkiP.value = withDelay(140, withTiming(1, { duration: 180, easing: Easing.out(Easing.quad) }));
        } else {
          tepki.value = k;
          tepkiP.value = withTiming(1, { duration: 180, easing: Easing.out(Easing.quad) });
          tepki.value = withDelay(k === 3 ? 1100 : 900, withTiming(0, { duration: 0 }));
        }
      }
    }
    // TAM İSABET MERDİVENİ: art arda tam isabetler bir nota yükselir, ıska sayacı sıfırlar (yalnız ses).
    tamSeriRef.current = perfect > 0 ? tamSeriRef.current + 1 : 0;
    if (SFX_ON && perfect > 0) playTam(tamSeriRef.current);
    if (perfect && !(HAREKET_ON && durakKonustu) && Platform.OS !== "web") { // HAREKET: inişte tek titreşim
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    // TAM İSABET YAZISI (editör puanlaması 2026-12-16): tek kulede de görünsün ama her inişte değil;
    // oyundaki ilk tam isabette ve 3'lü seriden itibaren sayaçla. Puan kuralı aynı.
    const tamYaz = perfect > 0 && (tamSeriRef.current >= 3 || !tamIlkRef.current);
    if (perfect > 0) tamIlkRef.current = true;
    if (REFERENCE_TRIAL ? towersCrossed > 1 || kivam > 0 || tamYaz : perfect) {
      const cok = REFERENCE_TRIAL && towersCrossed > 1;
      setLandingLabel(cok || (REFERENCE_TRIAL && kivam > 0) ? `+${gained}` : tamSeriRef.current >= 3 ? `Tam isabet ×${tamSeriRef.current}` : "Tam isabet!");
      setLandingSub(cok ? `${FAZ1_UI ? multiJumpShout(towersCrossed) : ""}${kivam > 0 ? " Tam kıvam" : ""}` : kivam > 0 ? "Tam kıvam" : "");
      setPerfectVisible(true);
      if (perfectTimer.current) clearTimeout(perfectTimer.current);
      perfectTimer.current = setTimeout(() => setPerfectVisible(false), FAZ1_UI ? 1000 : 750);
    }
  }, []);

  const onSpecialLaunch = useCallback((mode: number) => {
    // mode 1 = tam kıvam (bonus), 2 = dayanamadı (zorla fırladı)
    if (mode === 1) {
      kivamRef.current = true; // puan inişte (onLanding)
      setLandingLabel("Tam kıvam!");
      setLandingSub(`İnersen +${OVER_BONUS}`);
      if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
    } else {
      kivamRef.current = false;
      const kr = KARAKTER_ON ? karakterRef.current : "amca";
      // Gaz lakabı ve "gaz kaçağı" kartı yalnız Amca'da (editör puanlaması 2026-12-16).
      if (kr === "amca") runStatsRef.current.exploded = true;
      sonPatladiRef.current = true;
      // Amca dışı karakterlerde pislenme/gaz yok; kendi karşılıkları kullanıcı seçimini bekliyor (şimdilik düz yazı).
      setLandingLabel(kr === "korsan" ? "Sesi kısıldı!" : kr === "mafya" ? "Mallar gitti!" : kr === "cadi" ? "Yaktın süpürgeyi!" : kr === "disko" ? "Peruğum gitti!" : kr !== "amca" ? "Dayanamadı!" : SPLAT_ON ? "PATLADI!" : "Dayanamadı!");
      setLandingSub(kr === "korsan" ? "🦜" : kr === "mafya" ? "💸" : kr === "cadi" ? "🔥" : kr === "disko" ? "" : kr !== "amca" ? "" : SPLAT_ON ? "💩" : "💨");
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    }
    setPerfectVisible(true);
    if (perfectTimer.current) clearTimeout(perfectTimer.current);
    perfectTimer.current = setTimeout(() => setPerfectVisible(false), 900);
  }, []);

  // KURUKAFA: alınınca tabela + sayaç; her inişte sayaç.
  // TAKILMA: zar türü de depoda; rozet açılıp kapanınca dünya ağacı yeniden çizilmez.
  const skullKDepo = useRef(depo(0)).current;
  // TAKILMA: kalan zıplama sayacı depoda; Game (ve dünya ağacı) yalnız olay başlayınca/bitince yeniden çizilir.
  const skullSolDepo = useRef(depo(0)).current;
  const skullKRef = useRef(0);
  const setSkullHud = useCallback((v: { k: number; left: number } | null) => {
    if (v) skullSolDepo.set(v.left);
    const k = v ? v.k : 0;
    if (k !== skullKRef.current) { skullKRef.current = k; skullKDepo.set(k); }
  }, [skullSolDepo, skullKDepo]);
  const onSkull = useCallback((k: number, left: number, renk = 0) => {
    if (PERF_KAYIT_ON) perfOlay("iksir", undefined, `${renk === 1 ? "kirmizi" : renk === 2 ? "mavi" : "zar"} k=${k.toFixed(2)} n=${left}`);
    setSkullHud({ k, left });
    // EDITOR-DUZELTME-2: küçük iniş yazısı yerine büyük kural bandı.
    // EDITOR-INCELEME TUR 5 (3/3): bant "7 zıplama boyunca" derken ilk inişte sayaç 6'ya düşüyor, üst şerit ve
    // baş üstü rozet de aynı sayıyı tekrar ediyordu. Bantta sayı yok; tek sayaç Amca'nın başındaki rozet.
    showKural(k > 1 ? "Geniş kuleler!" : "Dar kuleler!", "Sayaç kafanın üstünde");
    if (SFX_ON) playSfx("record");
    if (Platform.OS !== "web") Haptics.notificationAsync(k > 1 ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {});
  }, [showKural]);
  const onSkullTick = useCallback((k: number, left: number) => {
    setSkullHud(left > 0 ? { k, left } : null);
  }, []);

  const onRaceLaunch = useCallback(() => {
    const rc = raceRef.current;
    if (rc && !rc.ended) { pushEvent(rc.log, raceElapsed(rc), EV_LAUNCH, lastTowerRef.current); agEvRef.current(rc); }
  }, []);

  const onGameOver = useCallback(() => {
    // HAYALET YARIŞ: düşünce oyun bitmez; koşu kaydedilir, kısa bekleyişten sonra baştan başlanır.
    const rc = raceRef.current;
    if (YARIS_ON && rc) {
      if (rc.ended) return;
      pushEvent(rc.log, raceElapsed(rc), EV_FALL, lastTowerRef.current);
      agEvRef.current(rc);
      rc.far = Math.max(rc.far, lastTowerRef.current);
      rc.best = Math.max(rc.best, scoreRef.current);
      rc.runs += 1;
      rc.waiting = true;
      // CANLI YARIŞ: düşen, ikinizden geride olanın bir kule gerisinden başlar (baştan değil).
      const dogus = rc.canli ? canliOlayRef.current(BEN, "dusus", lastTowerRef.current, 0) : TEST_START_TOWER;
      if (rc.canli) {
        rc.canli.respawnAt = dogus;
        canliPerde.value = withDelay(200, withTiming(1, { duration: 180 }));
      }
      setStopBanner(null);
      setBridgeStrip(null);
      setArrivalCard(null);
      if (KURUKAFA_ON) setSkullHud(null);
      if (SFX_ON && FART_TRIAL) stopFart();
      if (SFX_ON) playSfx("fall");
      if (SFX_ON) mahalleSes({ tur: "oyunSonu", rekor: false }); // yarışta düşüş: panjur (rekor anı yok)
      if (respawnTimer.current) clearTimeout(respawnTimer.current);
      const yeniden = () => {
        const r = raceRef.current;
        if (!r || r.ended) return;
        // CANLI YARIŞ misafir: doğuş kulesini hakem söyler; en çok 1,5 sn beklenir, sonra yerel hesap.
        const ag = r.canli?.ag ? agRef.current : null;
        if (ag && !ag.host && ag.dogusBekle && Date.now() - ag.dogusBekle < AG_HAKEM_BEKLE_MS) {
          respawnTimer.current = setTimeout(yeniden, 100);
          return;
        }
        if (ag) ag.dogusBekle = 0;
        const kule = r.canli ? r.canli.respawnAt : dogus;
        r.waiting = false;
        pushEvent(r.log, raceElapsed(r), EV_RESPAWN, kule);
        agEvRef.current(r);
        if (r.canli) canliOlayRef.current(BEN, "dogus", kule, 0.5);
        restartRef.current();
      };
      respawnTimer.current = setTimeout(yeniden, rc.canli ? 420 : RESPAWN_MS);
      return;
    }
    if (POSTCARDS_ON) setRunNewCards(runNewCardsRef.current);
    // MEYDAN OKUMA · ARKADAŞ: ilk denemenin skoru maça yazılır ve maç biter (sonuç arkadaşa gider).
    const ch = challengeRef.current;
    if (MEYDAN_ON && ch?.matchID) {
      const id = ch.matchID;
      challengeRef.current = { ...ch, matchID: undefined };
      GameCenter.finishChallenge(id, scoreRef.current, gcNameRef.current);
    }
    if (DURAK_SEFER) {
      const lt = lastTowerRef.current;
      setRunEnd({ lastTower: lt, stops: stopsPassed(lt) });
      setStopBanner(null);
      setBridgeStrip(null);
      setArrivalCard(null);
      if (KURUKAFA_ON) setSkullHud(null);
      if (lt > farthestRef.current && TEST_START_TOWER === 0) { // deneme başlangıcı rekoru kirletmesin
        farthestRef.current = lt;
        recordFlagId.value = lt;
        if (modeRef.current === "daily") {
          dailyRef.current = { ...dailyRef.current, farthest: lt };
          storage.setItem(DAILY_KEY, JSON.stringify(dailyRef.current));
        } else {
          freeFarthestRef.current = lt;
          storage.setItem(FARTHEST_TOWER_KEY, lt);
        }
      }
    }
    if (SFX_ON && FART_TRIAL) stopFart();
    if (SFX_ON) playSfx(scoreRef.current > bestRef.current && scoreRef.current > 0 ? "rekor" : "fall");
    if (SFX_ON) mahalleSes({ tur: "oyunSonu", rekor: scoreRef.current > bestRef.current && scoreRef.current > 0 });
    if (FAZ1_UI) {
      const prevBest = bestRef.current;
      const sc = scoreRef.current;
      setGoInfo({ prevBest, newRecord: sc > prevBest && sc > 0 });
      let gecilenAd: string | undefined;
      if (ARKADAS_BAYRAK_ON) {
        // Bu koşuda yeni geçilen en güçlü arkadaş (önceki rekorun yetmediği) + sıradaki hedef.
        const rs = modeRef.current === "daily" || raceRef.current ? [] : rakiplerRef.current;
        const gecilen = rs.filter((r) => r.score < sc && r.score >= prevBest).sort((a, b) => b.score - a.score)[0];
        const sonraki = rs.filter((r) => r.score >= sc).sort((a, b) => a.score - b.score)[0];
        const parca: string[] = [];
        if (gecilen) { parca.push(`${adEki(gecilen.ad, "i")} geçtin!`); gecilenAd = gecilen.ad; }
        if (sonraki) parca.push(sonraki.score === sc ? `${adEki(sonraki.ad, "le")} berabere!` : `${adEki(sonraki.ad, "e")} ${sonraki.score - sc + 1} puan kaldı`);
        setRakipSonuc(parca.length ? parca.join(" · ") : null);
        if (gecilen) bayraklariKur();
      }
      if (QUIP_ON) setQuip(oyunSonuSozu(sc, prevBest, gecilenAd, ipucuSayRef.current < IPUCU_MAX));
      const rec = sc > prevBest && sc > 0;
      const stopsNow = DURAK_SEFER ? stopsPassed(lastTowerRef.current) : 0;
      setLakapText(LAKAP_ON ? lakap(runStatsRef.current, sc, stopsNow, rec, KARAKTER_ON ? karakterRef.current : "amca") : null);
      setRunsDone((n) => n + 1);
      setThought(null);
      if (IPUCU_ON && !challengeRef.current && ipucuSayRef.current < IPUCU_MAX) {
        const lt = lastTowerRef.current;
        const nx = platforms.value.find((q: any) => q.id === lt + 1);
        const x = px.value;
        // Sonraki kule listede yoksa ama daha ilerideki kuleler varsa, kamera onu geride bırakıp silmiştir: uzun atış.
        const ilerisiVar = platforms.value.some((q: any) => q.id > lt + 1);
        const tur = sonPatladiRef.current ? "patladi" : nx ? (x < nx.x + nx.width / 2 ? "kisa" : "uzun") : ilerisiVar ? "uzun" : null;
        const t = tur === "patladi" && KARAKTER_ON && karakterRef.current !== "amca" ? IPUCU_KISA.patladi : tur ? IPUCU_METIN[tur][ipucuSayRef.current % IPUCU_METIN[tur].length] : null;
        setIpucu(t);
        if (t) { ipucuSayRef.current += 1; storage.setItem(IPUCU_KEY, ipucuSayRef.current); }
      } else if (IPUCU_ON && !challengeRef.current) {
        // EDITOR-INCELEME TUR 6: ilk 5 oyundan sonra da düşüşün nedeni kartta kısa satır olarak kalır.
        const lt = lastTowerRef.current;
        const nx = platforms.value.find((q: any) => q.id === lt + 1);
        const ilerisiVar = platforms.value.some((q: any) => q.id > lt + 1);
        const tur = sonPatladiRef.current ? "patladi" : nx ? (px.value < nx.x + nx.width / 2 ? "kisa" : "uzun") : ilerisiVar ? "uzun" : null;
        setIpucu(tur && DUSUS_YAZI_ON ? IPUCU_KISA[tur] : null);
      } else setIpucu(null);
      if (HANIM_ON && !raceRef.current && !challengeRef.current) {
        const tr = new Date(Date.now() + 3 * 3600 * 1000);
        const w = weatherRef.current;
        const msg = hanimMessage({ score: sc, newRecord: rec, stops: stopsNow, hour: tr.getUTCHours(), minute: tr.getUTCMinutes(),
          weather: w ? w.kind : null, wind: w ? w.wind : null, exploded: runStatsRef.current.exploded, eventLines: eventRef.current?.hanim });
        if (hanimTimer.current) clearTimeout(hanimTimer.current);
        if (msg) {
          hanimTimer.current = setTimeout(() => {
            setHanim(msg);
            if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
            hanimTimer.current = setTimeout(() => setHanim(null), 4200);
          }, 600);
        }
      }
    }
    if (KARAKTER_ON && FAZ1_UI && !MAFYA_TEST_ACIK && !raceRef.current && !challengeRef.current && !satisGosterildiRef.current) {
      dususSayRef.current += 1;
      if (dususSayRef.current >= 3) {
        const aday = SATIS_SIRA.find((id) => {
          const u = KARAKTERLER.find((k) => k.id === id)?.urun;
          return !!u && id !== karakterRef.current && !karakterSahipRef.current.includes(u);
        });
        if (aday) { satisGosterildiRef.current = true; setSatisAni(aday); }
      }
    }
    // EDITOR-DUZELTME: düşüş geri bildirimi. Mevcut sonuçtan okunur (ipucu ile aynı ölçüt); fizik/iniş değişmez.
    // Amcanın yakınında ~0,9 sn "Az bastın!" / "Fazla bastın!", bitiş kartı 0,6 sn sonra gelir.
    if (FAZ1_UI) {
      const lt = lastTowerRef.current;
      const nx = platforms.value.find((q: any) => q.id === lt + 1);
      const ilerisiVar = platforms.value.some((q: any) => q.id > lt + 1);
      const tur = sonPatladiRef.current ? "uzun" : nx ? (px.value < nx.x + nx.width / 2 ? "kisa" : "uzun") : ilerisiVar ? "uzun" : null;
      setGoYagmur(YAGMUR_ON && rainWear.value === 1 && pajama.value === 0);
      if (goBekleTimer.current) clearTimeout(goBekleTimer.current);
      if (tur) {
        const sx = (px.value + SOLE_CENTER_OFFSET - camXR.value) * CONFIG.cameraZoom;
        if (DUSUS_YAZI_ON) setFallMsg({ text: tur === "kisa" ? "Az bastın!" : "Fazla bastın!", x: sx, k: Date.now() });
        // GÖLGE İŞİ BIRAKTI: sahibiyse ve açıksa Amca'da terliğin yerine gölge karşı çatıya iner.
        const lp = platforms.value.find((q: any) => q.id === lt);
        const golgeOyna = KARAKTER_ON && karakterRef.current === "amca" && golgeAcikRef.current && !!lp && !!nx
          && (MAFYA_TEST_ACIK || karakterSahipRef.current.includes(GOLGE_URUN));
        if (golgeOyna) {
          setTerlik(null);
          setGolge({ fx: lp.x + lp.width / 2, fy: lp.topY, tx: nx.x + nx.width / 2, ty: nx.topY, k: Date.now() });
        } else if (TERLIK_FIRLAT_ON) {
          setTerlik({ x: Math.max(30, Math.min(W - 30, sx)), k: Date.now() });
          // Cadı: süpürge bırakılınca fırlar; düşüş ekran dışında kesinleştiyse (bırakma görünmedi) burada aşağıdan fırlar.
          if (KARAKTER_ON && karakterRef.current === "cadi" && !cadiAtildi.current) cadiBirak(sx);
          if (!(KARAKTER_ON && karakterRef.current === "cadi")) setTimeout(() => { if (SFX_ON) playSfx("terlik"); if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); }, TERLIK_UCUS_MS); // Cadı: ses süpürge bırakılınca
        }
        setGoBekle(true);
        goBekleTimer.current = setTimeout(() => { setGoBekle(false); goAtRef.current = Date.now(); }, golgeOyna ? GOLGE_KART_MS : !TERLIK_FIRLAT_ON ? 600 : KARAKTER_ON && karakterRef.current === "cadi" ? KURE_KART_MS : KARAKTER_ON && karakterRef.current === "mafya" ? KODES_KART_MS : TERLIK_KART_MS);
        // EDITOR-INCELEME TUR 6 (3/3): 0,9 sn'de kayboluyordu, kare tam sönerken yakalanıyordu. ~1,6 sn kalır.
        setTimeout(() => setFallMsg(null), 1600);
      } else setGoBekle(false);
    }
    goAtRef.current = Date.now();
    if (BULUT_ON) {
      if (bulutTimer.current) { clearTimeout(bulutTimer.current); bulutTimer.current = null; }
      dikenKalanRef.current = 0;
      diken.value = 0;
      if (bulutTimer2.current) { clearTimeout(bulutTimer2.current); bulutTimer2.current = null; }
      komur.value = 0; duman.value = 0;
      setYildirimSay(yildirimSayRef.current);
      setVurSay(vurSayRef.current);
    }
    skorEsitle();
    setGameOver(true);
    perfOlay("bitti");
    // Free-mode runs only: the daily map is a different course every day.
    if (GAME_CENTER_ON && modeRef.current !== "daily") {
      GameCenter.submitScoreTower(scoreRef.current, lastTowerRef.current, HAFTALIK_ON ? [LEADERBOARD_ID, HAFTALIK_ID] : [LEADERBOARD_ID])
        .then(() => { if (ARKADAS_BAYRAK_ON && !ARKADAS_TEST) setTimeout(() => loadRakipler(), 1500); });
    }
    if (FRAME_DIAG) {
      // One read of the UI-thread counters per Game Over (no per-frame JS work).
      const n = dB12.value + dB20.value + dB25.value + dBOver.value;
      const ex = dExamples.value.map((e: any) => `t${e.t} ${e.aPrev}/${e.a}ms kam ${e.camPrev}->${e.cam}px (ort ${e.ema}) krk X ${e.chX} Y ${e.chY}`).join("\n");
      const txt = `R068 ucus ${n} kare: <=12ms ${dB12.value} | 12-20 ${dB20.value} | 20-25 ${dB25.value} | >25 ${dBOver.value}\n` +
        `bekle+sicra ${dHold.value} | kisa->uzun cift ${dShortLong.value}${ex ? "\n" + ex : ""}`;
      setDiagText(txt);
      console.log("[R068-DIAG]", txt);
    }
    // PUAN İSTE: serbest modda rekor kırılınca (yeterince oyun oynanmışsa) Apple'ın puan penceresi. Bkz. src/game/puanIste.ts.
    if (modeRef.current !== "daily") {
      const buOyun = oyunNoRef.current;
      oyunBittiPuan(scoreRef.current > bestRef.current && scoreRef.current > 0, () => oyunNoRef.current === buOyun).catch(() => {});
    }
    if (scoreRef.current > bestRef.current) {
      bestRef.current = scoreRef.current;
      setBest(scoreRef.current);
      if (modeRef.current === "daily") {
        dailyRef.current = { ...dailyRef.current, best: scoreRef.current };
        storage.setItem(DAILY_KEY, JSON.stringify(dailyRef.current));
      } else {
        freeBestRef.current = scoreRef.current;
        storage.setItem(BEST_SCORE_KEY, scoreRef.current);
      }
    }
  }, []);

  useEffect(() => {
    initSfx();
  }, []);

  const pushDebug = useCallback((d: typeof debug) => setDebug(d), []);

  const restart = useCallback(() => {
    perfOlay("yeniden");
    if (SPLAT_ON) {
      cancelAnimation(flyT);
      flyT.value = 0;
      dirty.value = 0;
      splat.value = 1;
    }
    lastTowerRef.current = TEST_START_TOWER;
    runStatsRef.current = newRunStats();
    setSatisAni(null);
    bagajRef.current = false;
    setBagaj(false);
    if (BAGAJ_ON && BAGAJ_TEST) {
      // GEÇİCİ deneme: koşu başlayınca 1,5 sn sonra bulmaca (simülatörde zıplamaya bağlı kalmadan).
      bagajRef.current = true;
      setTimeout(() => {
        runOnUI(() => { "worklet"; running.value = 0; if (FART_TRIAL) { fartPuffs.value = []; fartOn.value = 0; } })();
        setBagaj(true);
      }, 1500);
    }
    sonPatladiRef.current = false;
    setThought(null);
    setSpeech(null);
    catWoken.value = -1;
    neighborLook.value = -1;
    if (REHBER_ON) {
      rehberId.value = -1; rehberEski.value = -1; cancelAnimation(rehberHop); rehberHop.value = 1;
      kediHak.value = 1; kediUyku.value = 0; cancelAnimation(kediTut); kediTut.value = 1; kediBorcRef.current = false; kediUykuSayRef.current = 0;
      // Koşu başında kedi ilk hedefinde beklesin (yeni kuleler üretildikten sonra).
      setTimeout(() => rehberYerlesRef.current(), 400);
    }
    SAKIN_TOHUM.value = (Math.random() * 2147483647) | 0; // her oyunda başka sakinler (CESIT-SAKIN 14:03 videosu)
    ILK_KEDI.value = MAHALLE_ON && catsRef.current.length === 0 && !raceRef.current ? 1 : 0; // 5. kulede ara ödül: ilk kedi
    ara5Ref.current = false;
    tamSeriRef.current = 0; // tam isabet ses merdiveni her oyunda baştan
    kivamRef.current = false;
    tamIlkRef.current = false;
    if (KURUKAFA_ON && IKSIR_ON) runOnUI(iksirDevam)();
    kGone.value = [];
    cancelAnimation(tepki);
    tepki.value = 0;
    cancelAnimation(tepkiP);
    tepkiP.value = 1;
    if (HAREKET_ON) {
      cancelAnimation(sallan); sallan.value = 0; cancelAnimation(kabar); kabar.value = 0;
      cancelAnimation(ucusEsne); ucusEsne.value = 0; ucusAci.value = 0;
      kenar.value = 0; kenarSal.value = 0; sendeleSV.value = 0;
      kusursuzSeriRef.current = 0; ohbeSayRef.current = 0; rekorKutlandiRef.current = false;
      rekorFlashRef.current = false; setRekorFlash(false);
      if (ARKADAS_BAYRAK_ON) rakipDevrik.value = rakipSecRef.current.map(() => false);
    }
    dusus.value = 0;
    // OSURUK DUMANI (2026-11-23 video 14:39): uçarken düşüp oyun bitince bulutlar hafızada kalıyor, kare döngüsü durduğu
    // için yaşları donuyor ve yeni oyunda havada asılı kalıyordu. Yeni oyunda tüm duman durumu sıfırlanır.
    if (FART_TRIAL) {
      fartOn.value = 0;
      fartPuffs.value = [];
      fartIdx.value = 0;
      fartLastEmit.value = -1e9;
      fartLaunchAt.value = -1;
      fartCut.value = 0;
      fartNow.value = 0;
      if (SFX_ON) stopFart();
    }
    kPool.value = [];
    // Hanım bildirimi yeni koşuya geçerken de süresini doldurur (video: hızlı "Bir daha" onu hiç göstermiyordu).
    runNewCardsRef.current = [];
    setRunNewCards([]);
    setAlbumOpen(false);
    skyStep.value = Math.max(START_SKY, realSkyRef.current);
    setStopBanner(null);
    setBridgeStrip(null);
    setArrivalCard(null);
    if (KURUKAFA_ON) {
      skullVis.value = 0; skullTaken.value = -1; skullOwner.value = -1; effectK.value = 1; effectLeft.value = 0;
      setSkullHud(null);
    }
    if (PIJAMA_ON) {
      cancelAnimation(doorOp); cancelAnimation(doorOpen); cancelAnimation(charOp); cancelAnimation(pajama); cancelAnimation(doorLock); cancelAnimation(walkX); cancelAnimation(walkY);
      if (KIS_ON) winterWear.value = seasonRef.current === "kis" ? 1 : 0;
      if (YAGMUR_ON) rainWear.value = rainingRef.current ? 1 : 0;
      setOzelMevsim(mevsimSec());
      pajama.value = 0; doorOp.value = 0; doorOpen.value = 0; charOp.value = 1; doorLock.value = 0; walkX.value = 0; walkY.value = 0;
    }
    scoreRef.current = 0;
    setScore(0);
    setLastJump(null);
    oyunNoRef.current += 1;
    setGameOver(false);
    setCadiSupurge(null); cadiAtildi.current = false;
    setGolge(null);
    if (goBekleTimer.current) clearTimeout(goBekleTimer.current);
    setGoBekle(false);
    if (BULUT_ON) {
      if (bulutTimer.current) { clearTimeout(bulutTimer.current); bulutTimer.current = null; }
      yildirimSayRef.current = 0; setYildirimSay(0); setSimsek(null); dikenKalanRef.current = 0;
      if (bulutTimer2.current) { clearTimeout(bulutTimer2.current); bulutTimer2.current = null; }
      vurSayRef.current = 0; setVurSay(0);
      runOnUI(() => { "worklet"; yId.value = -1; yT.value = 0; diken.value = 0; komur.value = 0; duman.value = 0; izOp.value = 0; silkT.value = 0; })();
    }
    setFallMsg(null);
    setMenuOpen(false);
    setPerfectVisible(false);
    if (MARTI_ON) martiIzin.value = (YARIS_ON && raceRef.current && !raceRef.current.ended) || (MEYDAN_ON && challengeRef.current) ? 0 : 1;
    if (YARIS_ON && raceRef.current && !raceRef.current.ended) {
      const ca = raceRef.current.canli;
      if (ca && ca.respawnAt > 0) lastTowerRef.current = ca.respawnAt;
      initWorld(raceRef.current.seed, ca ? ca.respawnAt : 0);
      if (ca) canliPerde.value = withDelay(60, withTiming(0, { duration: 260 }));
    } else if (MEYDAN_ON && challengeRef.current) {
      initWorld(challengeRef.current.seed);
    } else if (DAILY_MAP && modeRef.current === "daily") {
      // Gün değiştiyse günlük kayıt sıfırlanır; harita o günün tohumuyla kurulur.
      const key = todayKey();
      if (dailyRef.current.date !== key) {
        dailyRef.current = { date: key, best: 0, farthest: 0 };
        bestRef.current = 0;
        setBest(0);
        farthestRef.current = 0;
        recordFlagId.value = 0;
      }
      initWorld(dailySeed(key));
    } else {
      initWorld();
    }
  }, [initWorld]);

  restartRef.current = restart;

  // HAYALET YARIŞ: başlat / hayaleti ilerlet / bitir.
  const startRace = useCallback((opts: { seed?: number; ghost?: RaceData | null; oppName?: string; matchID?: string; canli?: boolean; online?: boolean }) => {
    cancelAnimation(canliPerde); canliPerde.value = 0;
    challengeRef.current = null;
    setChallenge(null);
    if (respawnTimer.current) clearTimeout(respawnTimer.current);
    const seed = opts.seed !== undefined ? opts.seed >>> 0 : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
    raceRef.current = {
      seed, startedAt: Date.now(), pausedAt: 0, pausedTotal: 0, ended: false, waiting: false,
      far: 0, best: 0, runs: 0, log: [], ghost: opts.ghost ?? null, oppName: opts.oppName ?? "", matchID: opts.matchID,
      // Test rakibi yalnız "Test rakibi (tek telefon)" seçilince (geliştirme paketi); online yarışta rakip GKMatch'ten gelir.
      canli: opts.canli ? { d: canliYeni(), rivalLog: [], bot: opts.online ? null : testRakipYeni(seed ^ 0x5bd1e995), respawnAt: 0, ag: !!opts.online } : undefined,
    };
    const agS = agRef.current;
    if (opts.online && agS && raceRef.current.canli) {
      agS.hakem = agS.host ? hakemYeni(raceRef.current.canli.d) : null;
      agS.sonS = 0; agS.dusus = 0; agS.dogusBekle = 0;
    }
    cKedi.value = opts.canli ? KIMSE : -2;
    if (CANLI_OTO && opts.canli) setTimeout(() => canliOtoRef.current(), 1800);
    ghostRef.current = { idx: 0, tower: TEST_START_TOWER, far: 0, falling: false };
    cancelAnimation(gProg);
    gMode.value = 0;
    gFromId.value = TEST_START_TOWER;
    gFromR.value = 0.5;
    gProg.value = 0;
    gOn.value = opts.canli ? 2 : opts.ghost ? 1 : 0;
    raceLive.value = 1;
    setRaceResult(null);
    setRaceOn(true);
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restart]);

  const advanceGhost = useCallback(() => {
    const rc = raceRef.current;
    if (!rc || rc.ended || (!rc.ghost && !rc.canli)) return;
    const ca = rc.canli;
    // CANLI YARIŞ: test rakibi olay üretir; rakip olayları sabit gecikmeyle oynatılır.
    if (ca && ca.bot) testRakipAdim(ca.bot, raceElapsed(rc), ca.rivalLog, ca.d.ben, ca.d.kedi === BEN);
    const log = ca ? ca.rivalLog : rc.ghost!.log;
    const g = ghostRef.current;
    const now = raceElapsed(rc) - (ca ? CANLI_GECIKME_MS : 0);
    const fall = () => {
      g.falling = true;
      gMode.value = 2;
      gProg.value = 0;
      gProg.value = withTiming(1, { duration: 900, easing: Easing.in(Easing.quad) });
    };
    while (g.idx + 3 < log.length && log[g.idx] <= now) {
      const t = log[g.idx], k = log[g.idx + 1], tw = log[g.idx + 2], r = log[g.idx + 3] / 1000;
      const n = g.idx + 4 + 3 < log.length ? g.idx + 4 : -1;
      if (ca && k === EV_LAUNCH && n < 0) break; // canlı akış: sıçramanın sonu (iniş/düşüş) gelmeden oynatma
      if (k === EV_LAUNCH) {
        const nk = n >= 0 ? log[n + 1] : -1;
        const nt = n >= 0 ? log[n] : t + 600;
        if (nk === EV_FALL) {
          fall();
        } else {
          if (nk === EV_LAND) { gToId.value = log[n + 2]; gToR.value = log[n + 3] / 1000; }
          else { gToId.value = gFromId.value; gToR.value = gFromR.value; } // aynı kulede küçük sıçrama
          gMode.value = 1;
          gProg.value = 0;
          gProg.value = withTiming(1, { duration: Math.max(120, Math.min(nk === EV_LAND ? 2500 : 450, nt - t)), easing: Easing.linear });
        }
      } else if (k === EV_LAND) {
        cancelAnimation(gProg);
        if (gMode.value === 1) { gInis.value = 1; gInis.value = withTiming(0, { duration: 220 }); }
        gFromId.value = tw;
        gFromR.value = r;
        gMode.value = 0;
        gProg.value = 0;
        g.falling = false;
        g.tower = tw;
        g.far = Math.max(g.far, tw);
        if (ca && !ca.ag) canliOlayRef.current(RAKIP, "inis", tw, r); // online: kurallar mesaj gelince uygulanır
      } else if (k === EV_FALL) {
        if (!g.falling) fall();
        if (ca && !ca.ag) canliOlayRef.current(RAKIP, "dusus", tw, 0);
      } else if (k === EV_RESPAWN) {
        // Eski hayalet kayıtlarında kule = TEST_START_TOWER; canlı yarışta doğuş kulesi olayda gelir.
        cancelAnimation(gProg);
        gFromId.value = tw;
        gFromR.value = 0.5;
        gMode.value = 0;
        gProg.value = 0;
        g.falling = false;
        g.tower = tw;
        if (ca && !ca.ag) canliOlayRef.current(RAKIP, "dogus", tw, 0.5);
      }
      g.idx += 4;
      if (rc.ended) break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const endRace = useCallback(() => {
    const rc = raceRef.current;
    if (!rc || rc.ended) return;
    rc.ended = true;
    if (respawnTimer.current) clearTimeout(respawnTimer.current);
    cancelAnimation(canliPerde); canliPerde.value = 0;
    runOnUI(() => {
      "worklet";
      running.value = 0;
      raceLive.value = 0;
    })();
    if (!rc.waiting) {
      // süre bittiğinde süren koşu da sayılır
      rc.far = Math.max(rc.far, lastTowerRef.current);
      rc.best = Math.max(rc.best, scoreRef.current);
      rc.runs += 1;
    }
    cancelAnimation(gProg);
    gOn.value = 0;
    const me: RaceSummary = { far: rc.far, best: rc.best, runs: rc.runs };
    const opp: RaceSummary | null = rc.ghost ? { far: rc.ghost.far, best: rc.ghost.best, runs: rc.ghost.runs } : null;
    const race = encodeRace(me, rc.log);
    if (rc.matchID && opp) {
      GameCenter.finishChallengeRace(rc.matchID, me.far, gcNameRef.current, race, compareRace(me, opp));
    }
    setStopBanner(null);
    setBridgeStrip(null);
    setArrivalCard(null);
    setCadiSupurge(null); cadiAtildi.current = false; // yarışta gameOver olmaz; küre sonuç kartını örtmesin
    if (KURUKAFA_ON) setSkullHud(null);
    if (SFX_ON && FART_TRIAL) stopFart();
    if (SFX_ON) playSfx("record");
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setRaceOn(false);
    setRaceResult({ me, opp, oppName: rc.oppName, seed: rc.seed, race });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // CANLI YARIŞ: 25. kuleye ilk inen kazanır; sonuç kartı kedinin kimde kaldığını söyler (puan/Jeton yok).
  const endCanli = useCallback((ayrildi = false) => {
    const rc = raceRef.current;
    if (!rc || rc.ended || !rc.canli) return;
    rc.ended = true;
    if (rc.canli.ag) {
      // Son mesaj gider, kısa süre sonra bağlantı kapanır (yeni oturum açıldıysa dokunulmaz).
      const ag = agRef.current;
      if (ag) {
        ag.asama = "bitti";
        if (ag.kopukTimer) { clearTimeout(ag.kopukTimer); ag.kopukTimer = null; }
        if (!ayrildi) agGonderRef.current({ k: "B", n: "bitti" });
        setTimeout(() => { if (agRef.current === ag) agKapatRef.current(); }, 2000);
      }
    }
    if (respawnTimer.current) clearTimeout(respawnTimer.current);
    runOnUI(() => {
      "worklet";
      running.value = 0;
      raceLive.value = 0;
    })();
    cancelAnimation(gProg);
    gOn.value = 0;
    cKedi.value = -2;
    const d = rc.canli.d;
    setStopBanner(null);
    setBridgeStrip(null);
    setArrivalCard(null);
    setCadiSupurge(null); cadiAtildi.current = false; // yarışta gameOver olmaz; küre sonuç kartını örtmesin
    if (KURUKAFA_ON) setSkullHud(null);
    if (SFX_ON && FART_TRIAL) stopFart();
    if (SFX_ON) playSfx("record");
    if (Platform.OS !== "web") Haptics.notificationAsync(d.kazanan === BEN ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {});
    setRaceOn(false);
    const test = !!rc.canli.bot;
    // Skor: gerçek rakip (Game Center kimliği) ya da yalnız geliştirmede test rakibi; yarım kalan yarış sayılmaz.
    const agS = rc.canli.ag ? agRef.current : null;
    const skorId = agS ? agS.rakipId : test && CANLI_TEST_RAKIP_IZIN ? "test" : "";
    if (SKOR_ON && skorId && !ayrildi && d.bitti && d.kazanan !== KIMSE) {
      skorRef.current = skorEkle(skorRef.current, skorId, test ? "TEST RAKİBİ" : rc.oppName || "Rakip", d.kazanan === BEN, Date.now());
      setSkorTablo(skorRef.current);
      storage.setItem(SKOR_KEY, JSON.stringify(skorRef.current));
    }
    setRaceResult({
      me: { far: d.ben, best: scoreRef.current, runs: rc.runs }, opp: null, oppName: test ? "TEST RAKİBİ" : rc.oppName, seed: rc.seed, race: "",
      canli: { kazanan: ayrildi ? KIMSE : d.kazanan, ben: d.ben, rakip: rc.canli.ag ? d.rakip : ghostRef.current.tower, kedi: d.kedi, test, ayrildi, skorId },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const kediToast = useCallback((kim: Kim, olay: KediOlay) => {
    if (!CANLI_KEDI_ON) return;
    if (olay === "aldi") showToast(kim === BEN ? "🐈 Kedi seninle geliyor!" : "🐈 Kediyi rakip kaptı");
    else if (olay === "caldi") showToast(kim === BEN ? "🐟 Kıl payı! Kediyi geri aldın" : "🐟 Rakip kıl payı indi, kedi ona geçti");
    else if (olay === "gecti") showToast(kim === BEN ? "🐈 Düştün, kedi rakibe geçti" : "🐈 Rakip düştü, kedi sana geçti");
  }, [showToast]);
  const canliOlay = useCallback((kim: 0 | 1, tur: "inis" | "dusus" | "dogus", kule: number, oran: number) => {
    const rc = raceRef.current;
    const ca = rc?.canli;
    if (!rc || rc.ended || !ca) return 0;
    let sonuc = 0;
    let olay: KediOlay = null;
    const ag = ca.ag ? agRef.current : null;
    if (ag && ag.host && ag.hakem) {
      // HAKEM: iki oyuncunun olayını da kurallara uygular, sonucu DURUM olarak yayar.
      const r = hakemAdim(ag.hakem, kim, tur === "inis" ? EV_LAND : tur === "dusus" ? EV_FALL : EV_RESPAWN, kule, oran);
      olay = r.olay;
      sonuc = r.dogus;
      if (r.durum) agGonderRef.current(r.durum);
    } else {
      // Test rakibi ya da misafirin yerel tahmini (misafirde kedi/kazanan/doğuş sonra hakemden gelir).
      if (tur === "inis") olay = canliInis(ca.d, kim, kule, oran);
      else if (tur === "dusus") { const r = canliDusus(ca.d, kim); sonuc = r.kule; olay = r.olay; }
      else canliDogus(ca.d, kim, kule);
      if (ag && kim === BEN && tur === "dusus") { ag.dusus += 1; ag.dogusBekle = Date.now(); }
    }
    cKedi.value = ca.d.kedi;
    if (CANLI_OTO && kim === BEN && tur !== "dusus") setTimeout(() => canliOtoRef.current(), tur === "dogus" ? 1500 : 900);
    const misafir = !!ag && !ag.host;
    if (!misafir) kediToast(kim, olay);
    if (ca.d.bitti) {
      if (misafir) {
        // Misafir: kazananı hakem söyler; 1,5 sn içinde cevap gelmezse yerel sonuçla biter.
        setTimeout(() => { const r2 = raceRef.current; if (r2 && !r2.ended && r2.canli === ca) endCanli(); }, AG_HAKEM_BEKLE_MS);
      } else setTimeout(() => endCanli(), kim === BEN ? 500 : 0);
    }
    return sonuc;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kediToast, endCanli]);
  canliOlayRef.current = canliOlay;

  const closeRace = useCallback(() => {
    raceRef.current = null;
    setRaceResult(null);
    restart();
  }, [restart]);

  // Kullanıcı: "2 dakikalık oyundan çıkmak istediğimde çıkış yapamıyorum" -> yarıştan çık (sonuç gönderilmez).
  const quitRace = useCallback(() => {
    const rc = raceRef.current;
    // CANLI YARIŞ: rakibe "vazgeçti" gider, bağlantı kısa süre sonra kapanır.
    const agQ = rc?.canli?.ag && !rc.ended ? agRef.current : null;
    if (agQ) {
      agGonderRef.current({ k: "B", n: "vazgecti" });
      agQ.asama = "bitti";
      setTimeout(() => { if (agRef.current === agQ) agKapatRef.current(); }, 500);
    }
    if (rc) rc.ended = true;
    if (respawnTimer.current) clearTimeout(respawnTimer.current);
    runOnUI(() => {
      "worklet";
      raceLive.value = 0;
    })();
    cancelAnimation(gProg);
    gOn.value = 0;
    cKedi.value = -2;
    setStopBanner(null);
    setBridgeStrip(null);
    setArrivalCard(null);
    if (KURUKAFA_ON) setSkullHud(null);
    if (SFX_ON && FART_TRIAL) stopFart();
    setRaceOn(false);
    closeRace();
    setMenuOpen(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closeRace]);

  const askQuitRace = useCallback(() => {
    const rc = raceRef.current;
    if (!rc || rc.ended) return;
    const online = !!rc.canli?.ag;
    // Soru açıkken saat durur; "Devam et" ile kaldığı yerden sürer. Canlı yarışta rakip sürdüğü için saat durmaz.
    if (!online && !rc.pausedAt) rc.pausedAt = Date.now();
    const resume = () => {
      const r = raceRef.current;
      if (r && r.pausedAt) { r.pausedTotal += Date.now() - r.pausedAt; r.pausedAt = 0; }
    };
    Alert.alert(
      "Yarıştan çıkılsın mı?",
      online ? "Canlı yarış biter, rakibine \"ayrıldı\" görünür." : rc.matchID ? "Yarış yarıda kalır, arkadaşına sonuç gitmez." : "Bu yarış sayılmaz.",
      [
        { text: "Devam et", style: "cancel", onPress: resume },
        { text: "Çık", style: "destructive", onPress: quitRace },
      ],
      { cancelable: true, onDismiss: resume },
    );
  }, [quitRace]);

  // ---- CANLI YARIŞ 2. aşama: Game Center maç oturumu (lobi, el sıkışma, geri sayım, hakem, kopma) ----
  agGonderRef.current = (m: Mesaj) => { if (agRef.current) GameCenter.sendData(mesajYaz(m), true); };
  /** Yalnız JS tarafını temizler (native bağlantıya dokunmaz). */
  const agTemizle = () => {
    const ag = agRef.current;
    if (!ag) return;
    if (ag.kopukTimer) clearTimeout(ag.kopukTimer);
    if (ag.helloTimer) clearInterval(ag.helloTimer);
    if (ag.geriTimer) clearInterval(ag.geriTimer);
    agRef.current = null;
    geriSayimRef.current = false;
  };
  agKapatRef.current = () => {
    const vardi = !!agRef.current;
    agTemizle();
    if (vardi) GameCenter.disconnect();
  };
  /** Yarış başlamadan biten oturum: lobi kapanır, kısa mesaj, tek kişilik menüye dönülür. */
  const agBitirLobi = (mesaj: string) => {
    agKapatRef.current();
    aramaNoRef.current++;
    if (aramaTimer.current) { clearInterval(aramaTimer.current); aramaTimer.current = null; }
    setCanliLobi(null);
    showToast(mesaj);
    setMenuOpen(true);
  };
  const KISITLI_NOT = "Bu cihazda çok oyunculu oyun kısıtlı (Ayarlar > Ekran Süresi).";
  const canliAra = async (mode: "invite" | "auto") => {
    let p = gcPlayer;
    if (!p?.authenticated) {
      setCanliLobi({ asama: "secim", kalan: 0, not: "Game Center'a bağlanılıyor…" });
      p = await GameCenter.authenticateSureli();
      if (p.authenticated) setGcPlayer(p);
    }
    if (!p.authenticated) { setCanliLobi({ asama: "secim", kalan: 0, not: "Canlı yarış için Game Center'a giriş yap (Ayarlar > Game Center)." }); return; }
    if (GameCenter.multiplayerRestricted()) { setCanliLobi({ asama: "secim", kalan: 0, not: KISITLI_NOT }); return; }
    agTemizle(); // eski oturum; native taraf yeni aramada eski maçı kendisi bırakır
    agOnBellek.current = [];
    const no = ++aramaNoRef.current;
    if (aramaTimer.current) { clearInterval(aramaTimer.current); aramaTimer.current = null; }
    if (mode === "auto") {
      const bitis = Date.now() + AG_ARAMA_MS;
      setCanliLobi({ asama: "araniyor", kalan: Math.ceil(AG_ARAMA_MS / 1000) });
      aramaTimer.current = setInterval(() => {
        if (aramaNoRef.current !== no) return;
        const kalan = Math.max(0, Math.ceil((bitis - Date.now()) / 1000));
        setCanliLobi((l) => (l && l.asama === "araniyor" && l.kalan !== kalan ? { ...l, kalan } : l));
      }, 250);
    }
    const r = await GameCenter.findMatch(mode, AG_ARAMA_MS);
    if (aramaNoRef.current !== no) { if (r.status === "found") GameCenter.disconnect(); return; }
    if (aramaTimer.current) { clearInterval(aramaTimer.current); aramaTimer.current = null; }
    if (r.status === "found") { eslesmeKur(r); return; }
    if (r.status === "timeout") { agBitirLobi("Rakip bulunamadı"); return; }
    if (r.status === "cancelled") { setCanliLobi({ asama: "secim", kalan: 0 }); return; }
    setCanliLobi({ asama: "secim", kalan: 0, not: r.message === "not_signed_in" ? "Canlı yarış için Game Center'a giriş yap." : `Eşleşme açılamadı${r.message ? `: ${r.message}` : ""}` });
  };
  const canliVazgec = () => {
    const l = canliLobi;
    if (l?.asama === "araniyor") { GameCenter.cancelFind(); return; } // findMatch "cancelled" döner → seçim ekranı
    if (l?.asama === "baglaniyor") {
      agGonderRef.current({ k: "B", n: "vazgecti" });
      const ag = agRef.current;
      agTemizle();
      setTimeout(() => { if (!agRef.current && ag) GameCenter.disconnect(); }, 400);
      setCanliLobi({ asama: "secim", kalan: 0 });
      return;
    }
    aramaNoRef.current++;
    setCanliLobi(null);
  };
  const eslesmeKur = (r: GameCenter.RealMatchResult) => {
    const localId = r.localId ?? "";
    const rakip = (r.players ?? []).find((x) => x.id && x.id !== localId);
    if (!localId || !rakip) { GameCenter.disconnect(); setCanliLobi({ asama: "secim", kalan: 0, not: "Rakip bilgisi alınamadı, tekrar dene." }); return; }
    agTemizle();
    const ag: CanliAgOturum = {
      localId, rakipId: rakip.id, rakipAd: rakip.name || "Rakip", host: hakemMi(localId, rakip.id), asama: "hello",
      helloGeldi: false, startGitti: false, bekleyenEv: [], hakem: null, sonS: 0, dusus: 0, dogusBekle: 0,
      kopukTimer: null, helloTimer: null, geriTimer: null, basladi: Date.now(),
    };
    agRef.current = ag;
    setCanliLobi({ asama: "baglaniyor", kalan: 0, rakip: ag.rakipAd });
    // HELLO her saniye yinelenir (karşı taraf oturumunu biraz geç kurmuş olabilir); hakem HELLO aldıysa PING de atar.
    const hello = () => {
      if (agRef.current !== ag || ag.asama !== "hello") { if (ag.helloTimer) clearInterval(ag.helloTimer); ag.helloTimer = null; return; }
      if (Date.now() - ag.basladi > 12_000) { agBitirLobi("Rakibe bağlanılamadı"); return; }
      agGonderRef.current({ k: "H", v: AG_SURUM, ad: gcNameRef.current });
      if (ag.host && ag.helloGeldi) agGonderRef.current({ k: "P", t: Date.now() });
    };
    hello();
    ag.helloTimer = setInterval(hello, 1000);
    const eski = agOnBellek.current.splice(0);
    for (const x of eski) if (Date.now() - x.t < 15_000) agMesajRef.current(x.e);
  };
  const geriSayimBasla = (ms: number, tohum: number) => {
    const ag = agRef.current;
    if (!ag) return;
    ag.asama = "geri";
    if (ag.helloTimer) { clearInterval(ag.helloTimer); ag.helloTimer = null; }
    geriSayimRef.current = true;
    const bitis = Date.now() + ms;
    setCanliLobi({ asama: "geri", kalan: Math.ceil(ms / 1000), rakip: ag.rakipAd });
    ag.geriTimer = setInterval(() => {
      if (agRef.current !== ag) { if (ag.geriTimer) clearInterval(ag.geriTimer); ag.geriTimer = null; return; }
      const kalan = bitis - Date.now();
      if (kalan > 0) {
        const sn = Math.ceil(kalan / 1000);
        setCanliLobi((l) => (l && l.asama === "geri" && l.kalan !== sn ? { ...l, kalan: sn } : l));
        return;
      }
      if (ag.geriTimer) clearInterval(ag.geriTimer);
      ag.geriTimer = null;
      geriSayimRef.current = false;
      setCanliLobi(null);
      ag.asama = "yaris";
      startRace({ canli: true, online: true, seed: tohum >>> 0, oppName: ag.rakipAd });
      for (const e of ag.bekleyenEv.splice(0)) rakipEv(e);
    }, 50);
  };
  /** Rakibin olayı: görüntü için gecikmeli akışa eklenir, kurallar hemen uygulanır (hakemde yetkili). */
  const rakipEv = (e: [number, number, number, number]) => {
    const rc = raceRef.current;
    const ca = rc?.canli;
    if (!rc || rc.ended || !ca || !ca.ag) return;
    const [t, k, tw, r] = e;
    const son = ca.rivalLog.length >= 4 ? ca.rivalLog[ca.rivalLog.length - 4] : 0;
    ca.rivalLog.push(Math.max(t, son), k, tw, r); // zaman sırası korunur
    if (k === EV_LAND) canliOlayRef.current(RAKIP, "inis", tw, r / 1000);
    else if (k === EV_FALL) canliOlayRef.current(RAKIP, "dusus", tw, 0);
    else if (k === EV_RESPAWN) canliOlayRef.current(RAKIP, "dogus", tw, 0.5);
  };
  /** Misafir: hakemin kararı (kedi sahibi, kazanan, kendi doğuş kulesi). */
  const hakemDurumu = (m: MsgDurum) => {
    const rc = raceRef.current;
    const ca = rc?.canli;
    const ag = agRef.current;
    if (!rc || rc.ended || !ca || !ca.ag || !ag) return;
    const r = misafirUygula(ca.d, m, ag.sonS, ag.dusus);
    if (!r) return;
    ag.sonS = m.s;
    cKedi.value = ca.d.kedi;
    if (r.dogus !== null && ag.dogusBekle) { ca.respawnAt = r.dogus; ag.dogusBekle = 0; }
    if (r.olay) kediToast(r.olay.kim, r.olay.olay);
    if (r.bitti) setTimeout(() => endCanli(), ca.d.kazanan === BEN ? 300 : 0);
  };
  const rakipAyrildi = () => {
    const ag = agRef.current;
    if (!ag) return;
    if (ag.asama === "yaris") {
      const rc = raceRef.current;
      agKapatRef.current();
      if (rc && !rc.ended && rc.canli?.ag) { showToast("Rakip ayrıldı"); endCanli(true); }
      return;
    }
    if (ag.asama === "bitti") { agKapatRef.current(); return; }
    agBitirLobi("Rakip ayrıldı");
  };
  const agMesajRef = useRef<(e: GameCenter.MatchDataEvent) => void>(() => {});
  agMesajRef.current = (e: GameCenter.MatchDataEvent) => {
    const ag = agRef.current;
    if (!ag) {
      // Oturum henüz kurulmadı (karşı taraf daha hızlı): kısa süre saklanır.
      const b = agOnBellek.current;
      b.push({ t: Date.now(), e });
      if (b.length > 30) b.shift();
      return;
    }
    if (!e || e.from !== ag.rakipId) return;
    const m = mesajCoz(e.data);
    if (!m) return; // bozuk / aralık dışı veri yok sayılır
    switch (m.k) {
      case "H":
        if (m.v !== AG_SURUM) { agBitirLobi("Rakibin oyun sürümü farklı. İki telefonda da son TestFlight sürümü olmalı."); return; }
        if (m.ad) {
          ag.rakipAd = m.ad;
          if (ag.asama === "hello") setCanliLobi((l) => (l && l.asama === "baglaniyor" ? { ...l, rakip: m.ad } : l));
        }
        if (!ag.helloGeldi) {
          ag.helloGeldi = true;
          if (ag.host && ag.asama === "hello") agGonderRef.current({ k: "P", t: Date.now() });
        }
        return;
      case "P":
        if (!ag.host) agGonderRef.current({ k: "Q", t: m.t });
        return;
      case "Q": {
        if (!ag.host || ag.asama !== "hello" || ag.startGitti) return;
        ag.startGitti = true;
        const tohum = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
        agGonderRef.current({ k: "S", tohum, ms: misafirGeriSayim(Date.now() - m.t) });
        geriSayimBasla(AG_GERI_SAYIM_MS, tohum);
        return;
      }
      case "S":
        if (ag.host || ag.asama !== "hello") return;
        geriSayimBasla(m.ms, m.tohum);
        return;
      case "E":
        if (ag.asama === "geri" || ag.asama === "hello") { if (ag.bekleyenEv.length < 200) ag.bekleyenEv.push(m.e); return; }
        if (ag.asama === "yaris") rakipEv(m.e);
        return;
      case "D":
        if (!ag.host && ag.asama === "yaris") hakemDurumu(m);
        return;
      case "B":
        if (m.n === "vazgecti") rakipAyrildi();
        return;
    }
  };
  const agOyuncuRef = useRef<(e: GameCenter.PlayerStateEvent) => void>(() => {});
  agOyuncuRef.current = (e: GameCenter.PlayerStateEvent) => {
    const ag = agRef.current;
    if (!ag || !e || e.id !== ag.rakipId) return;
    if (e.state === "disconnected") {
      // 5 sn içinde dönmezse "Rakip ayrıldı" (Apple bu sürede yeniden bağlamayı dener).
      if (!ag.kopukTimer) ag.kopukTimer = setTimeout(() => { if (agRef.current === ag) { ag.kopukTimer = null; rakipAyrildi(); } }, AG_KOPMA_MS);
    } else if (e.state === "connected" && ag.kopukTimer) {
      clearTimeout(ag.kopukTimer);
      ag.kopukTimer = null;
    }
  };
  // Arkadaşın davetini kabul edince (Apple ekranı) kurulan maç.
  const agDavetRef = useRef<(r: GameCenter.RealMatchResult) => void>(() => {});
  agDavetRef.current = (r: GameCenter.RealMatchResult) => {
    if (!r || r.status !== "found") return;
    aramaNoRef.current++;
    if (aramaTimer.current) { clearInterval(aramaTimer.current); aramaTimer.current = null; }
    const rc = raceRef.current;
    if (rc && !rc.ended && rc.canli?.ag) { agTemizle(); quitRace(); }
    eslesmeKur(r);
  };
  // Uygulama arka plana geçince canlı yarış/arama biter (bağlantı kesilir).
  const agArkaPlanRef = useRef<() => void>(() => {});
  agArkaPlanRef.current = () => {
    if (canliLobi?.asama === "araniyor") GameCenter.cancelFind();
    const ag = agRef.current;
    if (!ag) return;
    agGonderRef.current({ k: "B", n: "vazgecti" });
    const rc = raceRef.current;
    if (ag.asama === "yaris" && rc && !rc.ended && rc.canli?.ag) {
      agKapatRef.current();
      quitRace();
      showToast("Uygulama arka plana geçti, canlı yarış bitti");
    } else if (ag.asama === "hello" || ag.asama === "geri") {
      agBitirLobi("Canlı yarış iptal: uygulama arka plana geçti");
    } else agKapatRef.current();
  };
  useEffect(() => {
    const a = GameCenter.onRealMatch("onMatchData", (e) => agMesajRef.current(e));
    const b = GameCenter.onRealMatch("onPlayerState", (e) => agOyuncuRef.current(e));
    const c = GameCenter.onRealMatch("onMatchError", () => { const ag = agRef.current; if (ag) agOyuncuRef.current({ id: ag.rakipId, state: "disconnected" }); });
    const d = GameCenter.onRealMatch("onMatchFound", (r) => agDavetRef.current(r));
    return () => { a(); b(); c(); d(); };
  }, []);

  // Uygulama arka plandayken yarış saati durur.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (st) => {
      if (st === "background") agArkaPlanRef.current(); // CANLI YARIŞ: bağlantı kesilir
      const rc = raceRef.current;
      if (!rc || rc.ended) return;
      if (st !== "active") {
        if (!rc.pausedAt) rc.pausedAt = Date.now();
      } else if (rc.pausedAt) {
        rc.pausedTotal += Date.now() - rc.pausedAt;
        rc.pausedAt = 0;
      }
    });
    return () => sub.remove();
  }, []);

  // MEYDAN OKUMA: bu koşunun kodunu paylaş / kod gir / serbest oyuna dön.
  const shareChallenge = useCallback(() => {
    const code = makeCode(seedRef.current, scoreRef.current);
    Share.share({ message: shareText(code, scoreRef.current, gcPlayer?.displayName ?? "") }).catch(() => {});
  }, [gcPlayer]);
  const startChallenge = useCallback(() => {
    const parsed = parseCode(codeText);
    if (!parsed) { setCodeError("Kod okunamadı. Örnek: 1K9Z0QX-37"); return; }
    const c: Challenge = { seed: parsed.seed, target: parsed.target, from: "" };
    challengeRef.current = c;
    setChallenge(c);
    setCodeOpen(false);
    setCodeError("");
    setCodeText("");
    restart();
  }, [codeText, restart]);
  const playIncoming = useCallback((c: GameCenter.FriendChallenge) => {
    const ghost = YARIS_ON ? decodeRace(c.race) : null;
    if (ghost) {
      setIncoming((list) => list.filter((x) => x.matchID !== c.matchID));
      startRace({ seed: c.seed >>> 0, ghost, oppName: c.from, matchID: c.matchID });
      return;
    }
    const ch: Challenge = { seed: c.seed >>> 0, target: c.score, from: c.from, matchID: c.matchID };
    challengeRef.current = ch;
    setChallenge(ch);
    setIncoming((list) => list.filter((x) => x.matchID !== c.matchID));
    restart();
  }, [restart, startRace]);
  // Kullanıcı: "meydan okumada direk arkadaş listesi açılmalı" -> kendi arkadaş listemiz.
  const askChallenge = useCallback(async () => {
    setFriendSheet(true);
    setFriendsMsg("Arkadaşların yükleniyor…");
    setFriends([]);
    let p = gcPlayer;
    if (!p?.authenticated) { p = await GameCenter.authenticateSureli(); if (p.authenticated) setGcPlayer(p); }
    if (!p.authenticated) { setFriendsMsg("Arkadaşlarını görmek için Game Center'a gir."); return; }
    const r = await GameCenter.loadFriends(LEADERBOARD_ID);
    if (r.status !== "ok") { setFriendsMsg(r.status === "error" ? "Arkadaş listesi açılamadı. Ayarlar'dan Game Center arkadaş izni verilmiş mi?" : "Arkadaş listesi açılamadı."); return; }
    setFriends(r.friends);
    setFriendsMsg(r.friends.length ? null : "Game Center'da henüz arkadaşın yok. Kodu paylaşarak meydan okuyabilirsin.");
  }, [gcPlayer]);
  const sendToFriend = useCallback(async (f: GameCenter.GameCenterFriend) => {
    setSendingTo(f.id);
    const rr = sheetMode === "race" ? raceResult : null;
    const r = rr
      ? await GameCenter.challengePlayer(f.id, rr.seed, rr.me.far, gcNameRef.current, rr.race)
      : await GameCenter.challengePlayer(f.id, seedRef.current, scoreRef.current, gcNameRef.current);
    setSendingTo(null);
    if (r.status === "sent") { setFriendSheet(false); showToast(rr ? `🏁 ${f.alias || f.name} kişisine meydan okundu!` : `${f.alias || f.name} kişisine meydan okundu!`); }
    else showToast("Gönderilemedi: " + (r.message ?? ""));
  }, [showToast, sheetMode, raceResult]);

  // MEYDAN OKUMA = 2 DK YARIŞ (2026-11-18, kullanıcı: "2 dakkalık oyunu kaldırıp meydan okumanın içine yerleştirelim").
  // Meydan oku: 2 dakikalık sefer başlar; bitince "Arkadaşına gönder" ile arkadaş senin hayaletinle yarışır.
  const startMeydan = useCallback(() => {
    startRace({});
    showToast("Meydan okuma: 2 dakikada en uzak kuleye git, sonra arkadaşına gönder!");
  }, [startRace, showToast]);

  const leaveChallenge = useCallback(() => {
    challengeRef.current = null;
    setChallenge(null);
    restart();
  }, [restart]);

  const switchMode = useCallback((next: "free" | "daily") => {
    modeRef.current = next;
    setMode(next);
    if (next === "daily") {
      const key = todayKey();
      if (dailyRef.current.date !== key) dailyRef.current = { date: key, best: 0, farthest: 0 };
      bestRef.current = dailyRef.current.best;
      setBest(dailyRef.current.best);
      farthestRef.current = dailyRef.current.farthest;
      recordFlagId.value = dailyRef.current.farthest;
    } else {
      bestRef.current = freeBestRef.current;
      setBest(freeBestRef.current);
      farthestRef.current = freeFarthestRef.current;
      recordFlagId.value = freeFarthestRef.current;
    }
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restart]);

  // ------------------------------------------------------------------------
  // Raw responder events avoid Pressability's 130ms minimum press duration.
  // Use native event timestamps so JS/UI queue delays do not add jump power.
  // ------------------------------------------------------------------------
  const botPlanlaRef = useRef<() => void>(() => {});
  const botPlanlaCagir = useCallback(() => botPlanlaRef.current(), []);
  // Basış başlangıcı: parmak (onPressIn) ve TEST BOTU aynı yolu kullanır. true = şarj başladı.
  const sarjBasla = (startedAt: number) => {
    "worklet";
    // 2026-09-22 device-rejection fix (item C): unconditional, before the
    // early-return below -- guarantees ANY touch-down clears a stuck DEV
    // pose freeze (see the poseOverride declaration above), even one from
    // a no-op tap while not IDLE.
    poseOverride.value = -1;
    if (running.value !== 1 || phase.value !== PHASE.IDLE) return false;
    if (doorLock.value === 1) return false; // PİJAMA ANI: kapı animasyonu sürerken şarj başlamaz
    touchStartedAt.value = startedAt;
    if (HAREKET_ON) { cancelAnimation(sallan); sallan.value = 0; cancelAnimation(kabar); kabar.value = 0; }
    charge.value = 0;
    firstChargeFrameSeen.value = 0;
    jacketOpen.value = withSpring(0, { damping: 19, stiffness: 220, mass: 0.7 });
    jacketPopped.value = 0;
    puffAge.value = 1;
    phase.value = PHASE.CHARGING;
    if (SFX_ON) runOnJS(playSfx)("charge");
    return true;
  };
  const onPressIn = useCallback((event: GestureResponderEvent) => {
    if (geriSayimRef.current) return; // CANLI YARIŞ: 3-2-1 sırasında dokunuş yok sayılır
    const timestamp = event.nativeEvent.timestamp;
    runOnUI((startedAt: number) => {
      "worklet";
      if (TEST_BOT_ON && botDurum.value !== 0) return; // bot oynarken parmak karışmaz
      sarjBasla(startedAt);
    })(timestamp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // mode: 0 normal, 1 tam kıvam, 2 dayanamadı (zorla). Hem parmak kalkınca hem
  // pencere dolunca kare döngüsünden çağrılır.
  // KARLI AMCA: kar yağarken beklerken birikir, yağmıyorsa erir; soğukta burun kızarır, arada nefes buharı.
  const umbModeNow = ISTANBUL_ON ? umbrellaMode(shownWeather) : 0;
  useEffect(() => {
    umbMode.value = umbModeNow;
    umbVis.value = umbModeNow > 0 ? 1 : 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [umbModeNow]);
  // GEÇİCİ (SEMSIYE_TEST): beklerken kapalı -> açık -> yarı ters -> tam ters döngüsü, ekran görüntüsü için.
  useEffect(() => {
    if (!SEMSIYE_TEST) return;
    let k = 0;
    const id = setInterval(() => {
      k = (k + 1) % 4;
      runOnUI((step: number) => {
        "worklet";
        if (phase.value !== PHASE.IDLE) return;
        umbOpen.value = step === 0 ? 0 : 1;
        umbFlip.value = step === 3 ? 1 : step === 2 ? 0.45 : 0;
      })(k);
    }, 2500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const snowingNow = KIS_ON && ISTANBUL_ON && shownWeather?.kind === "kar";
  const coldNow = KIS_ON && (season === "kis" || snowingNow);
  // KEDİ ÜŞÜYOR (2026-11-24, kullanıcı: "kediler ile ilgili işler yapılmamış ... tutarsızlıklar olmasın"): kış
  // görselinde fark az kaldı -> kar/karsız kışta kısa titreme nöbetleri ve burnundan nefes buharı (yalnız görsel).
  const kediUsur = MAHALLE_ON && (roofWx === "kar" || (roofWx !== "yagmur" && cepheHal === "kis"));
  const kediTitre = useSharedValue(0);
  const kediNefes = useSharedValue(0);
  useEffect(() => {
    cancelAnimation(kediTitre); cancelAnimation(kediNefes);
    kediTitre.value = 0; kediNefes.value = 0;
    if (!kediUsur) return;
    const t = (v: number) => withTiming(v, { duration: 60 });
    kediTitre.value = withRepeat(withSequence(t(1), t(-1), t(1), t(-1), t(1), t(-1), t(0), withTiming(0, { duration: 1700 })), -1, false);
    kediNefes.value = withRepeat(withSequence(withTiming(1, { duration: 1100, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 0 }), withTiming(0, { duration: 1500 })), -1, false);
  }, [kediUsur]);
  useEffect(() => {
    if (!KIS_ON) return;
    snowingSV.value = snowingNow ? 1 : 0;
    coldSV.value = coldNow ? 1 : 0;
    let n = 0;
    const snowingF = snowingNow ? 1 : 0;
    const coldF = coldNow ? 1 : 0;
    // Okuma-yazma UI thread'inde (kalkış/iniş de orada değiştiriyor; JS tarafı okuması bayat kalabiliyor).
    const tickUI = (puff: number) => {
      "worklet";
      const air = phase.value === PHASE.AIRBORNE;
      const s1 = Math.max(0, Math.min(1, snowAmt.value + (snowingF ? (air ? 0 : 0.02) : -0.03)));
      snowAmt.value = s1;
      noseRed.value = Math.max(0, Math.min(1, noseRed.value + (coldF ? 0.02 : -0.04)));
      if (puff && coldF && !air && phase.value !== PHASE.CHARGING) {
        breath.value = 0;
        breath.value = withTiming(1, { duration: 900 });
      }
    };
    const id = setInterval(() => {
      n += 1;
      runOnUI(tickUI)(n % 6 === 0 ? 1 : 0);
    }, 500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snowingNow, coldNow]);

  const doLaunch = (endedAt: number, mode: number) => {
    "worklet";
    if (BULUT_ON && komur.value > 0.01) {
      // KÖMÜR AMCA: kalkışta is silkelenir, renk geri gelir.
      silkX.value = px.value + SOLE_CENTER_OFFSET;
      silkY.value = py.value + PH / 2 - FART_CHAR_H * 0.55;
      silkT.value = 0;
      silkT.value = withTiming(1, { duration: 700 });
      komur.value = withTiming(0, { duration: 180 });
    }
    if (KIS_ON) {
      // Silkelenme: biriken karın çoğu kalkışta dökülür, taneler arkada savrulur; soğuksa "hıh!" buharı.
      if (snowAmt.value > 0.08) {
        shedAmt.value = snowAmt.value;
        shedX.value = px.value + SOLE_CENTER_OFFSET;
        shedY.value = py.value + PH / 2 - FART_CHAR_H * 0.92;
        shed.value = 0;
        shed.value = withTiming(1, { duration: 800 });
      }
      snowAmt.value = snowAmt.value * 0.35;
      if (coldSV.value > 0) { breath.value = 0; breath.value = withTiming(1, { duration: 700 }); }
    }
    {
      const heldSeconds = Math.max(0, endedAt - touchStartedAt.value) / 1000;
      const c = mode === 2 ? 1 : Math.min(1, heldSeconds / CONFIG.maxChargeDuration);
      const launch = jumpVelocity(c, W);
      // Diagnostic snapshot (see CLAUDE_CHARGE_TIMING_RESULT.md): charge.value
      // BEFORE it is reset below is what the player was actually looking at
      // this instant; pressToFirstFrameMs is how long press-processing took
      // to reach the frame loop's first CHARGING tick.
      const lastVisualCharge = charge.value;
      const pressToFirstFrameMs = firstChargeFrameSeen.value === 1 ? firstChargeFrameTs.value - touchStartedAt.value : -1;
      if (__DEV__) runOnJS(reportJump)(heldSeconds * 1000, c, launch.vx, launch.vy, W, lastLandedId.value, lastVisualCharge, pressToFirstFrameMs);
      vx.value = launch.vx;
      vy.value = launch.vy;
      if (SEMSIYE_ON) { cancelAnimation(umbOpen); umbOpen.value = 0; umbFlip.value = 0; umbArmed.value = 0; umbV0.value = Math.max(1, Math.abs(launch.vy)); }
      headVelocity.value = -65 - c * 55;
      releasedCharge.value = c;
      if (HAREKET_ON) {
        ucusV0.value = Math.max(1, Math.abs(launch.vy));
        cancelAnimation(sallan); sallan.value = 0;
        cancelAnimation(kabar); kabar.value = 0;
        const g = c > 0.75 ? 1.3 : c < 0.35 ? 0.5 : 1;
        cancelAnimation(ucusEsne);
        ucusEsne.value = withSequence(withTiming(g, { duration: 45, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 95, easing: Easing.inOut(Easing.quad) }));
      }
      dusus.value = 0;
      phase.value = PHASE.AIRBORNE;
      if (KURUKAFA_ON && IKSIR_ON) cancelAnimation(iksirFaz); // renk uçuş boyunca sabit
      charge.value = 0;
      if (SFX_ON) runOnJS(stopSfx)("charge");
      if (FART_TRIAL) {
        fartOn.value = 1;
        fartLaunchAt.value = -1;
        fartSize.value = mode === 2 ? 2.2 : 0.6 + 0.8 * c;
        if (SFX_ON) runOnJS(playFart)(c, mode === 2);
      }
      overT.value = -1;
      if (cadiSV.value === 1) { // Çalı disk hâlinde döner, 0,6 sn'de kapanır (sabit süre: iniş yerini ele vermez)
        caliYanik.value = 0;
        caliAci.value = 1;
        caliAci.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.quad) });
        if (mode === 2) { caliAlev.value = 1; yalnizSV.value = 1; } // aşırı basış: çalı tutuşur, cadı dizlerini karnına çeker
      }
      if (mafyaSV.value === 1 && mode !== 2) { // Para tabancası: basış uzadıkça 3 -> 4 -> 5 banknot havaya fışkırır
        tabN.value = c < 0.35 ? 3 : c < 0.85 ? 4 : 5;
        paraX.value = px.value + SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
        paraY.value = py.value + PH / 2 - FART_CHAR_H * 0.45;
        tabAn.value = 0;
        tabAn.value = withTiming(1, { duration: 900, easing: Easing.linear });
      }
      if (mafyaSV.value === 1 && mode === 2) { // Çanta patlar, paralar arkaya saçılır; patron boş kelepçeyle uçar
        cantaGitti.value = 1;
        yalnizSV.value = 1;
        paraX.value = px.value + SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
        paraY.value = py.value + PH / 2 - FART_CHAR_H * 0.45;
        paraAn.value = 0;
        paraAn.value = withTiming(1, { duration: 1100, easing: Easing.linear }); // dökülme payı (kullanıcı: "çok para dökülsün")
      }
      if (diskoSV.value === 1 && mode === 2) { // peruk kalkışta kafadan ayrılır, Dansçı kel uçar
        perukGitti.value = 1;
        yalnizSV.value = 1;
        perukX.value = px.value + SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
        perukY.value = py.value + PH / 2 - FART_CHAR_H * 0.85;
        perukAn.value = 0;
        perukAn.value = withTiming(1, { duration: 1100, easing: Easing.linear });
      }
      if (papaganSV.value === 1) {
        yalnizSV.value = 1;
        pgTakip.value = 1;
        pgAz.value = 0;
        pgT.value = 0;
        pgYon.value = 1;
        cancelAnimation(pgFaz);
        pgFaz.value = 1;
        pgX.value = px.value + PAPAGAN_OMUZ_DX;
        pgY.value = py.value + PH / 2 - PAPAGAN_OMUZ_Y;
      }
      if (SPLAT_ON && mode === 2 && ozelSV.value === 0) {
        splatX.value = px.value + FART_FEET_DX;
        splatY.value = py.value + PH / 2 - FART_CHAR_H * 0.35;
        splat.value = 0;
        splat.value = withTiming(1, { duration: 750, easing: Easing.out(Easing.quad) });
        if (dirty.value === 0) {
          dirty.value = 1;
          flyT.value = 0;
          flyT.value = withRepeat(withTiming(1, { duration: 1400, easing: Easing.linear }), -1, false);
        }
      }
      if (mode > 0) runOnJS(onSpecialLaunch)(mode);
      if (raceLive.value === 1) runOnJS(onRaceLaunch)();
      // Defense in depth alongside onPressIn above: also clear right at
      // launch, so the pose is guaranteed to track real charge/idle for the
      // jump that is about to play out, regardless of anything set earlier.
      poseOverride.value = -1;
    }
  };

  // PEŞİMDEKİ KEDİ kanıt videosu otomatik pilotu (REHBER_OTO false iken hiç çalışmaz).
  const otoAdimRef = useRef(0);
  const otoUzunRef = useRef(false);
  const otoZipla = useCallback(() => {
    if (!REHBER_OTO) return;
    const list = platforms.value;
    const from = lastLandedId.value;
    const fp = platformById(list, from);
    if (!fp) return;
    // Kanıt sırası: 2 güvenli zıplayış, 3. bilerek kısa (kurtarış), sonra güvenli; borçta kedinin kulesine.
    const adim = otoAdimRef.current;
    otoAdimRef.current += 1;
    const hedef = kediBorcRef.current && rehberId.value > from ? rehberId.value : from + 1;
    // Hak geri geldikten sonraki ilk zıplayış bilerek UZUN ıska (video 16-53 durumu).
    const uzun = !DUKKAN_TEST && adim > 2 && kediHak.value === 1 && !otoUzunRef.current;
    if (uzun) otoUzunRef.current = true;
    const c = adim === 2 && !DUKKAN_TEST ? iskaSarj(list, from, px.value, W, CHARACTER_WIDTH * 0.8) : uzun ? iskaSarj(list, from, px.value, W, CHARACTER_WIDTH * 0.8, true) : ortaSarj(list, from, px.value, hedef, W, CHARACTER_WIDTH * 0.8);
    if (c < 0) return;
    runOnUI((cc: number) => {
      "worklet";
      if (running.value !== 1 || phase.value !== PHASE.IDLE) return;
      touchStartedAt.value = 0;
      charge.value = 0;
      phase.value = PHASE.CHARGING;
      doLaunch(cc * CONFIG.maxChargeDuration * 1000, 0);
    })(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W]);
  otoZiplaRef.current = otoZipla;
  // CANLI YARIŞ kanıt pilotu (CANLI_OTO false iken hiç çalışmaz): sıradaki kuleye zıplar, 8. ve 16. adımda ıskalar.
  const canliOtoSay = useRef(0);
  canliOtoRef.current = () => {
    if (!CANLI_OTO) return;
    const rc = raceRef.current;
    if (!rc || !rc.canli || rc.ended) return;
    const list = platforms.value;
    const from = lastLandedId.value;
    const n = canliOtoSay.current++;
    const c = n === 7 || n === 15 ? iskaSarj(list, from, px.value, W, CHARACTER_WIDTH * 0.8) : ortaSarj(list, from, px.value, from + 1, W, CHARACTER_WIDTH * 0.8);
    if (c < 0) { setTimeout(() => canliOtoRef.current(), 500); return; }
    runOnUI((cc: number) => {
      "worklet";
      if (running.value !== 1 || phase.value !== PHASE.IDLE) return;
      touchStartedAt.value = 0;
      charge.value = 0;
      phase.value = PHASE.CHARGING;
      doLaunch(cc * CONFIG.maxChargeDuration * 1000, 0);
    })(c);
  };
  // Zıplama sesi karaktere göre (sfx.ts setGazKarakter); osuruk yalnız Amca'da.
  const karakterRef = useRef(karakter);
  karakterRef.current = karakter;
  useEffect(() => { const k = KARAKTER_ON && karakter === "korsan"; setGazKarakter(KARAKTER_ON ? karakter : "amca"); papaganSV.value = k ? 1 : 0; mafyaSV.value = KARAKTER_ON && karakter === "mafya" ? 1 : 0; cadiSV.value = KARAKTER_ON && karakter === "cadi" ? 1 : 0; diskoSV.value = KARAKTER_ON && karakter === "disko" ? 1 : 0; ozelSV.value = KARAKTER_ON && karakter !== "amca" ? 1 : 0; }, [karakter]);
  // BULUTLU KULE · YILDIRIM: bulutlu kuleye inişten BULUT_BEKLE_MS sonra şimşek Amca'yı ıskalayıp antene düşer.
  // Yalnız çizim/ses/titreşim: fizik, kamera, puan, rekor, kule üretimi değişmez; giriş hiç kilitlenmez.
  const yildirimCak = (id: number) => {
    bulutTimer.current = null;
    if (running.value !== 1) return;
    const now = Date.now();
    if (now - sonFlasRef.current < BULUT_FLAS_ARA_MS) return; // ışık hassasiyeti: iki flaş arası en az 2 sn
    const p = platformById(platforms.value, id);
    if (!p) return;
    const ustunde = lastLandedId.value === id && (phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING);
    const bodyCx = px.value + SOLE_CENTER_OFFSET;
    sonFlasRef.current = now;
    setSimsek(simsekKur(now, p, ustunde ? bodyCx : -1e9, CHAR_BODY_HALF_W));
    runOnUI((yid: number, dk: number) => {
      "worklet";
      yId.value = yid;
      yT.value = 0;
      yT.value = withTiming(1, { duration: BULUT_SAHNE_MS, easing: Easing.linear });
      if (dk) diken.value = withTiming(1, { duration: 90 });
    })(id, ustunde ? 1 : 0);
    if (SFX_ON) playSfx("y_catirti");
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid).catch(() => {});
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}), 120);
    }
    if (ustunde) {
      yildirimSayRef.current += 1;
      dikenKalanRef.current = BULUT_DIKEN_ZIPLAMA;
      if (SFX_ON) setTimeout(() => (KARAKTER_ON && karakterRef.current !== "amca" ? playFart(0) : playSfx("y_pit")), 250); // yıldırım "pıt"ı; Amca dışında karakterin kısa zıplama sesi
    }
    // Gök gürültüsü kuyruğu; oyuncu şarj ediyorsa çalmaz (şarj sesi maskelenmesin).
    if (SFX_ON) setTimeout(() => { if (phase.value !== PHASE.CHARGING && running.value === 1) playSfx("y_gurultu"); }, 500);
  };
  // KÖMÜR AMCA (2026-12-10): bulutlu kulede KOMUR_VUR_MS boyunca kalan Amca'ya ikinci şimşek doğrudan iner.
  // Oyun bitmez, puan/fizik değişmez; Amca kömür rengine döner, ilk zıplayışta is silkelenir.
  const yildirimVur = (id: number) => {
    bulutTimer2.current = null;
    if (running.value !== 1 || bulutAktif.value !== 1) return;
    const now = Date.now();
    if (now - sonFlasRef.current < BULUT_FLAS_ARA_MS) return;
    const ustunde = lastLandedId.value === id && (phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING);
    if (!ustunde) { yildirimCak(id); return; }
    bulutTimer.current = null;
    const p = platformById(platforms.value, id);
    if (!p) return;
    const bodyCx = px.value + SOLE_CENTER_OFFSET;
    const basY = py.value + PH / 2 - FART_CHAR_H * 0.95;
    sonFlasRef.current = now;
    setSimsek(simsekVur(now, p, bodyCx, basY));
    runOnUI((yid: number, x: number, zemin: number) => {
      "worklet";
      yId.value = yid;
      yT.value = 0;
      yT.value = withTiming(1, { duration: BULUT_SAHNE_MS, easing: Easing.linear });
      diken.value = withTiming(1, { duration: 90 });
      komurAt.value = bulutSaat.value;
      komur.value = withDelay(40, withTiming(1, { duration: 60 }));
      duman.value = withDelay(300, withTiming(1, { duration: 400 }));
      izX.value = x; izY.value = zemin;
      izOp.value = withDelay(60, withTiming(0.55, { duration: 120 }));
    })(id, bodyCx, p.topY);
    vurSayRef.current += 1;
    dikenKalanRef.current = BULUT_DIKEN_ZIPLAMA;
    if (SFX_ON) {
      playSfx("y_catirti");
      setTimeout(() => playSfx("y_ciz"), 120);
      setTimeout(() => { if (komur.value > 0.5) playSfx("y_ohu"); }, 760);
      setTimeout(() => { if (phase.value !== PHASE.CHARGING && running.value === 1) playSfx("y_gurultu"); }, 600);
    }
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid).catch(() => {}), 110);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}), 760);
    }
  };
  const bulutOtoSay = useRef(0);
  const bulutOtoIska = useRef(false);
  const bulutOtoZipla = () => {
    if (!BULUT_OTO) return;
    const list = platforms.value;
    const from = lastLandedId.value;
    // 4. bulutlu kuleden sonraki zıplayış bilerek ıska: bitiş kartındaki gri satırın kanıtı.
    const iska = bulutOtoIska.current;
    bulutOtoIska.current = false;
    // ATLA sınaması (EXPO_PUBLIC_BULUT_ATLA=1): sıradaki kule bulutluysa pilot onu atlar (altından geçiş kanıtı).
    let hedef = from + 1;
    if (process.env.EXPO_PUBLIC_BULUT_ATLA === "1" && bulutluMu(from + 1) && ortaSarj(list, from, px.value, from + 2, W, CHARACTER_WIDTH * 0.8) >= 0) hedef = from + 2;
    const c = iska ? iskaSarj(list, from, px.value, W, CHARACTER_WIDTH * 0.8) : ortaSarj(list, from, px.value, hedef, W, CHARACTER_WIDTH * 0.8);
    if (c < 0) return;
    runOnUI((cc: number) => {
      "worklet";
      if (running.value !== 1 || phase.value !== PHASE.IDLE) return;
      touchStartedAt.value = 0;
      charge.value = 0;
      phase.value = PHASE.CHARGING;
      doLaunch(cc * CONFIG.maxChargeDuration * 1000, 0);
    })(c);
  };
  // TEST BOTU planı: sıradaki kuleye inen şarj aralığının ortası (oyunun kendi fiziği) + normal dağılımlı sapma.
  const botOyunlar = useRef<BotOyun[]>([]);
  const botKosu = useRef({ zipla: 0, sapmaTop: 0, sinir: false, son: null as null | { from: number; hedef: number } });
  botPlanlaRef.current = () => {
    if (!TEST_BOT_ON) return;
    const k = botKosu.current;
    const list = platforms.value;
    const from = lastLandedId.value;
    if (k.son) console.log(`[BOT] sonuc hedef=${k.son.hedef} indi=${from} ${from === k.son.hedef ? "tamam" : from === k.son.from ? "ayni-kule" : "baska-kule"} skor=${scoreRef.current}`);
    const sinir = k.zipla >= TEST_BOT_SINIR;
    if (sinir) k.sinir = true;
    const kenarSira = TEST_BOT_KENAR > 0 && (k.zipla + 1) % TEST_BOT_KENAR === 0 ? Math.floor((k.zipla + 1) / TEST_BOT_KENAR) : 0;
    const secim = kenarSira ? (kenarSira % 2 ? 1 : 0) : 0.5;
    const c = sinir ? iskaSarj(list, from, px.value, W, CHARACTER_WIDTH * 0.8) : ortaSarj(list, from, px.value, from + 1, W, CHARACTER_WIDTH * 0.8, secim);
    if (c < 0) {
      console.log(`[BOT] plan-yok from=${from}`);
      k.son = null;
      runOnUI(() => { "worklet"; botDurum.value = 0; })();
      return;
    }
    const ideal = c * CONFIG.maxChargeDuration * 1000;
    const sd = TEST_BOT_SAPMALAR[Math.floor(botOyunlar.current.length / TEST_BOT_OYUN)] ?? 0;
    const sapma = sinir || kenarSira ? 0 : normalSapma(sd);
    const asiri = TEST_BOT_ASIRI > 0 && !sinir && (k.zipla + 1) % TEST_BOT_ASIRI === 0;
    const basis = asiri ? 3000 : Math.max(16, ideal + sapma); // 3 sn: aşırı basış kendiliğinden fırlatır
    k.zipla += 1;
    k.sapmaTop += Math.abs(basis - ideal);
    k.son = { from, hedef: from + 1 };
    console.log(`[BOT] ${sinir ? "bilerek-iska" : asiri ? "asiri" : "zipla"}#${k.zipla} from=${from} hedef=${from + 1} ideal=${ideal.toFixed(0)}ms sapma=${sapma.toFixed(0)}ms basis=${basis.toFixed(0)}ms`);
    runOnUI((h: number) => { "worklet"; botHold.value = h; botDurum.value = 1; })(basis);
  };
  useEffect(() => {
    if (!TEST_BOT_ON || !assetsReady || !menuOpen || gameOver || botOyunlar.current.length >= TEST_BOT_OYUN * TEST_BOT_SAPMALAR.length) return;
    const t = setTimeout(() => setMenuOpen(false), 2500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetsReady, menuOpen, gameOver]);
  useEffect(() => {
    if (!TEST_BOT_ON || !gameOver) return;
    runOnUI(() => { "worklet"; botDurum.value = 0; })();
    const k = botKosu.current;
    if (k.son) console.log(`[BOT] sonuc hedef=${k.son.hedef} dustu skor=${scoreRef.current}`);
    const o: BotOyun = { skor: scoreRef.current, zipla: k.zipla, dustu: !k.sinir, sapmaOrt: k.zipla ? k.sapmaTop / k.zipla : 0, sinir: k.sinir };
    botOyunlar.current.push(o);
    const n = botOyunlar.current.length;
    console.log(`[BOT] oyun#${n} sapma=${TEST_BOT_SAPMALAR[Math.floor((n - 1) / TEST_BOT_OYUN)]}ms skor=${o.skor} zipla=${o.zipla} ort_sapma=${o.sapmaOrt.toFixed(0)}ms${o.sinir ? " sinira-ulasti" : ""}`);
    botKosu.current = { zipla: 0, sapmaTop: 0, sinir: false, son: null };
    if (n % TEST_BOT_OYUN === 0) { // bir sapma değerinin oyunları bitti: özet
      const i = n / TEST_BOT_OYUN - 1;
      console.log(botOzet(botOyunlar.current.slice(i * TEST_BOT_OYUN, n), TEST_BOT_SAPMALAR[i]));
    }
    if (n >= TEST_BOT_OYUN * TEST_BOT_SAPMALAR.length) { console.log("[BOT] BITTI"); return; }
    if (TEST_BOT_KARAKTERLER.length) {
      const yeni = TEST_BOT_KARAKTERLER[n % TEST_BOT_KARAKTERLER.length] as Karakter;
      botMevsimN.current = n;
      console.log(`[BOT] karakter=${yeni}${TEST_BOT_MEVSIMLER.length ? ` mevsim=${TEST_BOT_MEVSIMLER[n % TEST_BOT_MEVSIMLER.length]}` : ""}`);
      setKarakterState(yeni);
    }
    const t = setTimeout(() => restartRef.current(), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameOver]);
  // Kanıt pilotu ortamları: her 2 bulutlu inişte bir sıradaki hava/gece (weatherTest, sceneTest yalnız gösterim).
  const BULUT_OTO_ORTAM: [number, number][] = [[-1, 0], [0, 0], [1, 0], [-1, 1], [8, 0]];
  bulutInisRef.current = (id: number) => {
    bulutAktif.value = raceRef.current || challengeRef.current ? 0 : 1;
    if (bulutAktif.value !== 1) return;
    if (bulutTimer2.current) { clearTimeout(bulutTimer2.current); bulutTimer2.current = null; }
    if (dikenKalanRef.current > 0) {
      dikenKalanRef.current -= 1;
      if (dikenKalanRef.current === 0) { diken.value = withTiming(0, { duration: 250 }); duman.value = withTiming(0, { duration: 600 }); }
    }
    // İlk bulut görününce uygulama açılışı başına bir kez kısa bant (mevcut kural bandı).
    if (!bulutBantRef.current && (bulutluMu(id + 1) || bulutluMu(id + 2))) {
      bulutBantRef.current = true;
      setTimeout(() => showKural("Bulutlu çatı!", ""), 450);
    }
    const bulutlu = bulutluMu(id);
    // BULUT ALTINDAN GEÇİŞ (2026-12-10, kullanıcı: "Bulutun altından geçince"): Amca bulutlu kuleyi atlayıp
    // ilerideki bir kuleye inerse, atlanan bulut yine çakar ve antene düşer (ıska; kömür yalnız kulede oyalanınca).
    const onceki = bulutOncekiRef.current;
    bulutOncekiRef.current = id;
    if (!bulutlu && onceki >= 0 && id > onceki + 1) {
      const bi = bulutSira(onceki + 1);
      if (bi < BULUT_IDLERI.length && BULUT_IDLERI[bi] < id) {
        const cid = BULUT_IDLERI[bi];
        if (bulutTimer.current) clearTimeout(bulutTimer.current);
        bulutTimer.current = setTimeout(() => yildirimCak(cid), 140);
      }
    }
    if (bulutlu) {
      if (bulutTimer.current) clearTimeout(bulutTimer.current);
      // KÖMÜR KOLAY (2026-12-10, kullanıcı: "ikinci buluta ulaşamadığım için kömür halini göremedim"):
      // bulutlu kuleye inişte ilk şimşek doğrudan Amca'ya çarpar; o ana dek zıpladıysa antene düşer (ıska).
      bulutTimer.current = setTimeout(() => yildirimVur(id), BULUT_BEKLE_MS);
    }
    if (BULUT_OTO) {
      // 3. bulutlu kulede pilot şimşekten ÖNCE zıplar (afet sürerken zıplama sınaması); diğerlerinde sahneyi bekler.
      let gecikme = 1300;
      if (bulutlu) {
        const n = bulutOtoSay.current++;
        gecikme = n === 2 ? 350 : n === 1 ? 4300 : 2700; // KÖMÜR: 2. bulutta pilot oyalanır (doğrudan çarpma kanıtı)
        if (n === 3) bulutOtoIska.current = true;
        const ortam = BULUT_OTO_ORTAM[Math.floor((n + 1) / 2) % BULUT_OTO_ORTAM.length];
        if (n % 2 === 1) setTimeout(() => { setWeatherTest(ortam[0]); setSceneTest(ortam[1]); }, 2900);
      }
      setTimeout(bulutOtoZipla, gecikme);
    }
  };
  useEffect(() => {
    if (!BULUT_OTO || !assetsReady || !menuOpen || gameOver) return;
    const t = setTimeout(() => { setMenuOpen(false); havaBekliyorRef.current = true; setTimeout(() => rehberYerlesRef.current(), 300); setTimeout(bulutOtoZipla, 1800); }, 3500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetsReady, menuOpen, gameOver]);
  useEffect(() => {
    // Bilerek ıskadan sonra pilot durur: bitiş kartı (gri yıldırım satırı) ekranda kalsın.
    if (!BULUT_OTO || !gameOver || bulutOtoSay.current >= 4) return;
    const t = setTimeout(() => { restartRef.current(); setTimeout(bulutOtoZipla, 1800); }, 3200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameOver]);
  rehberYerlesRef.current = () => {
    if (!REHBER_ON || raceRef.current || rehberId.value >= 0) return;
    if (KARAKTER_ON && karakterRef.current !== "amca") return; // 2026-12-13 kullanıcı: "kedi sadece amcada kalsın"
    const list = platforms.value;
    const sid = lastLandedId.value;
    const sp = platformById(list, sid);
    if (!sp) return;
    // TUTTUM!: kedi koşu başında amcanın kulesinin arka ucunda oturur.
    rehberEski.value = sid; rehberId.value = sid; rehberHop.value = 1;
    if (REHBER_OTO) { otoAdimRef.current = 0; setTimeout(() => otoZiplaRef.current(), 1500); }
  };
  const onPressOut = useCallback((event: GestureResponderEvent) => {
    const timestamp = event.nativeEvent.timestamp;
    runOnUI((endedAt: number) => {
      "worklet";
      if (running.value !== 1 || phase.value !== PHASE.CHARGING) return;
      let mode = 0;
      if (OVERCHARGE) {
        const k = (endedAt - touchStartedAt.value - CONFIG.maxChargeDuration * 1000) / OVER_WINDOW_MS;
        if (k >= SWEET_FROM && k < 1) mode = 1;
      }
      doLaunch(endedAt, mode);
    })(timestamp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, reportJump, onSpecialLaunch]);

  const cancelCharge = useCallback(() => {
    runOnUI(() => {
      "worklet";
      if (phase.value !== PHASE.CHARGING) return;
      phase.value = PHASE.IDLE;
      overT.value = -1;
      if (SFX_ON) runOnJS(stopSfx)("charge");
      charge.value = 0;
      releasedCharge.value = 0;
      visualCharge.value = 0;
      poseOverride.value = -1;
      jacketOpen.value = withSpring(0, { damping: 19, stiffness: 220, mass: 0.7 });
      jacketPopped.value = 0;
      puffAge.value = 1;
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ------------------------------------------------------------------------
  onLandingRef.current = onLanding;
  // THE GAME LOOP — runs on the UI thread every frame (~60fps).
  // ------------------------------------------------------------------------
  useFrameCallback((frame) => {
    "worklet";
    if (running.value !== 1) return;

    let dt = (frame.timeSincePreviousFrame ?? 16.7) / 1000;
    if (dt > 1 / 30) dt = 1 / 30; // clamp big hitches so physics stays stable
    if (dt <= 0) return;

    if (PERF_PROBE) {
      const raw = frame.timeSincePreviousFrame ?? 16.7;
      // close the previous frame: did its airborne list change write any house?
      if (pListPending.value === 1) {
        if (pHouseFrame.value !== pFrames.value) pListNoHouse.value += 1;
        pListPending.value = 0;
      }
      pFrames.value += 1;
      const air = phase.value === PHASE.AIRBORNE;
      if (air) pAirFrames.value += 1;
      if (raw > 25) {
        pHitch.value += 1;
        if (air) pAirHitch.value += 1;
        else if (phase.value === PHASE.IDLE) pHitchIdle.value += 1;
        else if (phase.value === PHASE.CHARGING) pHitchCharge.value += 1;
        else pHitchDead.value += 1;
        if (pFrames.value - pListFrame.value <= 1) pHitchNearList.value += 1;
        if (air) {
          if (pFrames.value - pHouseFrame.value <= 1) {
            const k = pHouseKind.value;
            if (k & 1) pHitchAppear.value += 1;
            else if (k & 2) pHitchGone.value += 1;
            else pHitchMove.value += 1;
          } else if (pFrames.value - pListFrame.value <= 1) pHitchListOnly.value += 1;
          else pHitchNoEvent.value += 1;
        }
      }
      if (raw > 40) pHitchBig.value += 1;
      if (raw > pMaxMs.value) pMaxMs.value = raw;
    }

    if (DEBUG_MODE) {
      const rawMs = frame.timeSincePreviousFrame ?? 16.7;
      frameTimes.value[frameTimeIdx.value % FRAME_HISTORY_LEN] = rawMs;
      frameTimeIdx.value += 1;
      if (rawMs > 25) droppedFrames.value += 1;
    }

    // Visual damped spring, integrated in small steps; never feeds game physics.
    let angle = headTilt.value;
    let angularVelocity = headVelocity.value;
    for (let step = 0; step < 4; step++) {
      const h = dt / 4;
      angularVelocity += (-100 * angle - 8 * angularVelocity) * h;
      angle += angularVelocity * h;
    }
    headTilt.value = Math.max(-12, Math.min(12, angle));
    headVelocity.value = angularVelocity;
    if (HAREKET_ON) {
      const hedef = phase.value === PHASE.AIRBORNE && dusus.value === 0 ? ucusEgim(vy.value, ucusV0.value, releasedCharge.value) : 0;
      ucusAci.value += (hedef - ucusAci.value) * Math.min(1, dt * EGIM_HIZ);
    }
    if (HAREKET_ON) {
      // Kenarda dururken (IDLE) sürekli sallanma; şarj/uçuşta söner.
      const sabit = phase.value === PHASE.IDLE && kenar.value !== 0 && dusus.value === 0;
      const zaman = frame.timestamp / 1000;
      const hedefK = sabit ? kenar.value * (4.5 + 3 * Math.sin(zaman * 4.2)) : 0;
      kenarSal.value += (hedefK - kenarSal.value) * Math.min(1, dt * 10);
      if (phase.value === PHASE.AIRBORNE) { kenar.value = 0; sendeleSV.value = 0; }
      const havada = phase.value === PHASE.AIRBORNE;
      let kd = kolDurumu(havada, phase.value === PHASE.IDLE && inisCok.value < 0.01, dusus.value !== 0, vy.value, ucusV0.value, releasedCharge.value, kenar.value);
      // GECIS-ARA: orta/uzun atıştan inişin ilk ~130 ms'i çizilmiş çökme karesi; sonra şarj kareleriyle doğrulma.
      if (ARA_KARE_ON && phase.value === PHASE.IDLE && dusus.value === 0 && inisCok.value > 0.12 && releasedCharge.value >= 0.2) kd = 9;
      // UCUS-SAYFA: orta/uzun atıştan inişin ilk anı sayfanın 6. karesi (çömelme); sonra şarj kareleriyle doğrulma.
      // VIDEO-1038: devir inisCok 0,25'te → şarj dizisi charge-025'ten (yarım çömelme) doğrulur; eskiden 0,12'de charge-012'ye (neredeyse dik) sıçrıyordu.
      if (SAYFA_ON && phase.value === PHASE.IDLE && dusus.value === 0 && inisCok.value > 0.25 && sonAtis.value >= 0.2) kd = 16;
      // RIG: orta/uzun atışta uçuş ve iniş çökmesi parçalı amcayla (kıyafet/şapka/kirli yoksa; tepki pozu başlayınca biter).
      if (RIG_ON && BEDEN_ON) {
        const kiyafet = Math.max(rainWear.value, winterWear.value, pajama.value, dirty.value, umbVis.value, snowAmt.value, sapkaSV.value);
        const rig = kiyafet <= 0.01 && dusus.value === 0 && releasedCharge.value >= 0.2
          && (havada || (phase.value === PHASE.IDLE && inisCok.value > 0.02 && tepki.value === 0));
        if (rig) kd = 10;
        else if (kd === 10) kd = 0;
        rigGor.value = rig ? 1 : 0;
      }
      kolSure.value += dt;
      // GECIS: uçuş içinde her poz en az POZ_EN_AZ ekranda kalır; iniş/düşüş/kalkış anında beklemez.
      const bekle = havada && kolOnceki.value !== 0 && kd !== 0 && kd !== 10 && dusus.value === 0 && kolSure.value < POZ_EN_AZ;
      if (kd !== kolOnceki.value && !bekle) {
        kolYon.value = kd === 2 || kd === 4 ? 1 : kolOnceki.value === 2 ? -1 : 0.5;
        kolGecis.value = 1;
        // GECIS: yeni çizim eski gövde açısıyla başlar, yüz noktası etrafında kendi açısına döner.
        if (kd === 10 || kolOnceki.value === 10) telafi.value = 0;
        else if (havada && kd !== 0) {
          const t = GOVDE_ACI[kolOnceki.value] - GOVDE_ACI[kd] + telafi.value;
          telafi.value = Math.max(-TELAFI_MAX, Math.min(TELAFI_MAX, t));
        }
        kolOnceki.value = kd;
        kolSure.value = 0;
        if (kd === 2) suzulFaz.value = 0;
      }
      kolGecis.value *= Math.exp(-dt * GECIS_SONUM);
      telafi.value *= Math.exp(-dt * TELAFI_SONUM);
      const kc = kolOnceki.value;
      if (kc === 2) suzulFaz.value += dt;
      // GECIS: eğim çarpanı ve süzülme dalgası anında değil, ~70–100 ms'de geçer (gizli açı sıçraması yok).
      araKareSV.value += ((kc >= 3 ? ARA_KARE_EGIM : 1) - araKareSV.value) * Math.min(1, dt * 15);
      suzZarf.value += ((kc === 2 ? 1 : 0) - suzZarf.value) * Math.min(1, dt * 10);
    }
    if (FENER_ON) {
      const sis = fenerAktif(lastLandedId.value) ? 1 : 0;
      fenerOp.value += (sis - fenerOp.value) * Math.min(1, dt * 2.5);
      // KASILMA-2026-12-07: uçlara oturt; 1'in altındaki opaklık iOS'ta her karede ekran dışı çizim açar.
      if (fenerOp.value > 0.995) fenerOp.value = 1; else if (fenerOp.value < 0.005) fenerOp.value = 0;
      const c = phase.value === PHASE.CHARGING ? charge.value : phase.value === PHASE.AIRBORNE ? releasedCharge.value : 0;
      const hedefS = FENER_MIN + (FENER_MAX - FENER_MIN) * Math.max(0, Math.min(1, c));
      // Kızarma hızlı açılır, inince yavaş söner.
      fenerS.value += (hedefS - fenerS.value) * Math.min(1, dt * (hedefS > fenerS.value ? 14 : 2.2));
    }

    fps.value = fps.value * 0.9 + (1 / dt) * 0.1;
    const list = platforms.value;

    // MARTI KAPTI: kayık saati, kayıkta dururken amca kayıkla gider, simit yerleşimi, martıyla taşınma.
    if (MARTI_ON) {
      denizT.value += dt;
      // KAPALIÇARŞI dönüşü: bölümden sonraki ilk kuleye basınca parlama ve sahil.
      if (carsiAktif.value === 1 && denizSon.value >= 0 && lastLandedId.value > denizSon.value) {
        carsiAktif.value = 0;
        flas.value = 1;
        flas.value = withTiming(0, { duration: 650, easing: Easing.out(Easing.quad) });
      }
      if ((phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING) && denizIlk.value >= 0) {
        for (let i = 0; i < list.length; i++) {
          const q = list[i];
          if (q.id === standingPlatformId.value) { if (q.amp) px.value = denizX(q, denizT.value) + ayakOfs.value; break; }
        }
      }
      let sv = 0;
      if (simitAlindi.value === 0 && martiIzin.value === 1 && lastLandedId.value <= MARTI_TETIK_ID) {
        let a: any = null, b: any = null;
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === MARTI_TETIK_ID) a = list[i];
          else if (list[i].id === MARTI_TETIK_ID + 1) b = list[i];
        }
        if (a && b) {
          const sp = skullPoint(a, b, PH / 2, W, SIMIT_LIFT);
          simitX.value = sp.x;
          simitY.value = sp.y;
          sv = 1;
        }
      }
      simitVis.value = sv;
      if (phase.value === PHASE_CARRIED) {
        const u = Math.min(1, (frame.timestamp - tasT0.value) / TASIMA_MS);
        const e = u * u * (3 - 2 * u);
        tasU.value = u;
        px.value = tasX0.value + (tasX1.value - tasX0.value) * e;
        py.value = tasY0.value + (tasY1.value - tasY0.value) * e - TASIMA_YAY * Math.sin(Math.PI * u);
        if (u >= 1) {
          tasU.value = -1;
          px.value = tasX1.value;
          py.value = tasY1.value;
          baseY.value = tasY1.value + PH / 2;
          phase.value = PHASE.IDLE;
          standingPlatformId.value = tasId.value;
          standingPlatformIsChimney.value = false;
          ayakOfs.value = 0;
          lastLandedId.value = tasId.value;
          landPulse.value = withSequence(withTiming(0.6, { duration: 45 }), withTiming(-0.12, { duration: 85 }), withTiming(0, { duration: 100 }));
          runOnJS(PERF_KAYIT_ON ? onLandingOlc : onLanding)(0, 1, tasId.value, 0.5);
        }
      }
    }

    // --- charge ---
    // Recomputed fresh from timestamps every frame instead of accumulating a
    // per-frame delta. This removes drift AND the charge-start boundary
    // question entirely: there is no "which side of press-down does this
    // interval belong to" ambiguity when there is no interval being
    // accumulated in the first place, only a direct elapsed-time readout.
    //
    // frame.timestamp (Reanimated, from CADisplayLink.targetTimestamp * 1000
    // -- see node_modules/react-native-reanimated/apple/reanimated/apple/
    // native/PlatformDepMethodsHolderImpl.mm) and touchStartedAt.value (from
    // event.nativeEvent.timestamp, i.e. UITouch.timestamp * 1000 -- see
    // node_modules/react-native/React/Base/RCTTouchHandler.m) are VERIFIED
    // to share the same clock on iOS: both are CACurrentMediaTime-based
    // seconds converted to ms with the same *1000. Subtracting them directly
    // is therefore safe. (Android uses a different native path and has not
    // been verified the same way.) See CLAUDE_CHARGE_TIMING_RESULT.md.
    if (phase.value === PHASE.CHARGING) {
      if (firstChargeFrameSeen.value === 0) {
        firstChargeFrameSeen.value = 1;
        firstChargeFrameTs.value = frame.timestamp; // diagnostic only, see onPressOut
      }
      const heldMs = frame.timestamp - touchStartedAt.value;
      charge.value = Math.min(1, Math.max(0, heldMs / 1000 / CONFIG.maxChargeDuration));
      if (OVERCHARGE) {
        const k = (heldMs - CONFIG.maxChargeDuration * 1000) / OVER_WINDOW_MS;
        if (k >= 1) doLaunch(frame.timestamp, 2);
        else overT.value = k >= 0 ? k : -1;
      }
    }

    // TEST BOTU: inişten TEST_BOT_BEKLE_MS sonra JS'ten plan ister; plan gelince basar, botHold dolunca bırakır.
    // Bırakış zamanı kare sınırına değil tam botHold'a yazılır (doLaunch endedAt'i kullanır), ms hassasiyeti korunur.
    if (TEST_BOT_ON && running.value === 1) {
      if (phase.value !== PHASE.IDLE) botBosta.value = frame.timestamp;
      if (botDurum.value === 0 && phase.value === PHASE.IDLE && frame.timestamp - botBosta.value > TEST_BOT_BEKLE_MS) {
        botDurum.value = -1; // plan bekleniyor
        runOnJS(botPlanlaCagir)();
      } else if (botDurum.value === 1 && phase.value === PHASE.IDLE) {
        botDurum.value = sarjBasla(frame.timestamp) ? 2 : 0;
      } else if (botDurum.value === 2) {
        if (phase.value !== PHASE.CHARGING) botDurum.value = 0; // aşırı basışta oyun kendisi bıraktı
        else if (frame.timestamp - touchStartedAt.value >= botHold.value) {
          const endedAt = touchStartedAt.value + botHold.value;
          let mode = 0;
          if (OVERCHARGE) {
            const k = (botHold.value - CONFIG.maxChargeDuration * 1000) / OVER_WINDOW_MS;
            if (k >= SWEET_FROM && k < 1) mode = 1;
          }
          doLaunch(endedAt, mode);
          botDurum.value = 0;
        }
      }
    }

    if (puffAge.value < 1) puffAge.value = Math.min(1, puffAge.value + dt);
    // Başka yoldan yere inerse de (taşınma vb.) papağan omza konar.
    if (pgTakip.value === 1 && (phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING)) { pgTakip.value = 0; yalnizSV.value = 0; pgFaz.value = 0; }
    if (cantaGitti.value === 1 && (phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING)) { cantaGitti.value = 0; yalnizSV.value = 0; } // indi: çanta yine kelepçede
    if (perukGitti.value === 1 && (phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING)) { perukGitti.value = 0; yalnizSV.value = 0; } // indi: peruk yine kafada
    if (cadiSV.value === 1) {
      const yerde = phase.value === PHASE.IDLE || phase.value === PHASE.CHARGING;
      if (caliAlev.value === 1 && yerde) { caliAlev.value = 0; caliYanik.value = 1; yalnizSV.value = 0; } // indi: alev söner, çalı yanık kalır
      if (phase.value === PHASE.CHARGING) caliAci.value = charge.value;
      else if (yerde && caliAci.value > 0) { cancelAnimation(caliAci); caliAci.value = 0; } // kuleye değince durur
      const hiz = phase.value === PHASE.CHARGING ? 5 + 25 * charge.value : 28 * caliAci.value; // rad/sn
      caliFaz.value = (caliFaz.value + hiz * dt) % (Math.PI * 2);
      if (hiz === 0 && caliFaz.value !== 0) caliFaz.value = 0; // dururken düz dursun
    }
    if (pgTakip.value === 1) {
      // Çıkışta omuzdan yukarı-geriye kalkar; Korsan inişe geçince (vy > 0) yavaşça omza yaklaşır, inişte konar.
      pgT.value += dt * 1000;
      const hedef = vy.value > 0 ? 0 : 1;
      pgAz.value += (hedef - pgAz.value) * Math.min(1, (hedef ? 8 : 4) * dt);
      const a = pgAz.value;
      pgX.value = px.value + PAPAGAN_OMUZ_DX - FART_CHAR_H * 0.35 * a;
      pgY.value = py.value + PH / 2 - PAPAGAN_OMUZ_Y - FART_CHAR_H * 0.45 * a + Math.sin(pgT.value / 90) * 4 * a;
    }
    if (phase.value === PHASE.CHARGING && charge.value >= 1 && jacketPopped.value === 0) {
      jacketPopped.value = 1;
      puffAge.value = 0;
      jacketOpen.value = withSpring(1, { damping: 15, stiffness: 240, mass: 0.7 });
    }

    // GAZ trial clock: ticks only while a puff can still be on screen.
    if (FART_TRIAL && frame.timestamp - fartLastEmit.value < FART_LIFE + 300) fartNow.value = frame.timestamp;

    // KURUKAFA: ileride alınmamış ilk kurukafayı göster.
    if (KURUKAFA_ON) {
      let found = 0;
      // Kullanıcı 2026-11-22: bir kurukafanın etkisi bitmeden yenisi görünmesin (alınamaz da).
      if (effectLeft.value <= 0) for (let i = 0; i < list.length; i++) {
        const q = list[i];
        if (q.skull && q.id > lastLandedId.value && q.id !== skullTaken.value) {
          skullX.value = q.skull.x;
          skullY.value = q.skull.y;
          skullOwner.value = q.id;
          found = 1;
          break;
        }
      }
      skullVis.value = found;
    }

    // --- airborne physics ---
    if (phase.value === PHASE.AIRBORNE) {
      const prevX = px.value;
      const prevBottom = py.value + PH / 2;
      const flight = advanceFlight(px.value, py.value, vx.value, vy.value, dt, W);
      px.value = flight.x;
      py.value = flight.y;
      vy.value = flight.vy;
      // ŞEMSİYE: düşüşe geçince "pat" diye açılır (hafif yağmurda düşüşün ikinci yarısında); hızlandıkça kumaş ters döner.
      if (SEMSIYE_ON && umbMode.value > 0 && vy.value > 0) {
        const fall = vy.value / umbV0.value; // 0 = tepe, ~1 = kalkış hızına ulaştı
        if (umbArmed.value === 0 && (umbMode.value === 1 || fall > 0.45)) {
          umbArmed.value = 1;
          umbOpen.value = withSequence(withTiming(1.12, { duration: 90 }), withTiming(1, { duration: 60 }));
        }
        if (umbArmed.value === 1) umbFlip.value = Math.max(0, Math.min(1, (fall - 0.45) / 0.9));
      }
      if (FART_TRIAL && fartOn.value === 1 && ozelSV.value === 0) { // gaz bulutu yalnız Amca'da
        const now = frame.timestamp;
        if (fartLaunchAt.value < 0) fartLaunchAt.value = now;
        const gap = now - fartLaunchAt.value < 160 ? 55 : 105;
        if (now - fartLastEmit.value >= gap) {
          fartLastEmit.value = now;
          fartNow.value = now;
          const slot = fartIdx.value % FART_N;
          fartIdx.value = slot + 1;
          const arr = fartPuffs.value.slice();
          const first = now === fartLaunchAt.value;
          arr[slot] = { x: px.value + FART_FEET_DX - FART_BACK, y: py.value + PH / 2 - FART_HIP, b: now, s: fartSize.value * (first ? 1.5 : 1) };
          fartPuffs.value = arr;
        }
      }
      const newBottom = py.value + PH / 2;

      // KURUKAFA: uçarken değerse al (yalnız görüntü/etki; yörünge değişmez).
      if (KURUKAFA_ON && skullVis.value === 1) {
        // Amcanın çizilen gövdesi: ayak çizgisinden FART_CHAR_H yukarı, gövde genişliği kadar.
        const feetY = py.value + PH / 2;
        const bodyCx = px.value + SOLE_CENTER_OFFSET;
        if (skullTouches(skullX.value, skullY.value, SKULL_SIZE * SKULL_HIT_R, bodyCx - CHAR_BODY_HALF_W, feetY - FART_CHAR_H, bodyCx + CHAR_BODY_HALF_W, feetY)) {
          skullTaken.value = skullOwner.value;
          skullVis.value = 0;
          const fx = IKSIR_ON ? iksirEtki(runSeed.value, skullOwner.value, iksirFaz.value < 0.5) : rollSkullEffect(runSeed.value, skullOwner.value);
          effectK.value = fx.k;
          effectLeft.value = fx.jumps;
          runOnJS(onSkull)(fx.k, fx.jumps, IKSIR_ON ? (iksirFaz.value < 0.5 ? 1 : 2) : 0);
        }
      }

      // MARTI KAPTI: simide değince martı kapar; deniz bölümü listenin sonuna eklenir, amca oraya taşınır.
      if (MARTI_ON && simitVis.value === 1) {
        const feetY = py.value + PH / 2;
        const bodyCx = px.value + SOLE_CENTER_OFFSET;
        let last = list[list.length - 1];
        if (last && skullTouches(simitX.value, simitY.value, SIMIT_SIZE * SIMIT_HIT_R, bodyCx - CHAR_BODY_HALF_W, feetY - FART_CHAR_H, bodyCx + CHAR_BODY_HALF_W, feetY)) {
          // Video 13-17: bölüm durak kulesine denk gelince simit sessizce reddediliyordu. Artık önce ana üreticiyle
          // kule eklenir (durak kulesi dahil), bölüm durağın ardından başlar.
          const ek: any[] = [];
          while (!bolumSigar(idCounter.value)) {
            const n = makeNextPlatform(last, idCounter.value);
            idCounter.value += 1;
            ek.push(n);
            last = n;
          }
          const seg = bolumUret(last, idCounter.value, runSeed.value, W);
          idCounter.value += BOLUM_N;
          platforms.value = list.concat(ek, seg);
          denizIlk.value = seg[0].id;
          denizSon.value = seg[seg.length - 1].id;
          let gx1 = seg[0].x;
          let gy = -1e9;
          for (let k = 0; k < KONTEYNER_N; k++) { gx1 = seg[k].x + seg[k].width; if (seg[k].topY > gy) gy = seg[k].topY; }
          if (BOLUM_TEMA === "deniz") {
            govdeX0.value = seg[0].x - 90;
            govdeX1.value = gx1 + 140;
            govdeY.value = gy + 40;
          }
          simitAlindi.value = 1;
          simitVis.value = 0;
          tasT0.value = frame.timestamp;
          tasX0.value = px.value;
          tasY0.value = py.value;
          tasX1.value = seg[0].x + seg[0].width / 2;
          tasY1.value = seg[0].topY - PH / 2;
          tasId.value = seg[0].id;
          tasU.value = 0;
          lastLandedId.value = seg[0].id - 1;
          vx.value = 0;
          vy.value = 0;
          dusus.value = 0;
          if (BOLUM_TEMA === "carsi") {
            // ANİ GEÇİŞ: beyaz parlama, amca Kapalıçarşı'nın ilk tonozunda ayakta; kamera oraya oturur.
            const f = seg[0];
            px.value = f.x + f.width / 2;
            py.value = f.topY - PH / 2;
            baseY.value = f.topY;
            phase.value = PHASE.IDLE;
            standingPlatformId.value = f.id;
            standingPlatformIsChimney.value = false;
            lastLandedId.value = f.id;
            ayakOfs.value = 0;
            tasU.value = -1;
            const camNew = px.value - (CONFIG.cameraStartFraction * W) / CONFIG.cameraZoom;
            camX.value = camNew;
            camXR.value = Math.max(camXR.value, camNew);
            segX0.value = f.x;
            segX1.value = seg[seg.length - 1].x + seg[seg.length - 1].width;
            carsiAktif.value = 1;
            flas.value = 1;
            flas.value = withTiming(0, { duration: 650, easing: Easing.out(Easing.quad) });
            runOnJS(PERF_KAYIT_ON ? onLandingOlc : onLanding)(0, 1, f.id, 0.5);
            runOnJS(showThought)("Burası neresi? Çarşının çatısı!");
          } else {
            phase.value = PHASE_CARRIED;
            runOnJS(showThought)("Bırak simidimi!");
          }
        }
      }

      if (vy.value > 0 && phase.value === PHASE.AIRBORNE) {
        const effList = MARTI_ON && denizIlk.value >= 0 ? hareketliListe(list, denizT.value) : list;
        const landList = KURUKAFA_ON && effectLeft.value > 0 ? scaledPlatforms(effList, effectK.value) : effList;
        const contact = findFootLanding(landList, prevX, px.value, prevBottom, newBottom, CHARACTER_WIDTH * 0.8);
        if (contact) {
          const p = effList[contact.index];
          if (MARTI_ON) ayakOfs.value = contact.x - p.x;
          const cx = contact.x;
          if (HAREKET_ON) {
            // Görünen kenar (Kurukafa ölçekli liste dahil): ayak bu kulede %15'ten az pay bıraktıysa kenarda.
            const lp = landList[contact.index];
            const r = (cx - lp.x) / Math.max(1, lp.width);
            kenar.value = r <= 0.15 ? -1 : r >= 0.85 ? 1 : 0;
          }
          px.value = cx;
          // fair landing
          py.value = p.topY - PH / 2;
          vx.value = 0;
          const carpma = Math.abs(vy.value); // HAREKET: iniş sertliği (yalnız çizim)
          headVelocity.value = Math.min(150, 45 + Math.abs(vy.value) * 0.06);
          vy.value = 0;
          baseY.value = p.topY;
          // Visual-only, unconditional on every successful landing (unlike
          // the score-only lastLandedId gate a few lines below). Anchored to
          // the actual resolved landing x (cx), not the platform's center,
          // so the cloud tracks an off-center landing and wraps the
          // character where they actually stand.
          standingPlatformId.value = p.id;
          standingPlatformIsChimney.value = p.visualType === "chimney";
          jacketOpen.value = withSpring(0, { damping: 19, stiffness: 220, mass: 0.7 });
          sonAtis.value = releasedCharge.value;
          releasedCharge.value = 0;
          phase.value = PHASE.IDLE;
          // GORSEL-017 (2026-09-23): visual-only landing squash. landPulse
          // drives a cosmetic scaleY/scaleX on the character sprite ONLY
          // (see ChargePoses.tsx) -- py.value/vx/vy, the resolved landing
          // point (cx/p.topY above) and the next jump's distance are all
          // already fully committed by this point in the frame, so this
          // cannot feed back into physics. 1 = max compression, negative =
          // the "hafif yukarı toparlanma" (slight upward overshoot) before
          // settling back to 0. Total duration 35+75+80=190ms, inside the
          // requested 150-200ms window.
          // FAZ2 sound: every landing contact says "tak" (also short hops on
          // the same tower, which score nothing and used to be silent).
          if (SFX_ON) runOnJS(playSfx)("land");
          if (FART_TRIAL && fartOn.value === 1) {
            fartOn.value = 0;
            fartCut.value = frame.timestamp;
            if (SFX_ON) runOnJS(stopFart)();
          }
          if (SEMSIYE_ON && umbArmed.value === 1) {
            umbArmed.value = 0;
            umbFlip.value = withTiming(0, { duration: 120 });
            umbOpen.value = withDelay(300, withTiming(0, { duration: 160 }));
          }
          // HAREKET: kısa hopta hafif, uzun düşüşte derin çökme (eskiden hep 1).
          const sert = HAREKET_ON ? Math.max(0.6, Math.min(1.4, 0.6 + 0.8 * carpma / Math.max(1, ucusV0.value))) : 1;
          // GECIS: en derin çömelme ilk temas karesinde (mevcut şarj kareleri), sonra yaylanarak doğrulur.
          if (HAREKET_ON) {
            const cok = sonAtis.value < 0.25 ? 0.25 : sert > 1 ? 0.5 : 0.375; // releasedCharge bu noktada zaten 0 (eskiden hep 0,25 seçiliyordu)
            cancelAnimation(inisCok);
            inisCok.value = cok;
            inisCok.value = withDelay(INIS_TUT, withTiming(0, { duration: INIS_SURE, easing: Easing.out(Easing.quad) }));
            telafi.value = 0;
          }
          if (pgTakip.value === 1) { pgTakip.value = 0; yalnizSV.value = 0; pgFaz.value = 0; } // papağan omza kondu
          landPulse.value = withSequence(
            withTiming(HAREKET_ON ? sert * 0.6 : sert, { duration: HAREKET_ON ? 45 : 35 }),
            withTiming(-0.2 * sert, { duration: HAREKET_ON ? 85 : 75 }),
            withTiming(0, { duration: HAREKET_ON ? 100 : 80 }),
          );
          if (KURUKAFA_ON && IKSIR_ON) iksirDevam();
          const offset = cx - (p.x + p.width / 2);
          lastOffset.value = offset;
          const perfect = Math.abs(offset) <= CONFIG.perfectTolerance ? 1 : 0;
          // Score only the first time we reach a new (higher id) platform.
          if (p.id > lastLandedId.value) {
            const towersCrossed = p.id - lastLandedId.value;
            lastLandedId.value = p.id;
            if (KIS_ON && snowingSV.value > 0) snowAmt.value = Math.min(1, snowAmt.value + 0.06);
            if (FAZ2_DUST) {
              dustX.value = cx;
              dustY.value = p.topY;
              dust.value = 0;
              dust.value = withTiming(1, { duration: 420 });
            }
            if (perfect) {
              burstX.value = cx;
              burstY.value = p.topY;
              burst.value = 0;
              burst.value = withTiming(1, { duration: 620 });
            }
            // PİJAMA ANI: gecenin başladığı ilk iniş (Ortaköy). Yalnız çizim; fizik aynı.
            if (PIJAMA_ON && DURAK_SEFER && pajama.value === 0 && stopsPassed(p.id - towersCrossed) < (PIJAMA_TEST_EARLY ? 1 : NIGHT_STOP) && stopsPassed(p.id) >= (PIJAMA_TEST_EARLY ? 1 : NIGHT_STOP)) {
              // HAYALET YARIŞ: kullanıcı "pijama giymesi değiştirilmemeli, ikisi için de aynı süre geçecek" -> kapı anı yarışta da aynı.
              doorLock.value = 1;
              const doorCx = p.x + p.width / 2; // kapı kulenin ortasında
              const dx = doorCx - px.value;
              doorX.value = doorCx;
              doorBottom.value = p.topY + DOOR_H * DOOR_SINK;
              doorOpen.value = 0;
              const M = DOOR_MS;
              doorOp.value = withSequence(withTiming(1, { duration: M.appear }), withDelay(M.doorOut[0] - M.appear, withTiming(0, { duration: M.doorOut[1] - M.doorOut[0] })));
              doorOpen.value = withDelay(M.open, withTiming(1, { duration: 80 }));
              // 2 adımla kapıya, sonra 2 adımla indiği yere: x kayar, her adımda hafif sıçrama.
              walkX.value = 0;
              walkX.value = withSequence(
                withDelay(M.walkIn[0], withTiming(dx, { duration: M.walkIn[1] - M.walkIn[0], easing: Easing.inOut(Easing.quad) })),
                withDelay(M.walkOut[0] - M.walkIn[1], withTiming(0, { duration: M.walkOut[1] - M.walkOut[0], easing: Easing.inOut(Easing.quad) })),
              );
              const half = (M.walkIn[1] - M.walkIn[0]) / 4;
              const halfOut = (M.walkOut[1] - M.walkOut[0]) / 4;
              walkY.value = 0;
              walkY.value = withSequence(
                withDelay(M.walkIn[0], withTiming(-STEP_LIFT, { duration: half })), withTiming(0, { duration: half }),
                withTiming(-STEP_LIFT, { duration: half }), withTiming(0, { duration: half }),
                withDelay(M.walkOut[0] - M.walkIn[1], withTiming(-STEP_LIFT, { duration: halfOut })), withTiming(0, { duration: halfOut }),
                withTiming(-STEP_LIFT, { duration: halfOut }), withTiming(0, { duration: halfOut }),
              );
              charOp.value = withSequence(
                withDelay(M.charOut[0], withTiming(0, { duration: M.charOut[1] - M.charOut[0] })),
                withDelay(M.charIn[0] - M.charOut[1], withTiming(1, { duration: M.charIn[1] - M.charIn[0] })),
              );
              pajama.value = withDelay(M.swap, withTiming(1, { duration: 0 }));
              runOnJS(ozelPijama)(M.swap);
              if (SPLAT_ON) dirty.value = withDelay(M.swap, withTiming(0, { duration: 0 })); // temiz pijama
              doorLock.value = withDelay(M.unlock, withTiming(0, { duration: 0 }));
            }
            if (KURUKAFA_ON && effectLeft.value > 0) {
              effectLeft.value -= 1;
              if (effectLeft.value === 0) effectK.value = 1;
              runOnJS(onSkullTick)(effectK.value, effectLeft.value);
            }
            // HAREKET: kıl payı kenar → ayak noktası etrafında sönümlü sallanma (ön kenar öne, arka kenar geriye).
            const oran = (cx - p.x) / p.width;
            if (HAREKET_ON && (oran <= 0.12 || oran >= 0.88)) {
              const d = oran >= 0.88 ? SALLAN_DERECE : -SALLAN_DERECE;
              cancelAnimation(sallan);
              sallan.value = withSequence(
                withTiming(d, { duration: 110, easing: Easing.out(Easing.quad) }),
                withTiming(-d * 0.55, { duration: 170, easing: Easing.inOut(Easing.quad) }),
                withTiming(d * 0.22, { duration: 150, easing: Easing.inOut(Easing.quad) }),
                withTiming(0, { duration: 170, easing: Easing.inOut(Easing.quad) }),
              );
            }
            runOnJS(PERF_KAYIT_ON ? onLandingOlc : onLanding)(perfect, towersCrossed, p.id, oran);
          }
        }
      }

      // DÜŞÜŞ (yalnız görüntü): ayak, inişin kullandığı listedeki tüm yüzeylerin altına indiyse düşüş kesin → çırpınma.
      if (DUSUS_ON && phase.value === PHASE.AIRBORNE) {
        if (dusus.value === 0) {
          const el = MARTI_ON && denizIlk.value >= 0 ? hareketliListe(list, denizT.value) : list;
          const ll = KURUKAFA_ON && effectLeft.value > 0 ? scaledPlatforms(el, effectK.value) : el;
          if (dususKesin(vy.value, py.value + PH / 2, ll)) {
            dusus.value = 1; dususAt.value = frame.timestamp;
            // Kullanıcı (2026-12-13): "aşağıya düşerken papağan omzundan ayrılıp uçmaya devam etsin, korsanla beraber düşmesin".
            // Düşüş kareleri papağansız; papağan omuz noktasından ayrılır.
            // Zamanlı animasyon: oyun bitince kare döngüsü durur, papağan yine uçmaya devam eder.
            if (papaganSV.value === 1) {
              const x0 = pgTakip.value === 1 ? pgX.value : px.value + PAPAGAN_OMUZ_DX;
              const y0 = pgTakip.value === 1 ? pgY.value : py.value + PH / 2 - PAPAGAN_OMUZ_Y;
              pgTakip.value = 0;
              pgYon.value = 1;
              pgX.value = x0;
              pgY.value = y0;
              pgT.value = 0;
              pgX.value = withTiming(x0 + W * 2.4, { duration: PAPAGAN_UCUS_MS, easing: Easing.in(Easing.quad) });
              pgY.value = withTiming(y0 - H * 0.6, { duration: PAPAGAN_UCUS_MS, easing: Easing.out(Easing.quad) });
              pgT.value = withTiming(PAPAGAN_UCUS_MS, { duration: PAPAGAN_UCUS_MS, easing: Easing.linear });
              pgFaz.value = 1;
              pgFaz.value = withDelay(PAPAGAN_UCUS_MS - 400, withTiming(0, { duration: 400 })); // ani kaybolmasın, sönsün
            }
            // TUTTUM!: hakkı olan uyanık kedi amcayı, düştüğü yerin hemen GERİSİNDEKİ ekranda görünen kuleye çeker
            // (Şıp ile aynı yerleştirme; fizik/kamera/iniş değişmez). Video 16-53: zıplanan kuleye geri koymak uzun
            // ıskada kamera ileri kaydığı için amcayı ekran dışına atıyordu (kamera geri gitmez). Deniz bölümünde önce Şıp.
            const denizde = MARTI_ON && denizIlk.value >= 0 && lastLandedId.value >= denizIlk.value - 1 && lastLandedId.value < denizSon.value + 1;
            if (REHBER_ON && KEDI_TUTTUM_ON && !denizde && kediHak.value === 1 && kediUyku.value === 0 && rehberId.value >= 0) {
              let kp: any = null;
              for (let i = 0; i < list.length; i++) {
                const q = list[i];
                if (q.deniz || q.x + q.width > px.value) continue;
                if (q.x + q.width * 0.25 < camXR.value + 10) continue; // amcanın konacağı yer ekranda olmalı
                if (!kp || q.x > kp.x) kp = q;
              }
              if (kp) {
                px.value = kp.x + kp.width * 0.25; // kedi ön kenarda tutuyor; amca arkasına çekilir
                py.value = kp.topY - PH / 2;
                vx.value = 0;
                vy.value = 0;
                baseY.value = kp.topY;
                phase.value = PHASE.IDLE;
                dusus.value = 0;
                lastLandedId.value = kp.id;
                standingPlatformId.value = kp.id;
                ayakOfs.value = 0;
                kediHak.value = 0;
                kediUyku.value = 1;
                rehberEski.value = kp.id;
                rehberId.value = kp.id; // kedi kurtarış kulesine geçer (ön kenarda tutar)
                rehberHop.value = 1;
                kediTut.value = 0;
                kediTut.value = withTiming(1, { duration: 1500, easing: Easing.linear });
                runOnJS(kediKurtardi)();
              }
            }
          }
        } else {
          // Cadı (kullanıcı 2026-12-15): önce süpürgenin altında ters asılı, sonra bırakıp baş aşağı çırpınır (2-3).
          const dt = frame.timestamp - dususAt.value;
          const kare = cadiSV.value === 1
            ? (dt < CADI_ASILI_MS ? 1 : 2 + (Math.floor((dt - CADI_ASILI_MS) / DUSUS_KARE_MS) % 2))
            : 1 + (Math.floor(dt / DUSUS_KARE_MS) % 2);
          if (kare === 2 && dusus.value === 1 && cadiSV.value === 1) // eller kaydı: süpürge elinden kalkar
            runOnJS(cadiBirak)((px.value + SOLE_CENTER_OFFSET - camXR.value) * CONFIG.cameraZoom, (py.value - camYR.value) * CONFIG.cameraZoom - 40);
          if (kare !== dusus.value) dusus.value = kare;
        }
      }

      // --- fall -> game over ---
      // End a missed jump after the player has left the VISIBLE fixed-Y
      // camera, not after crossing the now-independent physics camera.
      if ((py.value - camYR.value) * CONFIG.cameraZoom > H + 60) {
        let kurtar: any = null;
        if (MARTI_ON && denizIlk.value >= 0 && lastLandedId.value >= denizIlk.value - 1 && lastLandedId.value < denizSon.value + 1) {
          let sonP: any = null;
          for (let i = 0; i < list.length; i++) {
            if (list[i].id === denizSon.value + 1) kurtar = list[i];
            if (list[i].id === denizSon.value) sonP = list[i];
          }
          // Bölümden sonraki kule henüz üretilmediyse şimdi üret (yalnız sıradaki id ise; ana üreticiyle).
          if (!kurtar && sonP && idCounter.value === denizSon.value + 1 && list[list.length - 1].id === denizSon.value) {
            kurtar = makeNextPlatform(sonP, idCounter.value);
            idCounter.value += 1;
            platforms.value = list.concat([kurtar]);
          }
        }
        if (kurtar) {
          // ŞIP: denizde düşmek cezasız; amca bölümden sonraki ilk kulede belirir (puan yok, koşu sürer).
          px.value = kurtar.x + kurtar.width / 2;
          py.value = kurtar.topY - PH / 2;
          vx.value = 0;
          vy.value = 0;
          baseY.value = kurtar.topY;
          phase.value = PHASE.IDLE;
          dusus.value = 0;
          lastLandedId.value = kurtar.id;
          standingPlatformId.value = kurtar.id;
          ayakOfs.value = 0;
          runOnJS(showThought)("Şıp! Islandık ama devam.");
        } else {
          phase.value = PHASE.DEAD;
          running.value = 0;
          runOnJS(onGameOver)();
        }
      }
    }

    // Charge remains immediate; only recovery after landing is softened.
    if (phase.value === PHASE.CHARGING) visualCharge.value = charge.value;
    else if (phase.value === PHASE.AIRBORNE || phase.value === PHASE.DEAD) visualCharge.value = releasedCharge.value;
    else visualCharge.value *= Math.exp(-18 * dt);

    // --- procedural spawn ahead + cleanup behind (reassign, never mutate) ---
    const s = CONFIG.cameraZoom;
    const viewW = W / s;
    // KAPALIÇARŞI: ışınlanma aynı karede listeyi uzatıp kamerayı ileri alır; eski kopyayla üretim bölümü silerdi.
    let working = platforms.value;
    let changed = false;
    let last = working[working.length - 1];
    // GORSEL-017: fixed panel course has no procedural continuation -- the
    // list built in initWorld IS the whole course, so this spawn-ahead
    // block is skipped entirely (no infinite generation past panel-04).
    if (!USE_FIXED_PANEL_COURSE && last && last.x + last.width < camX.value + viewW + CONFIG.spawnAhead) {
      const add: any[] = [];
      let cur = last;
      while (cur.x + cur.width < camX.value + viewW + CONFIG.spawnAhead) {
        const n = makeNextPlatform(cur, idCounter.value);
        idCounter.value += 1;
        add.push(n);
        cur = n;
      }
      working = working.concat(add);
      changed = true;
    }
    let startIdx = 0;
    while (
      startIdx < working.length - 2 &&
      working[startIdx].x + working[startIdx].width < camX.value - CONFIG.removeBehind
    ) {
      startIdx += 1;
    }
    if (startIdx > 0) {
      working = working.slice(startIdx);
      changed = true;
    }
    if (changed) {
      platforms.value = working;
      if (PERF_PROBE) {
        pListFrame.value = pFrames.value;
        if (phase.value === PHASE.AIRBORNE) { pListAir.value += 1; pListPending.value = 1; }
      }
    }

    // --- camera: dead-zone follow (OYUN_AKISI-002, 2026-09-22) --------------
    // Player is free anywhere left of cameraDeadZoneRight -- camera target
    // simply STAYS at camX.value there (no reaction at all, a true
    // corridor). Only once the player's own screen fraction would exceed
    // that threshold does the target move forward, by exactly enough to
    // hold the player AT the threshold; camX then eases toward that target
    // every frame (never an instant jump, never platform-pool-dependent --
    // no per-frame scan of `platforms` here any more).
    const deadZoneX = px.value - (CONFIG.cameraDeadZoneRight * W) / s;
    const ctx = Math.max(camX.value, deadZoneX);
    camX.value += (ctx - camX.value) * CONFIG.cameraSmoothingX;

    // Spring Ninja keeps the player at 422/1320 = 32% of the screen through
    // sampled flights. Keep X tied to the player rather than predicting a
    // landing and later catching up to it.
    if (phase.value !== PHASE.DEAD) {
      const anchorX = px.value - (CONFIG.cameraStartFraction * W) / s;
      camXR.value = Math.max(camXR.value, anchorX);
    }
    if (FRAME_DIAG) {
      // Screen-space steps this frame: the scenery moves by the render camera,
      // the character by its own world motion minus the camera's (render Y is fixed).
      const raw = frame.timeSincePreviousFrame ?? 16.7;
      const camStep = Math.abs(camXR.value - dPrevCam.value) * s;
      const chXNow = px.value - camXR.value;
      const chXStep = Math.abs(chXNow - dPrevChX.value) * s;
      const chYStep = Math.abs(py.value - dPrevPy.value) * s;
      if (phase.value === PHASE.AIRBORNE) {
        if (raw <= 12) dB12.value += 1;
        else if (raw <= 20) dB20.value += 1;
        else if (raw <= 25) dB25.value += 1;
        else dBOver.value += 1;
        const prev = dPrevStep.value;
        if (prev >= 0 && dPrevRaw.value <= 12 && raw >= 20) dShortLong.value += 1;
        if (prev >= 0 && dEma.value > 1) {
          if (prev < 0.35 * dEma.value && camStep > 1.6 * dEma.value) {
            dHold.value += 1;
            if (dExamples.value.length < DIAG_MAX_EXAMPLES) {
              dExamples.value = dExamples.value.concat([{
                t: Math.round(frame.timestamp), aPrev: Math.round(dPrevRaw.value * 10) / 10, a: Math.round(raw * 10) / 10,
                camPrev: Math.round(prev * 10) / 10, cam: Math.round(camStep * 10) / 10, ema: Math.round(dEma.value * 10) / 10,
                chX: Math.round(chXStep * 10) / 10, chY: Math.round(chYStep * 10) / 10,
              }]);
            }
          }
        }
        dEma.value = dEma.value === 0 ? camStep : dEma.value * 0.9 + camStep * 0.1;
        dPrevStep.value = camStep;
      } else {
        dPrevStep.value = -1;
        dEma.value = 0;
      }
      dPrevCam.value = camXR.value;
      dPrevPy.value = py.value;
      dPrevChX.value = chXNow;
      dPrevRaw.value = raw;
    }
    // REVIZYON-059: the same video shows Spring Ninja's scenery staying on
    // one vertical plane, while our background moved by 5-26 native px in
    // 0.2 s during jumps. Render Y is set by initWorld at spawn/restart and
    // stays fixed for the whole life. Spawn/cleanup still use camX and are
    // independent of this vertical render transform.

    // --- debug telemetry (throttled to ~10hz) ---
    if (DEBUG_MODE) {
      dbgAcc.value += dt;
      if (dbgAcc.value >= 0.1) {
        dbgAcc.value = 0;
        let dist = 0;
        let pw = 0;
        for (let i = 0; i < list.length; i++) {
          if (list[i].x > px.value) {
            dist = list[i].x - px.value;
            pw = list[i].width;
            break;
          }
        }
        const sortedFrames = frameTimes.value.slice().sort((a, b) => a - b);
        const p50 = sortedFrames[Math.floor(sortedFrames.length * 0.5)];
        const p95 = sortedFrames[Math.floor(sortedFrames.length * 0.95)];
        runOnJS(pushDebug)({
          charge: Math.round(charge.value * 100),
          vx: Math.round(vx.value),
          vy: Math.round(vy.value),
          dist: Math.round(dist),
          width: Math.round(pw),
          offset: Math.round(lastOffset.value),
          fps: Math.round(fps.value),
          p50: Math.round(p50 * 10) / 10,
          p95: Math.round(p95 * 10) / 10,
          dropped: droppedFrames.value,
        });
      }
    }
  }, true);

  // ------------------------------------------------------------------------
  // GORSEL-006 sprite placement (visual only). The sprite's own feet-bottom
  // row is put on py + PH/2 -- the same physical feet line the old render and
  // landing detection use (py = topY - PH/2 at rest, so feet == topY) -- and
  // the feet's horizontal center on the physical sole-span center. Pure
  // translation, no scale/skew/rotate: proportions never change.
  // ------------------------------------------------------------------------
  // Pose driver: the RAW charge.value (decision 2026-09-21, no platform
  // compensation). poseOverride (declared above, near `charge`) >= 0 is a
  // __DEV__-only visual freeze; it never touches `charge`.
  const poseCharge = useDerivedValue(() => {
    if (poseOverride.value >= 0) return poseOverride.value;
    // HAREKET: uçuşta mevcut şarj pozlarıyla tepe toplanması ve iniş hazırlığı (yalnız çizim).
    if (HAREKET_ON && phase.value === PHASE.AIRBORNE && dusus.value === 0) return ucusPoz(vy.value, ucusV0.value);
    if (HAREKET_ON && phase.value === PHASE.IDLE) return Math.max(charge.value, inisCok.value);
    return charge.value;
  });
  // HAREKET: kalkışın ilk anından sonra uçuşta kollar açık (mevcut denge çizimi).
  // Uzun atışın tepesinde süzülme pozu (2); kısa hopta, inişe yakın ve kenarda dururken kollar açık (1).
  // GECIS: çizim tek kaynaktan — kare döngüsünün tuttuğu durum (en kısa tutma süresi dahil).
  const ucusKol = useDerivedValue(() => (HAREKET_ON ? (dusus.value !== 0 ? 0 : kolOnceki.value) : 0));
  // RIG: parçalı amcanın pozu (uçuşta r'ye, inişte çökme yaylanmasına göre sürekli karışım).
  const rigPoz = useDerivedValue(() => {
    if (phase.value === PHASE.AIRBORNE) return rigUcus(vy.value / Math.max(1, ucusV0.value));
    return rigInis(inisCok.value / 0.375);
  });
  // GECIS: dalışta çizim inişe doğru aşağı kayar (temas anında "ışınlanma" olmasın).
  const dalisKay = useDerivedValue(() => {
    if (kolOnceki.value !== 4) return 0;
    const r = vy.value / Math.max(1, ucusV0.value);
    return (ARA_KARE_ON ? Math.max(0, Math.min(1, (r - 0.35) / 0.4)) : Math.max(0, Math.min(1, (r - 0.3) / 0.7))) * DALIS_KAY;
  });
  // Soluk amca: tek görsel (duruş pozu), kutusu açık boyutlu (sıfır boyutlu kapsayıcıda görünmüyordu).
  const GHOST_POSE = CHARGE_POSES[0];
  const GHOST_SCALE = SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
  const GHOST_FEET_DX = SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
  // Aynı kulede dururken hayalet senin amcanın tam arkasında kalıp görünmüyordu: biraz geride durur.
  const GHOST_SIDE = GHOST_POSE.w * GHOST_SCALE * 0.55;
  // HAYALET YARIŞ: rakibin amcası kendi haritamızda, kule kimliği + kule üstündeki oranla konumlanır.
  const ghostPos = useDerivedValue(() => {
    if (gOn.value === 0) return { x: -99999, y: -99999, vis: 0 };
    const list = platforms.value;
    const a = platformById(list, gFromId.value);
    if (!a) return { x: -99999, y: -99999, vis: 0 };
    const ax = a.x + a.width * gFromR.value;
    const ay = a.topY - PH / 2;
    const t = gProg.value;
    if (gMode.value === 1) {
      const b = platformById(list, gToId.value);
      if (!b) return { x: ax, y: ay, vis: 0 };
      const bx = b.x + b.width * gToR.value;
      const by = b.topY - PH / 2;
      const arc = 90 + Math.abs(bx - ax) * 0.3;
      return { x: ax + (bx - ax) * t, y: ay + (by - ay) * t - arc * 4 * t * (1 - t), vis: 1 };
    }
    if (gMode.value === 2) return { x: ax + 170 * t, y: ay - 140 * t + 1100 * t * t, vis: 1 - t };
    const same = a.id === standingPlatformId.value && phase.value !== PHASE.AIRBORNE;
    return { x: ax - (same ? GHOST_SIDE : 0), y: ay, vis: 1 };
  });
  // RAKIP-KARE: rakip Amca uçuşta tek sayfanın 6 karesiyle (oyuncunun orta/uzun zıplamasıyla aynı çizimler):
  // ilerlemeye göre itiş → yükseliş → süzülme → düşüş → uzanma, inişte kısa çömelme. -1 = duruş pozu.
  const ghostKare = useDerivedValue(() => {
    if (gMode.value === 1) {
      const t = gProg.value;
      return t < 0.15 ? 11 : t < 0.4 ? 12 : t < 0.6 ? 13 : t < 0.85 ? 14 : 15;
    }
    if (gMode.value === 0 && gInis.value > 0.02) return 16;
    return -1;
  });
  const ghostBodyStyle = useAnimatedStyle(() => ({
    opacity: ghostKare.value >= 0 ? 0 : ghostPos.value.vis * (gOn.value === 2 ? 0.9 : 0.5), // canlı rakip daha belirgin
    transform: [
      { translateX: ghostPos.value.x + GHOST_FEET_DX - GHOST_POSE.pivotX * GHOST_SCALE },
      { translateY: ghostPos.value.y + PH / 2 - GHOST_POSE.pivotY * GHOST_SCALE },
    ],
  }));
  const ghostKareStil = (k: number) => {
    const pose = REACTION_POSES[k];
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useAnimatedStyle(() => ({
      opacity: ghostKare.value === k ? ghostPos.value.vis * (gOn.value === 2 ? 0.9 : 0.5) : 0,
      transform: [
        { translateX: ghostPos.value.x + GHOST_FEET_DX - pose.pivotX * GHOST_SCALE },
        { translateY: ghostPos.value.y + PH / 2 - pose.pivotY * GHOST_SCALE },
      ],
    }));
  };
  const ghostKareStiller = [ghostKareStil(11), ghostKareStil(12), ghostKareStil(13), ghostKareStil(14), ghostKareStil(15), ghostKareStil(16)];
  const canliPerdeStil = useAnimatedStyle(() => ({ opacity: canliPerde.value * 0.9 }));
  const ghostLabelStyle = useAnimatedStyle(() => ({
    opacity: ghostPos.value.vis,
    transform: [
      { translateX: ghostPos.value.x + GHOST_FEET_DX - 110 },
      { translateY: ghostPos.value.y + PH / 2 - GHOST_POSE.h * GHOST_SCALE - 70 },
    ],
  }));
  // CANLI YARIŞ "Kedi kimin?": tek kedi (rehber tekirinin oturan pozu). Sahipsizken 4. kulede bekler,
  // sonra sahibinin yanında (arkasında) durur. Kule ekranda yoksa gizli; şerit yine gösterir.
  const CK_Q = TEKIR_POZ[0];
  const canliKediStyle = useAnimatedStyle(() => {
    const o = cKedi.value;
    let x = 0, y = 0, vis = 0;
    if (o === -1) {
      const p = platformById(platforms.value, CANLI_KEDI_KULE);
      if (p) { x = p.x + p.width * 0.72; y = p.topY; vis = 1; }
    } else if (o === 0) {
      x = px.value - 62; y = py.value + PH / 2; vis = dusus.value !== 0 ? 0 : 1;
    } else if (o === 1) {
      const g = ghostPos.value;
      x = g.x + GHOST_FEET_DX - 62; y = g.y + PH / 2; vis = g.vis;
    }
    if (vis === 0) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: vis, transform: [{ translateX: x - CK_Q.ax * TEKIR_S }, { translateY: y - CK_Q.ay * TEKIR_S }] };
  });
  // Balık tabelası: 9/13/17/21. kulelerin cephesinde (iniş yüzeyinde değil), çatının biraz altında.
  const balikStil = (id: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const p = cKedi.value === -2 ? undefined : platformById(platforms.value, id);
      if (!p) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
      return { opacity: 1, transform: [{ translateX: p.x + p.width * 0.5 - BALIK_W / 2 }, { translateY: p.topY + BALIK_DY }] };
    });
  const balikStiller = [balikStil(CANLI_BALIK[0]), balikStil(CANLI_BALIK[1]), balikStil(CANLI_BALIK[2]), balikStil(CANLI_BALIK[3])];
  // DÜKKÂN KULESİ (gri kutu): her tür için ekrandaki ilk dükkân kulesinin terasına tente + tezgâh + sahip.
  // Yalnız çizim; teras kulenin sağ ucunda, amca sol tarafa iner. Canlandırma: sahip öne eğilir, ikram amcaya uçar.
  const dukkanStil = (tur: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const list = platforms.value;
      let p: any;
      for (let i = 0; i < list.length; i++) if (list[i].dukkan === tur) { p = list[i]; break; }
      if (!DUKKAN_ON || !p) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
      return { opacity: 1, transform: [{ translateX: p.x + p.width - DK_W + DK_TASMA }, { translateY: p.topY - DK_H }] };
    });
  const dukkanStiller = [dukkanStil(0), dukkanStil(1), dukkanStil(2)];
  // İkram karesi: yalnız canlandırması süren dükkânda bekleme karesinin üstüne açılır (kısa geçiş).
  const dukkanIkramKareStil = (tur: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const a = dukkanAnim.value;
      const p = dukkanAnimId.value >= 0 ? platformById(platforms.value, dukkanAnimId.value) : undefined;
      if (!p || p.dukkan !== tur || a <= 0 || a >= 1) return { opacity: 0 };
      return { opacity: a < 0.08 ? a / 0.08 : a > 0.8 ? Math.max(0, (0.88 - a) / 0.08) : 1 };
    });
  const dukkanIkramKareStiller = [dukkanIkramKareStil(0), dukkanIkramKareStil(1), dukkanIkramKareStil(2)];
  // Bekleme karesi ikram karesi açıkken gizlenir (iki dükkân sahibi üst üste görünmesin).
  const dukkanBekleKareStil = (tur: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const a = dukkanAnim.value;
      const p = dukkanAnimId.value >= 0 ? platformById(platforms.value, dukkanAnimId.value) : undefined;
      if (!p || p.dukkan !== tur || a <= 0 || a >= 1) return { opacity: 1 };
      return { opacity: a < 0.04 ? 1 : a < 0.08 ? 1 - (a - 0.04) / 0.04 : a > 0.84 ? 1 : a > 0.8 ? (a - 0.8) / 0.04 : 0 };
    });
  const dukkanBekleKareStiller = [dukkanBekleKareStil(0), dukkanBekleKareStil(1), dukkanBekleKareStil(2)];
  // İkram: tezgâhtan amcanın eline yay çizerek gider, sonra elde kalır ve söner. Dünya koordinatı.
  const dukkanIkramStil = useAnimatedStyle(() => {
    const a = dukkanAnim.value;
    const p = dukkanAnimId.value >= 0 ? platformById(platforms.value, dukkanAnimId.value) : undefined;
    if (!p || a <= 0 || a >= 1 || phase.value !== PHASE.IDLE) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const sx = p.x + p.width - DK_W + DK_TASMA - 16, sy = p.topY - DK_H * 0.42;
    const ex = px.value + 22, ey = py.value - 6;
    const t = Math.min(1, Math.max(0, (a - 0.25) / 0.3));
    const x = sx + (ex - sx) * t, y = sy + (ey - sy) * t - Math.sin(t * Math.PI) * 70;
    const op = a < 0.85 ? 1 : (1 - a) / 0.15;
    return { opacity: op, transform: [{ translateX: x - 18 }, { translateY: y - 18 }] };
  });
  const dukkanSozStil = useAnimatedStyle(() => {
    const a = dukkanAnim.value;
    const p = dukkanAnimId.value >= 0 ? platformById(platforms.value, dukkanAnimId.value) : undefined;
    if (!p || a <= 0 || a >= 1) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const op = a < 0.1 ? a / 0.1 : a > 0.85 ? (1 - a) / 0.15 : 1;
    return { opacity: op, transform: [{ translateX: p.x + p.width - DK_W - 190 }, { translateY: p.topY - DK_H - 150 }] };
  });

  // GORSEL-018 sartname 5: one glow for the whole course, parked on the next
  // tower's cap only while charging; opacity follows the charge (non-layout).
  const targetGlowStyle = useAnimatedStyle(() => {
    const t = HEDEF_PARILTI && phase.value === PHASE.CHARGING ? platformById(platforms.value, standingPlatformId.value + 1) : null;
    if (!t) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }, { scaleX: 1 }] };
    return { opacity: 0.35 + 0.55 * Math.min(1, visualCharge.value),
      transform: [{ translateX: t.x }, { translateY: t.topY - GLOW_H + 2 }, { scaleX: t.width / GLOW_W }] };
  });
  // Gece seferi: iskeleden sonra gökte yıldızlar belirir (tek katman, yalnız opaklık).
  const starsStyle = useAnimatedStyle(() => ({ opacity: Math.max(0, Math.min(1, skyStep.value - 3)) }));
  const splatStyle = useAnimatedStyle(() => {
    const k = splat.value;
    return {
      opacity: k < 1 ? (k < 0.6 ? 1 : (1 - k) / 0.4) : 0,
      transform: [{ translateX: splatX.value }, { translateY: splatY.value }, { scale: 0.4 + k * 1.3 }],
    };
  });
  const doorStyle = useAnimatedStyle(() => ({
    opacity: doorOp.value,
    transform: [{ translateX: doorX.value - DOOR_W / 2 }, { translateY: doorBottom.value - DOOR_H }],
  }));
  const doorOpenStyle = useAnimatedStyle(() => ({ opacity: doorOpen.value }));
  // MARTI KAPTI (gri kutu) çizimleri: simit halkası, taşıyan martı, gemi gövdesi.
  // PEŞİMDEKİ KEDİ: tekir, beklediği kulenin çatısında (uzak yarısında) oturur; yeni kuleye yay çizerek sıçrar.
  // PEŞİMDEKİ KEDİ: 5 çizilmiş poz (Kıvılcım 2026-11-28) üst üste; o anki poz görünür. R062: SV'ler her güncelleyicide
  // doğrudan okunur, kediDurum() yalnız değer alır.
  const kediStil = (k: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const d = kediDurum(platforms.value, rehberId.value, rehberEski.value, rehberHop.value, kediTut.value, kediUyku.value);
      const q = TEKIR_POZ[k];
      if (!d || d.poz !== k) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
      const nefes = k === 0 ? 1 + 0.025 * rehberNefes.value : 1;
      // Ölçek merkezden uygulanır: takip noktasını (ax, ay) dünyada (d.x, d.y)'ye oturtmak için düzelt.
      const sx = 1, sy = nefes;
      const cw = (q.w * TEKIR_S) / 2, ch = (q.h * TEKIR_S) / 2;
      const axw = (d.ters ? q.w - q.ax : q.ax) * TEKIR_S, ayw = q.ay * TEKIR_S;
      return {
        opacity: 1,
        transform: [
          { translateX: d.x - cw - (axw - cw) * sx },
          { translateY: d.y - ch - (ayw - ch) * sy },
          { scaleX: (d.ters ? -1 : 1) * sx },
          { scaleY: sy },
        ],
      };
    });
  const tekirStil = [kediStil(0), kediStil(1), kediStil(2), kediStil(3), kediStil(4), kediStil(5), kediStil(6), kediStil(7)];
  // Final: kedinin oturduğu kulenin cephesinde ışıklı cumba (Kıvılcım 2026-11-28); belirerek gelir.
  const rehberPencereStyle = useAnimatedStyle(() => {
    const list = platforms.value;
    const id = rehberId.value;
    let b: any = null;
    for (let i = 0; i < list.length; i++) if (list[i].id === id) b = list[i];
    if (!b || rehberFinal.value <= 0) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: Math.min(1, rehberFinal.value * 1.6), transform: [{ translateX: b.x + b.width / 2 - PENCERE_W / 2 }, { translateY: b.topY + PENCERE_UST }] };
  });
  const simitStyle = useAnimatedStyle(() => {
    const a = skullBob.value * Math.PI * 2;
    return { opacity: simitVis.value, transform: [{ translateX: simitX.value - SIMIT_SIZE / 2 }, { translateY: simitY.value - SIMIT_SIZE / 2 + Math.sin(a) * 6 }, { rotate: `${Math.sin(a) * 10}deg` }] };
  });
  const MARTI_W = 230;
  const MARTI_H = (MARTI_W * 103) / 222;
  const martiStyle = useAnimatedStyle(() => {
    const on = tasU.value >= 0 ? 1 : 0;
    const cx = px.value + SOLE_CENTER_OFFSET;
    const top = py.value + PH / 2 - FART_CHAR_H - MARTI_H * 0.55;
    return { opacity: on, transform: [{ translateX: cx - MARTI_W / 2 }, { translateY: top }, { scaleY: 0.75 + 0.25 * Math.sin(denizT.value * 16) }] };
  });
  // KAPALIÇARŞI arka planı: güzergâh boyunca ilerleme (0 → 1) — uzak katman yavaş, şerit tam yolculuk (tekrarsız).
  const CU_H = Math.round(H * 0.74), CU_W = Math.round((CU_H * 2172) / 724);
  const CS_H = Math.round(H * 0.56), CS_W = Math.round((CS_H * 2172) / 724);
  // EDITOR-DUZELTME (2026-12-03): serit.png'nin sağ kenarındaki ~108 px sütun şeffaf (2064. sütundan sonra binalar biter).
  // Ayna döşemede iki şeffaf kenar yan yana gelip kuleler arasında düz açık mavi bir boşluk bırakıyordu (oyun-10/11).
  // Döşeme adımı yalnız opak genişlik (CS_STEP); görsel aynı ölçekte, şeffaf kenar kırpılır.
  const CS_STEP = Math.round((CS_H * 2064) / 724);
  // EDITOR-DUZELTME-2: şerit %7 aşağı (bina kulelerin arkasına daha çok gömülür; alt kenarı ekran dışı).
  const KC_SERIT_IN = Math.round(CS_H * 0.07);
  // R062 kuralı: SharedValue'lar güncelleyicinin kendi kapanışında okunmalı (iç fonksiyonda okununca eşleyici donar).
  const carsiIlerle = (cx: number, a: number, b: number) => {
    "worklet";
    const mid = cx + (W * 0.5) / CONFIG.cameraZoom;
    return Math.max(0, Math.min(1, (mid - a) / Math.max(1, b - a)));
  };
  // KC-ARKA: ayna döşemeli sonsuz kayma (karo + aynası birebir tekrar eder); uzak katman şeritten yavaş.
  const kcKay = (cx: number, oran: number, w: number) => {
    "worklet";
    const period = 2 * w;
    let off = (cx * CONFIG.cameraZoom * oran) % period;
    if (off < 0) off += period;
    return -off;
  };
  const kcUzakStyle = useAnimatedStyle(() => ({ transform: [{ translateX: kcKay(camXR.value, BG_SCROLL_RATIO * 0.35, CU_W) }] }));
  const kcSeritStyle = useAnimatedStyle(() => ({ transform: [{ translateX: kcKay(camXR.value, BG_SCROLL_RATIO, CS_STEP) }] }));
  const carsiBgStyle = useAnimatedStyle(() => ({ opacity: carsiAktif.value }));
  const carsiUzakStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -carsiIlerle(camXR.value, segX0.value, segX1.value) * (CU_W - W) * 0.35 }] }));
  const carsiSeritStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -carsiIlerle(camXR.value, segX0.value, segX1.value) * (CS_W - W) }] }));
  const flasStyle = useAnimatedStyle(() => ({ opacity: flas.value }));
  const govdeStyle = useAnimatedStyle(() => {
    const on = denizIlk.value >= 0 && govdeX1.value > govdeX0.value ? 1 : 0;
    return { opacity: on, width: Math.max(0, govdeX1.value - govdeX0.value), transform: [{ translateX: govdeX0.value }, { translateY: govdeY.value }] };
  });
  // İKSİR: renk değişirken kısa bir "yanma" büyümesi.
  const iksirKirmiziStyle = useAnimatedStyle(() => {
    const f = iksirFaz.value, on = f < 0.5 ? 1 : 0, t = (f % 0.5) / 0.5;
    return { opacity: on, transform: [{ scale: 1 + 0.12 * Math.max(0, 1 - t * 5) }] };
  });
  const iksirMaviStyle = useAnimatedStyle(() => {
    const f = iksirFaz.value, on = f >= 0.5 ? 1 : 0, t = (f % 0.5) / 0.5;
    return { opacity: on, transform: [{ scale: 1 + 0.12 * Math.max(0, 1 - t * 5) }] };
  });
  const skullStyle = useAnimatedStyle(() => {
    const a = skullBob.value * Math.PI * 2;
    return {
      opacity: skullVis.value,
      transform: [
        { translateX: skullX.value - SKULL_SIZE / 2 },
        { translateY: skullY.value - SKULL_SIZE / 2 + Math.sin(a) * 5 },
        { rotate: `${Math.sin(a) * 8}deg` },
      ],
    };
  });
  const HAREKET_FEET_DX = SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE;
  const TELAFI_S = SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL;
  const fenerStyle = useAnimatedStyle(() => {
    const op = fenerOp.value;
    // Işık amcanın yüzünde: ayak noktasından gövde boyunun ~%75'i yukarı.
    const cx = px.value + HAREKET_FEET_DX;
    const cy = py.value + PH / 2 - FART_CHAR_H * 0.75;
    return {
      opacity: op, // FENER_OPAK görsele gömülü (fener-sis-83.png)
      transform: [{ translateX: cx - FENER_BOY / 2 }, { translateY: cy - FENER_BOY / 2 }, { scale: fenerS.value }],
    };
  });
  // SIS-DUZELTME: sıradaki çatının üst kenarı sisin üstünde ince sıcak çizgiyle seçilir (yalnız çizim).
  const sisKenarStyle = useAnimatedStyle(() => {
    const op = fenerOp.value;
    // PAKET-B SIS (2026-12-08, editör tur 7 oynanış: "sis zorlaştırmıyor, çizgi hedefi hep gösteriyor"; kullanıcı: "paket b den gidelim"):
    // kenar çizgisi yalnız basılı tutarken (şarjda) yanar. Bekleyişte çatı sisin içinde silik seçilir (FENER_MIN ışığı aynı).
    const t = SIS_KENAR_ON && op > 0.02 && phase.value === PHASE.CHARGING ? platformById(platforms.value, standingPlatformId.value + 1) : null;
    if (!t) return { opacity: 0, width: 1, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: op, width: t.width, transform: [{ translateX: t.x }, { translateY: t.topY - SIS_KENAR_H / 2 }] };
  });
  // EDITOR-DUZELTME-2: ŞARJ ÇUBUĞU. Basılı tutarken Amca'nın solunda kalın, konturlu dikey dolum çubuğu.
  // Yalnız çizim: charge.value okunur, şarj hesabı/zıplama değişmez. Dünya birimi (kamera 0,40 → ekranda ~14×85 pt).
  const sarjStyle = useAnimatedStyle(() => {
    if (!SARJ_CUBUK_ON || phase.value !== PHASE.CHARGING) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const fx = px.value + HAREKET_FEET_DX;
    const fy = py.value + PH / 2;
    return { opacity: 1, transform: [{ translateX: fx - SARJ_DX - SARJ_W }, { translateY: fy - SARJ_H - 8 }] };
  });
  const sarjDolStyle = useAnimatedStyle(() => {
    const c = Math.max(0, Math.min(1, charge.value));
    return { height: (SARJ_H - 2 * SARJ_KONTUR) * c, backgroundColor: c > 0.85 ? "#ff3b1f" : c > 0.5 ? "#f07a2a" : "#f2b33a" };
  });
  const charOpStyle = useAnimatedStyle(() => {
    if (!HAREKET_ON) return { opacity: charOp.value };
    // HAREKET: tüm amca (pozlar, hale, kıyafetler) ayak noktası etrafında döner/esner; iniş yeri kaymaz.
    const fx = px.value + HAREKET_FEET_DX;
    const fy = py.value + PH / 2;
    const e = ucusEsne.value;
    const kb = kabar.value;
    const gc = kolGecis.value;
    const dalga = suzZarf.value * Math.sin(suzulFaz.value * Math.PI * 2 * SUZUL_HZ);
    const araKare = araKareSV.value;
    const aci = (dusus.value > 0 ? 0 : ucusAci.value * araKare) + (sendeleSV.value ? 0 : sallan.value + kenarSal.value)
      + GECIS_DONME * gc * kolYon.value + SUZUL_DALGA * dalga;
    return {
      opacity: charOp.value,
      transform: [
        { translateX: fx }, { translateY: fy },
        { rotate: `${aci}deg` },
        { scaleX: (1 - ESNE_EN * e) * (1 + KABAR_ORAN * kb) * (1 + GECIS_ESNE * gc) },
        { scaleY: (1 + ESNE_BOY * e) * (1 - GECIS_ESNE * 0.6 * gc) * (1 + SUZUL_NEFES * dalga) },
        { translateX: -fx }, { translateY: -fy },
        // GECIS: poz değişiminde gövde açısı telafisi, yüz noktası etrafında (baş savrulmaz).
        { translateX: fx + YUZ_DX * TELAFI_S }, { translateY: fy - YUZ_DY * TELAFI_S },
        { rotate: `${telafi.value}deg` },
        { translateX: -(fx + YUZ_DX * TELAFI_S) }, { translateY: -(fy - YUZ_DY * TELAFI_S) },
      ],
    };
  });
  // KURUKAFA: etki sürerken amcanın başının üstünde rozet (kullanıcı: "aktif olduğunda yazı/emoji/ibare olmalı").
  const skullBadgeStyle = useAnimatedStyle(() => ({
    opacity: KURUKAFA_ON && effectLeft.value > 0 ? 1 : 0,
    transform: [
      { translateX: px.value + SOLE_CENTER_OFFSET - SKULL_BADGE_W / 2 },
      { translateY: py.value + PH / 2 - FART_CHAR_H - SKULL_BADGE_H - 8 + Math.sin(skullBob.value * Math.PI * 2) * 3 },
    ],
  }));
  // PİL = AMCANIN ŞARJI: menüde amcanın başının üstünde konuşma balonu.
  const bubbleStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: px.value + SOLE_CENTER_OFFSET + 70 },
      { translateY: py.value + PH / 2 - FART_CHAR_H * 0.98 },
    ],
  }));
  const fliesStyle = useAnimatedStyle(() => ({
    opacity: dirty.value,
    transform: [{ translateX: px.value + FART_FEET_DX }, { translateY: py.value + PH / 2 - FART_CHAR_H * 0.98 }],
  }));
  const fly0 = useAnimatedStyle(() => { const a = flyT.value * Math.PI * 2; return { transform: [{ translateX: Math.cos(a) * 30 }, { translateY: Math.sin(a * 2) * 9 }] }; });
  const fly1 = useAnimatedStyle(() => { const a = flyT.value * Math.PI * 2 + 2.1; return { transform: [{ translateX: Math.cos(-a) * 24 }, { translateY: Math.sin(a * 3) * 11 - 6 }] }; });
  const fly2 = useAnimatedStyle(() => { const a = flyT.value * Math.PI * 4 + 4.2; return { transform: [{ translateX: Math.cos(a) * 18 }, { translateY: Math.sin(a) * 7 - 14 }] }; });
  const skyTintKar = roofWx === "kar";
  const skyTintStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(skyStep.value, SKY_STEPS, skyTintKar ? SKY_TINTS_KAR : SKY_TINTS),
  }));
  // Rekor bayrağı: şimdiye kadar varılan en uzak kulenin çatısında.
  const recordFlagStyle = useAnimatedStyle(() => {
    const f = DURAK_SEFER && recordFlagId.value > 0 ? platformById(platforms.value, recordFlagId.value) : null;
    if (!f) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: 1, transform: [{ translateX: f.x + f.width - 5 }, { translateY: f.topY - 54 }] };
  });
  const dustStyle = useAnimatedStyle(() => {
    const d = dust.value;
    return {
      opacity: d < 1 ? 1 - d * d : 0,
      transform: [{ translateX: dustX.value }, { translateY: dustY.value }, { scale: 0.55 + d * 1.25 }],
    };
  });
  const burstStyle = useAnimatedStyle(() => {
    const b = burst.value;
    return {
      opacity: b > 0 && b < 1 ? 1 - b : 0,
      transform: [
        { translateX: burstX.value },
        { translateY: burstY.value },
        { scale: 0.6 + b * 1.6 },
      ],
    };
  });

  // GORSEL-016 (2026-09-23, user-authorized): column smoke fully disabled
  // this turn -- "Dumanı tamamen devre dışı bırak: render/emitter/debug
  // görünmesin." The clock hook (which drove the emitter), the always-on
  // TEMP DEBUG mount-probe/reaction, and the smoke-debug panel JSX below are
  // all removed so nothing renders, emits, or ticks. ColumnSmoke.tsx itself
  // is left in place (not deleted) so the effect can be re-enabled later
  // without re-deriving it from scratch.

  // OYUN_AKISI-002: FAR layer -- whole image, plain cover (+ overscan for
  // slide room), slow parallax. Same clamp-not-tile technique as before.
  const bgFarStyle = useAnimatedStyle(() => {
    const scale = Math.max(W / BG_IMG_W, H / BG_IMG_H) * BG_FAR_OVERSCAN;
    const renderedW = BG_IMG_W * scale;
    const renderedH = BG_IMG_H * scale;
    const maxShiftX = Math.max(0, (renderedW - W) / 2);
    const desired = -camXR.value * CONFIG.cameraZoom * BG_FAR_PARALLAX_RATIO;
    const shiftX = Math.min(maxShiftX, Math.max(-maxShiftX, desired));
    return {
      width: renderedW,
      height: renderedH,
      transform: [
        { translateX: (W - renderedW) / 2 + shiftX },
        // REVIZYON-030: world-locked in Y (1:1 with the world, same speed as the
        // district) so the sea/roof transition never slides between layers.
        { translateY: (BG_SEA_END_WORLD_Y - camYR.value) * CONFIG.cameraZoom - BG_SEA_END_ROW * scale },
      ],
    };
  });
  const bgTileScale = Math.max(W / BG_IMG_W, H / BG_IMG_H) * BG_FAR_OVERSCAN;
  const bgTileW = BG_IMG_W * bgTileScale;
  const bgTileH = BG_IMG_H * bgTileScale;
  const bgScrollStyle = useAnimatedStyle(() => {
    const period = 2 * bgTileW; // a tile and its mirror image repeat exactly
    let off = (camXR.value * CONFIG.cameraZoom * BG_SCROLL_RATIO) % period;
    if (off < 0) off += period;
    return {
      transform: [
        { translateX: (W - bgTileW) / 2 - off },
        { translateY: (BG_SEA_END_WORLD_Y - camYR.value) * CONFIG.cameraZoom - BG_SEA_END_ROW * bgTileScale },
      ],
    };
  });
  // GORSEL-015 iPhone-reddi fix (2026-09-22): replaces the old screen-space
  // "near" box (see ROOFTOP_BAND_* comment above for why that was the root
  // cause of floating chimney bases). This is a WORLD-space rect -- a child
  // of the world container, so it only needs left/width recomputed per
  // frame (to keep covering the viewport as camX moves); top/height are
  // fixed world constants and need no transform at all.
  const groundBandStyle = useAnimatedStyle(() => {
    const viewWWorld = W / CONFIG.cameraZoom;
    return {
      left: camXR.value - ROOFTOP_BAND_MARGIN_X,
      width: viewWWorld + ROOFTOP_BAND_MARGIN_X * 2,
    };
  });

  // GORSEL-016 near-image tiles: this crop represents the SAME ground plane
  // the chimneys are rooted in (not a distant layer), so it gets NO parallax
  // -- a fixed world position, exactly like the platforms themselves. A
  // handful of side-by-side tiles (not animated, not shared-value-driven)
  // is enough to cover the "first screen + first 10 jumps" scope this task
  // is limited to (see GORSEL-016 note in AI_REVIEW.md); a repeat seam in a
  // rooftop texture reads as tiling, not as a broken layer, and the solid
  // groundBandStyle gradient behind it still guarantees full coverage
  // wherever a tile doesn't reach.

  // World camera: maps world coords -> screen as (world - cam) * zoom, with a
  // top-left transform origin (see styles.world). This keeps the player in the
  // left band while the zoom reveals the upcoming route on the right.
  // REVIZYON-054: back row -- follows BACK_DISTRICT_PARALLAX of the camera's X.
  const districtStyle0 = useAnimatedStyle(() => {
    const offX = camXR.value * (1 - BACK_DISTRICT_PARALLAX);
    const base = Math.floor((camXR.value * BACK_DISTRICT_PARALLAX) / BACK_TILE_W);
    return { transform: [{ translateX: offX + base * BACK_TILE_W }, { translateY: DISTRICT_TOP_Y }] };
  });
  const districtStyle1 = useAnimatedStyle(() => {
    const offX = camXR.value * (1 - BACK_DISTRICT_PARALLAX);
    const base = Math.floor((camXR.value * BACK_DISTRICT_PARALLAX) / BACK_TILE_W) + 1;
    // 1.5 world-unit overlap: hides the sub-pixel hairline (edge columns of mirrored tiles are identical)
    return { transform: [{ translateX: offX + base * BACK_TILE_W - 1.5 }, { translateY: DISTRICT_TOP_Y }] };
  });
  // POPUP-002 scene layers (screen space, behind the world container).
  // Backdrop: fixed horizontally; a small clamped vertical drift with the
  // render camera (camera rises -> backdrop sinks a little), never tiled.
  const puLift = () => {
    "worklet";
    const ref = -(CONFIG.cameraPlayerAnchorY * H) / CONFIG.cameraZoom;
    return Math.max(0, Math.min(PU_BACKDROP_YMAX, (ref - camYR.value) * CONFIG.cameraZoom * PU_BACKDROP_YPAR));
  };
  const puBackdropStyle = useAnimatedStyle(() => ({ transform: [{ translateY: puLift() }] }));
  const puCloudStyle = (x0: number, y: number, par: number, cw: number) => {
    "worklet";
    const span = W + cw + 40;
    const x = (((x0 - camXR.value * CONFIG.cameraZoom * par) % span) + span) % span - cw - 20;
    return { transform: [{ translateX: x }, { translateY: y + puLift() }] };
  };
  const puCloud0 = useAnimatedStyle(() => puCloudStyle(40, 300, 0.05, 131));
  const puCloud1 = useAnimatedStyle(() => puCloudStyle(200, 222, 0.08, 74));
  const puCloud2 = useAnimatedStyle(() => puCloudStyle(300, 372, 0.035, 59));
  const puSunStyle = useAnimatedStyle(() => ({ transform: [{ translateY: puLift() }] }));
  const eraserWobble = useSharedValue(0);
  useEffect(() => {
    if (!POPUP) return;
    eraserWobble.value = withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [eraserWobble]);
  const puEraserStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -6 + 12 * eraserWobble.value }, { rotate: `${-8 + 14 * eraserWobble.value}deg` }],
  }));
  const puFloorStyle = useAnimatedStyle(() => ({
    left: camXR.value - ROOFTOP_BAND_MARGIN_X,
    width: W / CONFIG.cameraZoom + ROOFTOP_BAND_MARGIN_X * 2,
  }));
  const worldStyle = useAnimatedStyle(() => {
    const s = CONFIG.cameraZoom;
    return {
      transform: [
        { translateX: -camXR.value * s },
        { translateY: -camYR.value * s },
        { scale: s },
      ],
    };
  });

  // TAKILMA-2026-12-10 (cihaz ölçümü, ai_review_evidence/TAKILMA-2026-12-10): her inişte skor/etiket durumu
  // değişince tüm Game ağacı yeniden kuruluyordu (30–57 ms JS donması). Dünya ağacı (kuleler, Amca, sis, bulut)
  // yalnız aşağıdaki React değerleri değişince yeniden kurulur; içindeki her şey SharedValue/animasyon stiliyle
  // UI iş parçacığında yürür. Bu bloğa yeni bir React durumu/değişkeni eklenirse bağımlılık listesine de ekle.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // PERF-KAYIT: dünya ağacını hangi bağımlılığın yeniden çizdirdiği (yalnız EXPO_PUBLIC_PERF=1).
  const dunyaDeps = [W, H, batteryMood, bgVariant, cepheHal, colors, curEvent, dukkanSoz, kediUsur, menuOpen, mode, nightHud, raceOn, rainMounted, rakipEtiket, roofWx, styles, failArt, raceRef.current, karakter, ozelMevsim];
  const dunyaOnceki = useRef<unknown[] | null>(null);
  if (PERF_KAYIT_ON) {
    const o = dunyaOnceki.current;
    if (o) { const ad = ['W', 'H', 'batteryMood', 'bgVariant', 'cepheHal', 'colors', 'curEvent', 'dukkanSoz', 'kediUsur', 'menuOpen', 'mode', 'nightHud', 'raceOn', 'rainMounted', 'rakipEtiket', 'roofWx', 'styles', 'failArt', 'raceRef.current', 'karakter', 'ozelMevsim']; const d = dunyaDeps.map((v, i) => (Object.is(v, o[i]) ? "" : ad[i])).filter(Boolean); if (d.length) perfIz("dunya<" + d.join(",") + ">", 1); }
    dunyaOnceki.current = dunyaDeps;
  }
  const dunyaAgaci = useMemo(() => (
          <Animated.View style={[styles.world, worldStyle]}>
        {/* GORSEL-015/016 ground band + near-image tiles: DISABLED as of
            ACIL KURTARMA-02 (2026-09-23). Real iPhone evidence
            (ScreenRecording_09-23-2026 14-09-05) showed a huge flat brown
            dead zone covering most of the screen for the first ~20s, with
            the Istanbul/Bosphorus silhouette never appearing and roofs only
            visible in a thin strip near the bottom. Root cause (traced by
            reading the actual render tree, not guessed): the ground band's
            top edge (ROOFTOP_BAND_TOP_Y = ROOFTOP_GROUND_Y-800) sits at
            world Y=-650, which -- at the starting platform's baseY -- maps
            to only ~19% down the screen; everything below that is either
            solid brown (groundBandStyle) or the near-image tiles (which
            only cover a further 229 of the band's 3800 world-unit height,
            leaving most of the band exposed as flat color) painted OVER
            the single bgFarStyle skyline layer underneath (world-container
            children paint after/above the screen-space far layer). This
            band was tuned during GORSEL-015 against a different course/
            camera state and was never re-verified with a full screenshot
            pass after GORSEL-016 swapped in the new master image (that
            verification was interrupted by the GORSEL-017 request) -- so
            this bug predates GORSEL-017 and rolling back USE_FIXED_PANEL_
            COURSE alone could never have fixed it. Per this task's explicit
            "tek hafif arka plan katmanı" requirement, both layers are
            switched off entirely (not deleted -- kept for a future,
            properly-verified re-introduction) rather than re-tuned under
            time pressure; bgFarStyle below is now the ONLY background
            layer, and the rooftop-chimney sprites already carry their own
            base/roof texture in the asset art, so removing this band does
            not leave platforms looking undrawn. */}
        {false && (
          <>
            <Animated.View
              style={[
                { position: "absolute", top: ROOFTOP_BAND_TOP_Y, height: ROOFTOP_BAND_BOTTOM_Y - ROOFTOP_BAND_TOP_Y, overflow: "hidden" },
                groundBandStyle,
              ]}
              pointerEvents="none"
            >
              <LinearGradient
                colors={[colors.platform, colors.platformShade]}
                style={{ width: "100%", height: "100%" }}
              />
            </Animated.View>
            {Array.from({ length: NEAR_IMG_TILE_COUNT }).map((_, i) => (
              <View
                key={`near-tile-${i}`}
                style={{
                  position: "absolute",
                  left: NEAR_IMG_START_X + i * NEAR_IMG_RENDERED_W,
                  top: NEAR_IMG_ANCHOR_WORLD_Y,
                  width: NEAR_IMG_RENDERED_W,
                  height: NEAR_IMG_RENDERED_H,
                  overflow: "hidden",
                }}
                pointerEvents="none"
              >
                <CachedImage
                  cachePolicy="memory-disk"
                  priority="high"
                  transition={0}
                  source={MASTER_NEIGHBORHOOD_SOURCE}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: -NEAR_IMG_CROP_TOP * NEAR_IMG_WORLD_SCALE,
                    width: BG_IMG_W * NEAR_IMG_WORLD_SCALE,
                    height: BG_IMG_H * NEAR_IMG_WORLD_SCALE,
                  }}
                  contentFit="fill"
                />
              </View>
            ))}
          </>
        )}
        {/* GORSEL-017: the 4 approved panel paintings themselves, each one
            a full scene (sky/sea/skyline + its own painted rooftop/chimney
            foreground). Static in world space -- world X = panelIndex *
            PANEL_WORLD_WIDTH, laid out edge-to-edge, no parallax (this IS
            the world, same as the platforms standing in it, not a distant
            depth layer). Panel-course.ts's FIXED_PANEL_PLATFORMS were
            measured directly against these same images/scale, so every
            (invisible) collision box lines up with its own painted chimney
            cap by construction. */}
        {USE_FIXED_PANEL_COURSE && PANEL_SOURCES.map((src, i) => (
          <Fragment key={`panel-${i}`}>
            {/* GORSEL-017 HOTFIX-01: seamless edge-sampled fill above/below
                this panel, replacing the old flat-color strip (see the
                PANEL_FILL_STRIP_HEIGHT comment in panel-course.ts for why a
                fill exists at all). Each strip is the panel's own real last
                24 rows, stretched -- vertically FLIPPED so the row
                immediately adjacent to the true panel edge (the exact-match
                pixels) sits right at the seam, with the coarser, stretched
                rows extending outward where precision matters less. */}
            <View
              pointerEvents="none"
              style={{
                position: "absolute", left: 0, top: 0,
                width: PANEL_WORLD_WIDTH, height: PANEL_FILL_STRIP_HEIGHT,
                overflow: "hidden",
                transform: [{ translateX: i * PANEL_WORLD_WIDTH }, { translateY: -PANEL_FILL_STRIP_HEIGHT }],
              }}
            >
              <Image
                source={PANEL_TOP_EDGE_SOURCES[i]}
                style={{ width: "100%", height: "100%", transform: [{ scaleY: -1 }] }}
                resizeMode="stretch"
              />
            </View>
            <View
              pointerEvents="none"
              style={{
                position: "absolute", left: 0, top: 0,
                width: PANEL_WORLD_WIDTH, height: PANEL_FILL_STRIP_HEIGHT,
                overflow: "hidden",
                transform: [{ translateX: i * PANEL_WORLD_WIDTH }, { translateY: PANEL_WORLD_HEIGHT }],
              }}
            >
              <Image
                source={PANEL_BOTTOM_EDGE_SOURCES[i]}
                style={{ width: "100%", height: "100%", transform: [{ scaleY: -1 }] }}
                resizeMode="stretch"
              />
            </View>
            <View
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                // GORSEL-017 HOTFIX-01: rendered PANEL_SEAM_OVERLAP world
                // units WIDER than the panel's own step (PANEL_WORLD_WIDTH)
                // -- the user's real-device screenshot showed a thin
                // vertical line at every panel-to-panel boundary, which is
                // sub-pixel rounding (771.62 is not an integer device px at
                // any common scale) leaving the root background peeking
                // through for a hairline. Overlapping the NEXT panel's own
                // left edge by a couple world units (a fraction of a source
                // pixel once scaled back down) closes that gap; it only
                // ever covers the next panel's own leftmost sliver of sky,
                // never a chimney (none sit within a couple world units of
                // x=0 in any panel).
                width: PANEL_WORLD_WIDTH + PANEL_SEAM_OVERLAP,
                height: PANEL_WORLD_HEIGHT,
                // `transform`, not `left`, for the per-panel X offset: on
                // react-native-web, position:absolute children laid out with
                // `left`/`top` still expand an ancestor's scrollable content
                // box (unlike native RN), which was blowing the whole
                // 390x844 game root out to ~2258 world units wide and
                // squashing the actual viewport. `transform` is purely
                // visual and doesn't affect layout/scroll size, same reason
                // every other world-space element here (PlatformView, the
                // character) already positions itself this way.
                transform: [{ translateX: i * PANEL_WORLD_WIDTH }],
              }}
              pointerEvents="none"
            >
              <CachedImage
                cachePolicy="memory-disk"
                priority="high"
                transition={0}
                source={src}
                onLoadStart={i === 0 ? () => markArtStarted("background") : undefined}
                onLoad={i === 0 ? () => markArtLoaded("background") : undefined}
                onError={i === 0 ? failArt : undefined}
                style={{ width: "100%", height: "100%" }}
                contentFit="fill"
              />
            </View>
          </Fragment>
        ))}
        {/* GORSEL-020 RooftopDistrict, REVIZYON-054: the BACK row (see BACK_* consts). */}
        {!POPUP && SHOW_BACK_DISTRICT && [districtStyle0, districtStyle1].map((st, k) => (
          <Animated.View key={`district-${k}`} pointerEvents="none"
            style={[{ position: "absolute", left: 0, top: 0, width: BACK_TILE_W, height: BACK_TILE_H }, st]}>
            <Image source={DISTRICT_SOURCE} style={{ width: "100%", height: "100%" }} resizeMode="stretch"
              onLoad={k === 0 ? () => markArtLoaded("district") : undefined} onError={k === 0 ? failArt : undefined} />
          </Animated.View>
        ))}
        {/* REVIZYON-033: thinner, low-opacity two-layer haze (offset heights, soft
            peaks) - still softens the sea->roof seam without a flat brown band. */}
        {!POPUP && SHOW_BACK_DISTRICT && [districtStyle0, districtStyle1].map((st, k) => (
          <Animated.View key={`haze-${k}`} pointerEvents="none"
            style={[{ position: "absolute", left: 0, top: -26, width: BACK_TILE_W, height: 54 }, st]}>
            <LinearGradient colors={["rgba(165,210,235,0)", "rgba(165,210,235,0.13)", "rgba(165,210,235,0)"]}
              locations={[0, 0.4, 1]} style={{ width: "100%", height: "100%" }} />
          </Animated.View>
        ))}
        {!POPUP && SHOW_BACK_DISTRICT && [districtStyle0, districtStyle1].map((st, k) => (
          <Animated.View key={`haze2-${k}`} pointerEvents="none"
            style={[{ position: "absolute", left: 0, top: -8, width: BACK_TILE_W, height: 30 }, st]}>
            <LinearGradient colors={["rgba(190,220,235,0)", "rgba(190,220,235,0.08)", "rgba(190,220,235,0)"]}
              locations={[0, 0.55, 1]} style={{ width: "100%", height: "100%" }} />
          </Animated.View>
        ))}
        {/* REVIZYON-030: same roof continued downward (vertical mirror, seamless
            at the join) so a low camera never reaches the bare background.
            REVIZYON-054: a second, unflipped copy below it for the dead-fall camera. */}
        {!POPUP && SHOW_BACK_DISTRICT && [districtStyle0, districtStyle1].map((st, k) => (
          <Fragment key={`district-low-${k}`}>
            <Animated.View pointerEvents="none"
              style={[{ position: "absolute", left: 0, top: 0, width: BACK_TILE_W, height: BACK_TILE_H }, st,
                { marginTop: BACK_TILE_H - 1 }]}>
              <Image source={DISTRICT_BODY_SOURCE} style={{ width: "100%", height: "100%", transform: [{ scaleY: -1 }] }} resizeMode="stretch" />
            </Animated.View>
            <Animated.View pointerEvents="none"
              style={[{ position: "absolute", left: 0, top: 0, width: BACK_TILE_W, height: BACK_TILE_H }, st,
                { marginTop: 2 * (BACK_TILE_H - 1) }]}>
              <Image source={DISTRICT_BODY_SOURCE} style={{ width: "100%", height: "100%" }} resizeMode="stretch" />
            </Animated.View>
            {/* REVIZYON-054: aerial-perspective haze on the opaque part only -- one row behind the houses. */}
            <Animated.View pointerEvents="none"
              style={[{ position: "absolute", left: 0, top: BACK_HAZE_TOP, width: BACK_TILE_W, height: 3 * BACK_TILE_H - BACK_HAZE_TOP,
                backgroundColor: "rgba(180,208,226,0.30)" }, st]} />
          </Fragment>
        ))}

        {/* SIS-DERINLIK (2026-12-09, kullanıcı: "ekranda kalmış bir tabaka gibi"): arka ve orta sis kulelerin arkasında. */}
        {FENER_ON && SIS_YENI_ON && (
          <SisKatmanlari W={W} H={H} s={CONFIG.cameraZoom} mevsim={bgVariant ?? "normal"} camX={camXR} camY={camYR} op={fenerOp}
            platforms={platforms} standingId={standingPlatformId} charge={charge} phase={phase} chargingPhase={PHASE.CHARGING} katmanlar={[0, 1]} />
        )}
        {/* REVIZYON-054: playable houses in front of the back row. */}
        {POPUP && !USE_FIXED_PANEL_COURSE && (
          <Animated.View pointerEvents="none" style={[styles.puPageFloor, puFloorStyle]}>
            <View style={styles.puPageFold} />
          </Animated.View>
        )}
        {/* PİJAMA ANI: kapı evlerin arkasında, alt kısmı çatı tepesinin altında kalır. */}
        {PIJAMA_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: DOOR_W, height: DOOR_H }, doorStyle]}>
            <Image source={DOOR_CLOSED_SOURCE} resizeMode="stretch" fadeDuration={0} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
            <Animated.View style={[{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }, doorOpenStyle]}>
              <Image source={DOOR_OPEN_SOURCE} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />
            </Animated.View>
          </Animated.View>
        )}
        {!USE_FIXED_PANEL_COURSE && POOL_IDX.map((i) => (POPUP
          ? <PopupHouseView key={`pu-house-${i}`} index={i} platforms={platforms} styles={styles} />
          : <PlatformHouseView key={`house-${i}`} index={i} platforms={HOUSE_AB_FROZEN ? housePlatformsFrozen : platforms} styles={styles} probe={houseProbe} roofWx={roofWx} cepheHal={cepheHal} kediTitre={kediUsur ? kediTitre : undefined} kediNefes={kediUsur ? kediNefes : undefined} woken={MAHALLE_ON ? catWoken : undefined} look={MAHALLE_ON ? neighborLook : undefined} kTick={kTick} kGone={kGone} kAmcaX={kAmcaX} />
        ))}
        {KARGA_ON && kargaPoolStyles.map((st, j) => (
          <Animated.View key={`karga-ucan-${j}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX }, st]}>
            <Image source={KARGA_POOL_SRC[j % 4]} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        ))}

        {/* Platforms (fixed pool, positioned by the worklet) */}
        {POOL_IDX.map((i) => (
          <PlatformView
            key={i}
            index={i}
            platforms={platforms}
            styles={styles}
            onArtLoad={markArtLoaded}
            onArtStart={markArtStarted}
            onArtError={failArt}
            effectK={KURUKAFA_ON ? effectK : undefined}
          />
        ))}
        {/* BULUTLU KULE · YILDIRIM: bulut + anten kuleyle kayar (çarpışmasız); şimşek Amca'nın arkasında. */}
        {BULUT_ON && [0, 1, 2].map((k) => (
          <BulutYuva key={`bulut-${k}`} k={k} platforms={platforms} lastLandedId={lastLandedId} px={px} aktif={bulutAktif} yId={yId} yT={yT}
            saat={bulutSaat} mevsim={bgVariant ?? "normal"} gece={nightHud} />
        ))}
        {BULUT_ON && <KomurIz izX={izX} izY={izY} izOp={izOp} kaynak={CHARGE_POSES[0].source} scale={SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL} />}
        {BULUT_ON && <DepoSimsek depo={simsekDepo} yT={yT} />}
        {BULUT_ON && <KomurSilkme silkT={silkT} silkX={silkX} silkY={silkY} />}
        {REHBER_ON && (
          <>
            <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: PENCERE_W, height: PENCERE_H }, rehberPencereStyle]}>
              <Image source={PENCERE_SRC} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
            </Animated.View>
{TEKIR_POZ.map((q, k) => k === 5 || k === 6 ? null : (
              <Animated.View key={`tekir-${k}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: q.w * TEKIR_S, height: q.h * TEKIR_S }, tekirStil[k]]}>
                <Image source={q.src} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
              </Animated.View>
            ))}
          </>
        )}
        
        {HEDEF_PARILTI && (
          <Animated.View style={[styles.targetGlow, targetGlowStyle]}>
            <LinearGradient pointerEvents="none" colors={["rgba(255,236,170,0)", "rgba(255,226,140,0.55)", "rgba(255,248,214,0.95)"]} locations={[0, 0.75, 1]} style={styles.houseGradFill} />
          </Animated.View>
        )}
        {DURAK_SEFER && (
          <Animated.View pointerEvents="none" style={[styles.burst, recordFlagStyle]}>
            <View style={styles.flagPole} />
            <View style={[styles.flagCloth, { width: 70 }]}><Text style={styles.flagText} numberOfLines={1}>REKOR</Text></View>
          </Animated.View>
        )}
        {ARKADAS_BAYRAK_ON && mode !== "daily" && !raceOn && rakipEtiket.map((e, i) => (
          <RakipBayrak key={`rakip-${i}`} i={i} ids={rakipFlagIds} devrik={rakipDevrik} px={px} platforms={platforms} label={e.label} lift={e.lift} styles={styles} />
        ))}
        {KIS_ON && SHED_FLAKES.map((f, i) => <ShedFlake key={`shed${i}`} f={f} shed={shed} shedX={shedX} shedY={shedY} shedAmt={shedAmt} />)}
        {FAZ2_DUST && (
          <Animated.View style={[styles.burst, dustStyle]}>
            {(roofWx === "kar" ? DUST_SNOW : DUST_PUFFS).map((q, i) => {
              const ang = (q.a * Math.PI) / 180;
              return <View key={i} style={{ position: "absolute", width: q.d, height: q.d, borderRadius: q.d / 2, backgroundColor: q.c,
                left: Math.cos(ang) * q.r - q.d / 2, top: Math.sin(ang) * q.r * 0.45 - q.d / 2 }} />;
            })}
          </Animated.View>
        )}
        {FART_TRIAL && FART_SLOTS.map((i) => <FartPuff key={`fart-${i}`} i={i} puffs={fartPuffs} now={fartNow} cut={fartCut} />)}
        {SPLAT_ON && (
          <Animated.View pointerEvents="none" style={[styles.burst, splatStyle]}>
            {SPLAT_BLOBS.map((b, i) => (
              <View key={i} style={{ position: "absolute", width: b.d, height: b.d * 0.8, borderRadius: b.d / 2, backgroundColor: b.c,
                left: Math.cos(b.a) * b.r - b.d / 2, top: Math.sin(b.a) * b.r * 0.8 - b.d / 2 }} />
            ))}
          </Animated.View>
        )}
        {/* Perfect-landing particle burst */}
        <Animated.View style={[styles.burst, burstStyle]}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const ang = (Math.PI * 2 * i) / 6;
            return (
              <View
                key={i}
                style={[
                  styles.burstDot,
                  { left: Math.cos(ang) * 20, top: Math.sin(ang) * 20 },
                ]}
              />
            );
          })}
        </Animated.View>

        {/* GORSEL-006: temporary single-pose character (same sprite for idle/
            charge/jump/fall/landing until the 5-pose set exists). Drawn after
            the platforms and the back smoke layer, before the front smoke
            layer -- same z-order slot the old layered character had. The old
            layered character (jacket halves, belly, puff, pants, head) is no
            longer part of the render tree. */}
        {SPLAT_ON && (
          <Animated.View pointerEvents="none" style={[styles.burst, fliesStyle]}>
            {[fly0, fly1, fly2].map((st, i) => (
              <Animated.View key={i} style={[{ position: "absolute", left: -3, top: -3, width: 9, height: 7, borderRadius: 4, backgroundColor: "#141414" }, st]} />
            ))}
          </Animated.View>
        )}
        {MARTI_ON && BOLUM_TEMA === "deniz" && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: SIMIT_SIZE, height: SIMIT_SIZE, borderRadius: SIMIT_SIZE / 2, borderWidth: SIMIT_SIZE * 0.28, borderColor: "#b9772f" }, simitStyle]}>
            <View style={{ position: "absolute", left: -SIMIT_SIZE * 0.28, top: -SIMIT_SIZE * 0.28, width: SIMIT_SIZE, height: SIMIT_SIZE, borderRadius: SIMIT_SIZE / 2, borderWidth: 3, borderColor: "#6e3f14", borderStyle: "dotted" }} />
          </Animated.View>
        )}
        {MARTI_ON && BOLUM_TEMA === "carsi" && (
          // Çarşı anahtarı (kodla çizim): halka + gövde + diş, hafif ışıltı.
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: SIMIT_SIZE, height: SIMIT_SIZE }, simitStyle]}>
            <View style={{ position: "absolute", left: SIMIT_SIZE * 0.05, top: SIMIT_SIZE * 0.05, width: SIMIT_SIZE * 0.9, height: SIMIT_SIZE * 0.9, borderRadius: SIMIT_SIZE, backgroundColor: "rgba(255,230,150,0.35)" }} />
            <View style={{ position: "absolute", left: SIMIT_SIZE * 0.12, top: SIMIT_SIZE * 0.3, width: SIMIT_SIZE * 0.36, height: SIMIT_SIZE * 0.36, borderRadius: SIMIT_SIZE, borderWidth: SIMIT_SIZE * 0.08, borderColor: "#c99a2e" }} />
            <View style={{ position: "absolute", left: SIMIT_SIZE * 0.45, top: SIMIT_SIZE * 0.44, width: SIMIT_SIZE * 0.45, height: SIMIT_SIZE * 0.09, backgroundColor: "#c99a2e", borderRadius: 3 }} />
            <View style={{ position: "absolute", left: SIMIT_SIZE * 0.72, top: SIMIT_SIZE * 0.5, width: SIMIT_SIZE * 0.07, height: SIMIT_SIZE * 0.16, backgroundColor: "#c99a2e" }} />
            <View style={{ position: "absolute", left: SIMIT_SIZE * 0.83, top: SIMIT_SIZE * 0.5, width: SIMIT_SIZE * 0.07, height: SIMIT_SIZE * 0.12, backgroundColor: "#c99a2e" }} />
          </Animated.View>
        )}
        {MARTI_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: MARTI_W, height: MARTI_H }, martiStyle]}>
            <Image source={MARTI_SOURCE} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />
          </Animated.View>
        )}
        {MARTI_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, height: 900, backgroundColor: "#2b3a4a", borderTopWidth: 10, borderTopColor: "#9b2d22" }, govdeStyle]}>
            <View style={{ position: "absolute", left: 0, right: 0, top: 70, height: 8, backgroundColor: "#e8e2d0" }} />
          </Animated.View>
        )}
        {MARTI_ON && BOLUM_TEMA === "deniz" && BOLUM_IDX.map((i) => <DenizSlot key={`deniz-${i}`} index={i} platforms={platforms} denizT={denizT} govdeY={govdeY} denizIlk={denizIlk} />)}
        {MARTI_ON && BOLUM_TEMA === "carsi" && BOLUM_IDX.map((i) => <CarsiSlot key={`carsi-${i}`} index={i} platforms={platforms} denizIlk={denizIlk} />)}
        {KURUKAFA_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: SKULL_SIZE, height: SKULL_SIZE }, skullStyle]}>
            {IKSIR_ON ? (
              <>
                <AnimatedNoClipImage source={IKSIR_KIRMIZI} resizeMode="stretch" fadeDuration={0} style={[{ position: "absolute", width: "100%", height: "100%" }, iksirKirmiziStyle]} />
                <AnimatedNoClipImage source={IKSIR_MAVI} resizeMode="stretch" fadeDuration={0} style={[{ position: "absolute", width: "100%", height: "100%" }, iksirMaviStyle]} />
              </>
            ) : <Image source={SKULL_SOURCE} resizeMode="stretch" fadeDuration={0} style={{ width: "100%", height: "100%" }} />}
          </Animated.View>
        )}
        {ISTANBUL_ON && batteryMood && menuOpen && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: BUBBLE_W, height: BUBBLE_H, justifyContent: "flex-start" }, bubbleStyle]} testID="amca-bubble">
            <View style={styles.amcaBubble}>
              <Ico name={batteryMood === "low" ? "battery.25" : "cup.and.saucer.fill"} size={56} color={batteryMood === "low" ? "#c0472b" : "#6e4632"} />
              <Text style={styles.amcaBubbleText}>{batteryMood === "low" ? "Şarjın bitiyor." : "Şarjdayız."}</Text>
            </View>
          </Animated.View>
        )}
        {KURUKAFA_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: SKULL_BADGE_W, height: SKULL_BADGE_H, alignItems: "center", justifyContent: "center" }, skullBadgeStyle]}>
            <DepoZar depo={skullKDepo}>{(k) => (
              <View style={[styles.skullBadge, k > 1 ? styles.skullChipUp : styles.skullChipDown]}>
                <Text style={styles.skullBadgeText}>{k > 1 ? "↔" : "→←"} <DepoSayi depo={skullSolDepo} /></Text>
              </View>
            )}</DepoZar>
          </Animated.View>
        )}
        {DUKKAN_ON && DUKKANLAR.map((d, i) => (
          <Animated.View key={`dukkan-${i}`} pointerEvents="none" testID={`dukkan-${i}`} style={[{ position: "absolute", left: 0, top: 0, width: DK_W, height: DK_H }, dukkanStiller[i]]}>
            {/* Kıvılcım çizimi (kullanıcı kabulü 2026-12-02 "Evet, bağla"): bekleme karesi altta, ikram karesi üstte açılıp kapanır. */}
            <Animated.View style={[{ position: "absolute", left: DK_W - DK_IMG_W, top: 0, width: DK_IMG_W, height: DK_H }, dukkanBekleKareStiller[i]]}>
              <CachedImage source={DUKKAN_KARE[i].bekle} contentFit="fill" style={{ width: DK_IMG_W, height: DK_H }} />
            </Animated.View>
            <Animated.View style={[{ position: "absolute", left: DK_W - DK_IMG_W, top: 0, width: DK_IMG_W, height: DK_H }, dukkanIkramKareStiller[i]]}>
              <CachedImage source={DUKKAN_KARE[i].ikram} contentFit="fill" style={{ width: DK_IMG_W, height: DK_H }} />
            </Animated.View>
            {/* tabela yazısı: görselde boş, yazıyı oyun basar */}
            <View style={{ position: "absolute", left: DK_W - DK_IMG_W + 64, top: 29, width: 64, height: 21, alignItems: "center", justifyContent: "center" }}>
              <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5} style={{ fontSize: 12, fontWeight: "900", color: d.tente }}>{d.tabela}</Text>
            </View>
          </Animated.View>
        ))}
        {DUKKAN_ON && dukkanSoz && (
          <>
            <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 36, height: 36, alignItems: "center", justifyContent: "center" }, dukkanIkramStil]}>
              <Text style={{ fontSize: 28 }}>{dukkanSoz.tur === 0 ? "🍵" : dukkanSoz.tur === 1 ? "🥯" : "💈"}</Text>
            </Animated.View>
            <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 300 }, dukkanSozStil]} testID="dukkan-soz">
              <View style={{ alignSelf: "flex-start", backgroundColor: "#fffdf6", borderRadius: 14, borderWidth: 2, borderColor: "#5a3a22", paddingHorizontal: 12, paddingVertical: 8 }}>
                <Text style={{ fontSize: 28, fontWeight: "800", color: "#3b2a1c" }}>{DUKKANLAR[dukkanSoz.tur].soz}</Text>
              </View>
            </Animated.View>
          </>
        )}
        {CANLI_ON && CANLI_KEDI_ON && raceOn && raceRef.current?.canli && CANLI_BALIK.map((id, i) => (
          <Animated.View key={`balik-${id}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: BALIK_W, height: BALIK_H, borderRadius: 8, borderWidth: 3, borderColor: "#5a3a22", backgroundColor: "#f3e4c4", alignItems: "center", justifyContent: "center" }, balikStiller[i]]}>
            <Text style={{ fontSize: 46 }}>🐟</Text>
          </Animated.View>
        ))}
        {YARIS_ON && raceOn && (raceRef.current?.ghost || raceRef.current?.canli) && (
          <>
            <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: GHOST_POSE.w * GHOST_SCALE, height: GHOST_POSE.h * GHOST_SCALE }, ghostBodyStyle]}>
              <CachedImage source={GHOST_POSE.source} cachePolicy="memory-disk" transition={0} contentFit="fill" style={{ width: "100%", height: "100%" }} />
            </Animated.View>
            {[11, 12, 13, 14, 15, 16].map((k, i) => (
              <Animated.View key={`gk-${k}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: REACTION_POSES[k].w * GHOST_SCALE, height: REACTION_POSES[k].h * GHOST_SCALE }, ghostKareStiller[i]]}>
                <CachedImage source={REACTION_POSES[k].source} cachePolicy="memory-disk" transition={0} contentFit="fill" style={{ width: "100%", height: "100%" }} />
              </Animated.View>
            ))}
            <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: 220, alignItems: "center" }, ghostLabelStyle]}>
              <View style={{ paddingHorizontal: 14, paddingVertical: 4, borderRadius: 18, backgroundColor: "rgba(60,40,120,0.75)" }}>
                <Text style={{ color: "#fff", fontSize: 28, fontWeight: "800" }} numberOfLines={1}>{raceRef.current?.canli ? (raceRef.current.canli.bot ? "TEST RAKİBİ" : raceRef.current.oppName || "Rakip") : `👻 ${raceRef.current?.oppName || "Rakip"}`}</Text>
              </View>
            </Animated.View>
          </>
        )}
        {CANLI_ON && CANLI_KEDI_ON && raceOn && raceRef.current?.canli && (
          <Animated.View pointerEvents="none" testID="canli-kedi" style={[{ position: "absolute", left: 0, top: 0, width: CK_Q.w * TEKIR_S, height: CK_Q.h * TEKIR_S }, canliKediStyle]}>
            <Image source={CK_Q.src} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        )}
        {/* YENİ SİS (2026-12-09): ön tül kuleler ile Amca arasında; Amca sisin önünde (yalnız çizim). */}
        {FENER_ON && SIS_YENI_ON && (
          <SisKatmanlari W={W} H={H} s={CONFIG.cameraZoom} mevsim={bgVariant ?? "normal"} camX={camXR} camY={camYR} op={fenerOp}
            platforms={platforms} standingId={standingPlatformId} charge={charge} phase={phase} chargingPhase={PHASE.CHARGING} katmanlar={[3, 2]} />
        )}
        <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0 }, charOpStyle]}>
        <ChargePoses
          // SATILIK KARAKTER: Mafya Babası'nda Amca'ya özgü kıyafet, çamur, özel gün şapkası ve kömür katmanları çizilmez.
          karakter={ozel ? karakter : undefined}
          mevsim={ozel ? ozelMevsim : null}
          pajama={PIJAMA_ON && !ozel ? pajama : undefined}
          snow={KIS_ON && !ozel ? snowAmt : undefined}
          nose={KIS_ON && !ozel ? noseRed : undefined}
          breath={KIS_ON && !ozel ? breath : undefined}
          winter={KIS_ON && !ozel ? winterWear : undefined}
          rain={YAGMUR_ON && !ozel ? rainWear : undefined}
          rainLayers={YAGMUR_ON && rainMounted && !ozel}
          eventHat={ozel ? null : curEvent?.hat ?? null}
          umbrella={SEMSIYE_ON && !ozel ? umbVis : undefined}
          umbOpen={SEMSIYE_ON && !ozel ? umbOpen : undefined}
          umbFlip={SEMSIYE_ON && !ozel ? umbFlip : undefined}
          offsetX={PIJAMA_ON ? walkX : undefined}
          offsetY={PIJAMA_ON ? walkY : undefined}
          px={px}
          py={py}
          poseCharge={poseCharge}
          scale={SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL}
          feetCenterOffset={SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE}
          feetHalf={PH / 2}
          // GORSEL-017 ROLLBACK-01 (2026-09-23): landing squash disabled --
          // "önce temel oyun güvenilir olsun". Not passing landPulse makes
          // ChargePoses treat pulse as 0 always (see its optional-prop
          // default), so this is a no-op rather than deleting the feature;
          // the withSequence trigger in the landing-contact block still
          // sets landPulse.value, it's just never read by anything now.
          landPulse={FAZ2_SQUASH ? landPulse : undefined}
          halo={FAZ2_HALO}
          strain={OVERCHARGE ? overT : undefined}
          dirty={SPLAT_ON && !ozel ? dirty : undefined}
          tepki={BEDEN_ON ? tepki : undefined}
          tepkiP={BEDEN_ON ? tepkiP : undefined}
          ucusKol={HAREKET_ON && BEDEN_ON ? ucusKol : undefined}
          dalisKay={HAREKET_ON && BEDEN_ON ? dalisKay : undefined}
          dusus={DUSUS_ON ? dusus : undefined}
          komur={BULUT_ON && !ozel ? komur : undefined}
          yalniz={ozel && (karakter === "korsan" || karakter === "mafya" || karakter === "cadi" || karakter === "disko") ? yalnizSV : undefined}
          cali={ozel && karakter === "cadi" ? caliDurum : undefined}
          phase={phase}
          onLoadStart={() => markArtStarted("character")}
          onLoad={() => { poseLoads.current += 1; if (poseLoads.current >= CHARGE_POSES.length) markArtLoaded("character"); }}
          onError={failArt}
        />
        {ozel && karakter === "korsan" && <PapaganKacis x={pgX} y={pgY} t={pgT} faz={pgFaz} yon={pgYon} boy={FART_CHAR_H * 0.32} />}
        {ozel && karakter === "mafya" && <MafyaIsik x={govdeX} y={ayakY} boy={FART_CHAR_H} charge={charge} phase={phase} />}
        {ozel && karakter === "mafya" && <MafyaPara x={paraX} y={paraY} an={paraAn} boy={FART_CHAR_H} />}
        {ozel && karakter === "mafya" && <MafyaTabanca x={paraX} y={paraY} an={tabAn} n={tabN} boy={FART_CHAR_H} />}
        {ozel && karakter === "disko" && <UcanPeruk x={perukX} y={perukY} an={perukAn} boy={FART_CHAR_H} />}
        {BULUT_ON && !ozel && (
          <DikenKatman px={px} py={py} poseCharge={poseCharge} diken={diken} saat={bulutSaat} scale={SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL}
            feetCenterOffset={SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE} feetHalf={PH / 2} renk="#1c1512" komur={komur} tepki={BEDEN_ON ? tepki : undefined} />
        )}
        {BULUT_ON && !ozel && (
          <KomurYuz px={px} py={py} poseCharge={poseCharge} saat={bulutSaat} komur={komur} komurAt={komurAt} duman={duman} tepki={BEDEN_ON ? tepki : undefined}
            scale={SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL} feetCenterOffset={SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE} feetHalf={PH / 2} />
        )}
        {RIG_ON && BEDEN_ON && HAREKET_ON ? (
          <RigAmca px={px} py={py} scale={SPRITE_SCALE * GLOBAL_VISUAL_SCALE * CHAR_SIZE_TRIAL}
            feetCenterOffset={SOLE_CENTER_OFFSET + ANCHOR_SHIFT_PX * SPRITE_SCALE} feetHalf={PH / 2} gor={rigGor} poz={rigPoz} />
        ) : null}
        </Animated.View>
        {/* TUTTUM!: uzanma ve tutma pozları amcanın ÖNÜNDE çizilir (dar kulede bacaklarının arkasında kalıyordu). */}
        {REHBER_ON && [5, 6].map((k) => (
          <Animated.View key={`tekir-on-${k}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: TEKIR_POZ[k].w * TEKIR_S, height: TEKIR_POZ[k].h * TEKIR_S }, tekirStil[k]]}>
            <Image source={TEKIR_POZ[k].src} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        ))}
        {/* KIZARAN YÜZ FENER: sis katmanı amcanın üstünde; ortası açık, şarjla büyür (yalnız çizim). */}
        {FENER_ON && !SIS_YENI_ON && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: FENER_BOY, height: FENER_BOY }, fenerStyle]}>
            <Image source={FENER_KAYNAK} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        )}
        {FENER_ON && SIS_KENAR_ON && !SIS_YENI_ON && (
          // KASILMA-2026-12-07: gölge (shadowRadius 14, yolsuz, genişliği değişen) her karede ekran dışı çiziliyordu.
          // Yerine iki saydam katmanlı sahte parıltı; 0,85 çarpanı renklere gömülü.
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, height: SIS_KENAR_H }, sisKenarStyle]}>
            <View style={{ position: "absolute", left: -14, right: -14, top: -9, bottom: -9, borderRadius: SIS_KENAR_H / 2 + 9, backgroundColor: "rgba(255,179,71,0.22)" }} />
            <View style={{ position: "absolute", left: -6, right: -6, top: -4, bottom: -4, borderRadius: SIS_KENAR_H / 2 + 4, backgroundColor: "rgba(255,179,71,0.38)" }} />
            <View style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, borderRadius: SIS_KENAR_H / 2, backgroundColor: "rgba(255,197,107,0.85)" }} />
          </Animated.View>
        )}
        {/* EDITOR-DUZELTME-2: şarj çubuğu sisin üstünde (sisli bölümde de görünür). */}
        {SARJ_CUBUK_ON && (
          <Animated.View pointerEvents="none" testID="sarj-cubugu"
            style={[{ position: "absolute", left: 0, top: 0, width: SARJ_W, height: SARJ_H, borderRadius: SARJ_W / 2, borderWidth: SARJ_KONTUR,
              borderColor: "#fff8ec", backgroundColor: "rgba(30,20,14,0.55)", overflow: "hidden", justifyContent: "flex-end" }, sarjStyle]}>
            <Animated.View style={[{ width: "100%" }, sarjDolStyle]} />
          </Animated.View>
        )}

      </Animated.View>
  ), dunyaDeps);

  if (PERF_KAYIT_ON) stSira = -1;
  return (
    <View style={styles.root} testID="game-root">
      <StatusBar style="dark" />
      <LinearGradient
        colors={POPUP ? [PU_SKY_TOP, PU_SKY_TOP] : [BG_SKY_TOP_COLOR, BG_SKY_TOP_COLOR]}
        style={styles.fill}
      />

      {/* OYUN_AKISI-002 (2026-09-22): FAR layer (whole image, slow parallax,
          sky + distant skyline) -- see bgFarStyle above. Retired for
          USE_FIXED_PANEL_COURSE: each of the 4 panel paintings already IS a
          full scene (sky/sea/skyline + foreground rooftops in one image), so
          there is no separate far/near split to draw -- see the panel
          rendering inside the world container below. */}
      {KC_ARKA_ON && !POPUP && (
        <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: W, height: H, overflow: "hidden", backgroundColor: "#9cc3e6" }}>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: CU_W * 3, height: CU_H }, kcUzakStyle]}>
            {[0, 1, 2].map((k) => (
              <View key={`kc-uzak-${k}`} style={{ position: "absolute", left: k * CU_W, top: 0, width: CU_W, height: CU_H, transform: k % 2 ? [{ scaleX: -1 }] : undefined }}>
                <Image source={CARSI_UZAK} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0}
                  onLoadStart={k === 0 ? () => markArtStarted("background") : undefined}
                  onLoad={k === 0 ? () => markArtLoaded("background") : undefined} onError={k === 0 ? failArt : undefined} />
                {kcVariant && (
                  <CachedImage source={kcVariant.uzak} cachePolicy="memory-disk" transition={700} contentFit="fill"
                    style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
                )}
              </View>
            ))}
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: H - CS_H + KC_SERIT_IN, width: CS_STEP * 3, height: CS_H }, kcSeritStyle]}>
            {[0, 1, 2].map((k) => (
              <View key={`kc-serit-${k}`} style={{ position: "absolute", left: k * CS_STEP, top: 0, width: CS_STEP, height: CS_H, overflow: "hidden", transform: k % 2 ? [{ scaleX: -1 }] : undefined }}>
                <Image source={CARSI_SERIT} style={{ position: "absolute", left: 0, top: 0, width: CS_W, height: CS_H, opacity: kcVariant ? 0 : 1 }} resizeMode="stretch" fadeDuration={0} />
                {kcVariant && (
                  <CachedImage source={kcVariant.serit} cachePolicy="memory-disk" transition={0} contentFit="fill"
                    style={{ position: "absolute", left: 0, top: 0, width: CS_W, height: CS_H }} />
                )}
              </View>
            ))}
          </Animated.View>
          {/* EDITOR-DUZELTME-2 (oyun-11/12/13): yakın, büyük pencereli çarşı binası kulelerin önündeymiş gibi okunuyordu.
              Şerit üstüne ekran sabit mavi atmosfer örtüsü (uzaklık hissi); kamera/paralaks hızı aynı. */}
          <LinearGradient pointerEvents="none" colors={["rgba(156,195,230,0)", "rgba(156,195,230,0.46)", "rgba(150,188,224,0.40)"]} locations={[0.12, 0.38, 1]}
            style={{ position: "absolute", left: 0, top: H - CS_H + KC_SERIT_IN, width: W, height: CS_H - KC_SERIT_IN }} />
        </View>
      )}
      {!KC_ARKA_ON && !USE_FIXED_PANEL_COURSE && !POPUP && BG_SCROLL_TEST && (
        <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: bgTileW * BG_SCROLL_TILES, height: bgTileH }, bgScrollStyle]} pointerEvents="none">
          {Array.from({ length: BG_SCROLL_TILES }).map((_, k) => (
            <View key={`bg-tile-${k}`} pointerEvents="none"
              style={{ position: "absolute", left: k * bgTileW, top: 0, width: bgTileW, height: bgTileH, transform: k % 2 ? [{ scaleX: -1 }] : undefined }}>
              <Image source={MASTER_NEIGHBORHOOD_SOURCE} resizeMode="stretch" fadeDuration={0}
                onLoadStart={k === 0 ? () => markArtStarted("background") : undefined}
                onLoad={k === 0 ? () => markArtLoaded("background") : undefined}
                onError={k === 0 ? failArt : undefined}
                style={{ width: "100%", height: "100%" }}
              />
              {bgVariant && (
                <CachedImage source={BG_VARIANTS[bgVariant].m} cachePolicy="memory-disk" transition={700} contentFit="fill"
                  style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
              )}
              {!SHOW_BACK_DISTRICT && (
                <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: "100%", marginTop: -1, aspectRatio: BG_IMG_W / BG_LOW_SIL_H }}>
                  <Image source={BG_LOW_SIL_SOURCE} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
                  {bgVariant && (
                    <CachedImage source={BG_VARIANTS[bgVariant].a} cachePolicy="memory-disk" transition={700} contentFit="fill"
                      style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
                  )}
                </View>
              )}
            </View>
          ))}
        </Animated.View>
      )}
      {!KC_ARKA_ON && !USE_FIXED_PANEL_COURSE && !POPUP && !BG_SCROLL_TEST && (
        <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, bgFarStyle]} pointerEvents="none">
          {LIVE_RN_IMAGE ? (
            <Image source={MASTER_NEIGHBORHOOD_SOURCE} resizeMode="stretch" fadeDuration={0}
              onLoadStart={() => markArtStarted("background")}
              onLoad={() => markArtLoaded("background")}
              onError={failArt}
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <CachedImage cachePolicy="memory-disk" priority="high" transition={0}
              source={MASTER_NEIGHBORHOOD_SOURCE}
              onLoadStart={() => markArtStarted("background")}
              onLoad={() => markArtLoaded("background")}
              onError={failArt}
              style={{ width: "100%", height: "100%" }}
              contentFit="fill"
            />
          )}
          {/* REVIZYON-056: back row off -> the far image's own painted roof band,
              mirrored + hazed (no windows read), continues below its bottom so
              a low camera never shows bare sky under the houses. */}
          {!SHOW_BACK_DISTRICT && (
            <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: "100%", marginTop: -1, aspectRatio: BG_IMG_W / BG_LOW_SIL_H }}>
              <Image source={BG_LOW_SIL_SOURCE} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
            </View>
          )}
        </Animated.View>
      )}
      {/* KAR-FILTRE (2026-11-25, "kar filtresini biraz hafiflet"): karda beyaz örtü 0.26 -> 0.12 ve ufuktaki sıcak
          (turuncu) ton kapalı; karlı master zaten kapalı-gri çizim, üst üste binince sahne soluk-sarımsı oluyordu. */}
      {!POPUP && <View style={[styles.backgroundWash, GORUNUM_REV && { opacity: roofWx === "kar" ? 0.12 : 0.26 }]} pointerEvents="none" />}
      {/* REVIZYON-034: very light depth/colour: warm glow toward the horizon,
          deeper blue at the top. Screen-space, under the world + HUD. */}
      {!POPUP && <LinearGradient pointerEvents="none" colors={roofWx === "kar" ? ["rgba(60,110,190,0.08)", "rgba(255,190,120,0)", "rgba(255,170,100,0)"] : ["rgba(30,120,230,0.10)", "rgba(255,190,120,0)", "rgba(255,170,100,0.10)"]}
        locations={[0, 0.5, 1]} style={styles.fill} />}
      {DURAK_SEFER && !POPUP && <Animated.View pointerEvents="none" style={[styles.fill, skyTintStyle]} />}
      {DURAK_SEFER && !POPUP && (
        <Animated.View pointerEvents="none" style={[styles.fill, starsStyle]}>
          {NIGHT_STARS.map((st, i) => (
            <View key={i} style={{ position: "absolute", left: `${st.x}%`, top: `${st.y}%`, width: st.r, height: st.r, borderRadius: st.r / 2, backgroundColor: "#fff6d8", opacity: st.o }} />
          ))}
        </Animated.View>
      )}
      {ISTANBUL_ON && !POPUP && (
        <SkyWeather W={W} H={H} weather={shownWeather} night={nightAmt} moon={moon} active={assetsReady} season={season} />
      )}
      {AMBIENT_ON && !POPUP && (
        <AmbientEvents W={W} H={H} active={assetsReady && !gameOver} onHorn={() => { if (SFX_ON) playSfx("horn_far"); }} />
      )}
      {MARTI_ON && BOLUM_TEMA === "carsi" && (
        <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, overflow: "hidden", backgroundColor: "#9cc3e6" }, carsiBgStyle]}>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: CU_W, height: CU_H }, carsiUzakStyle]}>
            <Image source={CARSI_UZAK} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: H - CS_H, width: CS_W, height: CS_H }, carsiSeritStyle]}>
            <Image source={CARSI_SERIT} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        </Animated.View>
      )}
      {POPUP && (
        <>
          {/* POPUP-002: approved backdrop as one screen-fixed matte (height = screen,
              centred, wider than the screen), then sun and moving clouds. */}
          <Animated.View pointerEvents="none" style={[{ position: "absolute", top: -Math.round((PU_BACKDROP_PAD * H) / (PU_BACKDROP_H - PU_BACKDROP_PAD)),
            left: Math.round((W - (H * PU_BACKDROP_W) / (PU_BACKDROP_H - PU_BACKDROP_PAD)) / 2),
            width: Math.round((H * PU_BACKDROP_W) / (PU_BACKDROP_H - PU_BACKDROP_PAD)), height: Math.round((H * PU_BACKDROP_H) / (PU_BACKDROP_H - PU_BACKDROP_PAD)) }, puBackdropStyle]}>
            <Image source={PU_BACKDROP_SOURCE} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0}
              onLoadStart={() => markArtStarted("background")} onLoad={() => markArtLoaded("background")} onError={failArt} />
          </Animated.View>
          <Animated.View pointerEvents="none" style={[{ position: "absolute", right: 22, top: 86, width: 108, height: 108 }, puSunStyle]}>
            <Image source={PU_SUN_SOURCE} style={{ width: "100%", height: "100%" }} fadeDuration={0} />
          </Animated.View>
          {[[puCloud0, PU_CLOUD_A_SOURCE, 131, 57], [puCloud1, PU_CLOUD_B_SOURCE, 74, 33], [puCloud2, PU_CLOUD_C_SOURCE, 59, 29]].map(([st, src, cw, ch]: any, k) => (
            <Animated.View key={`pu-cloud-${k}`} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: cw, height: ch }, st]}>
              <Image source={src} style={{ width: "100%", height: "100%" }} fadeDuration={0} />
            </Animated.View>
          ))}
        </>
      )}
      <AmbientBirds width={W} height={H} />
      {POPUP && (
        <>
          {/* POPUP-001: the eraser's story on the left -- drawn BEHIND the world
              layer, so it can never cover the character, a platform or a gap. */}
          <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, width: PU_ERASED_W, height: H }}>
            <Image source={PU_ERASED_SOURCE} resizeMode="stretch" fadeDuration={0}
              onLoad={() => markArtLoaded("district")} onError={failArt} style={{ width: "100%", height: "100%" }} />
          </View>
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 8, top: Math.round(H * 0.17), width: 74, height: 87 }, puEraserStyle]}>
            <Image source={PU_ERASER_SOURCE} style={{ width: "100%", height: "100%" }} fadeDuration={0} />
          </Animated.View>
        </>
      )}

      {gameReady && (
        <>
          {/* Scaled world container — everything in world coords lives here */}
          {dunyaAgaci}

      {BULUT_ON && <FlasKatman yT={yT} tepe={hareketAzalt ? 0 : flasTepe(bgVariant ?? "normal", nightHud)} />}
      {ICSES_ON && thought && !gameOver && !menuOpen && (
        <ThoughtBubble key={thought.k} text={thought.text} px={px} py={py} camX={camXR} camY={camYR} />
      )}
      {MAHALLE_ON && speech && !gameOver && !menuOpen && (
        <SpeechBubble key={speech.k} text={speech.text} wx={speech.wx} wy={speech.wy} camX={camXR} camY={camYR} screenW={W} />
      )}

      {/* REVIZYON-022: opaque asset-ready cover; blocks the first frame (and
          input, see charge-surface) until background/district/character loaded. */}
      {coverMounted && (
        <Animated.View testID="asset-ready-cover" pointerEvents={assetsReady ? "none" : "auto"} style={[{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, backgroundColor: OPENING_SKY, overflow: "hidden" }, coverStyle]}>
          <StartCover W={W} H={H} />
        </Animated.View>
      )}

      {/* Full-screen touch layer */}
      <View
        testID="charge-surface"
        style={styles.touch}
        onStartShouldSetResponder={() => !gameOver && assetsReady && !menuOpen}
        onResponderGrant={onPressIn}
        onResponderRelease={onPressOut}
        onResponderTerminate={cancelCharge}
      />

      {BUILD_TAG !== "" && !FAZ1_UI && (
        <View pointerEvents="none" style={{ position: "absolute", left: 6, top: insets.top + 4, paddingHorizontal: 4, backgroundColor: "rgba(0,0,0,0.45)", borderRadius: 4, zIndex: 50 }}>
          <Text style={{ color: "#fff", fontSize: 10 }}>{BUILD_TAG}</Text>
        </View>
      )}
      {PERF_PROBE && <PerfProbeOverlay top={insets.top + 4} sv={{ pFrames, pHitch, pHitchBig, pAirFrames, pAirHitch, pListAir, pHitchNearList, pMaxMs, pHitchIdle, pHitchCharge, pHitchDead, pEvAppear, pEvGone, pEvMove, pListNoHouse, pHitchAppear, pHitchGone, pHitchMove, pHitchListOnly, pHitchNoEvent }} />}
      {ISTANBUL_ON && !POPUP && <PrecipLayer W={W} H={H} weather={shownWeather} active={assetsReady} season={season} />}
      {GORUNUM_REV && !POPUP && (
        <LinearGradient pointerEvents="none" colors={["rgba(58,36,24,0)", "rgba(58,36,24,0.38)"]}
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "16%" }} />
      )}
      {SFX_ON && assetsReady && (
        <Pressable
          testID="sfx-toggle"
          accessibilityRole="button"
          accessibilityLabel={sfxMuted ? "Sesi aç" : "Sesi kapat"}
          onPress={() => { toggleSfx(); showToast(sfxMuted ? "Ses açık" : "Ses kapalı"); }}
          hitSlop={12}
          style={({ pressed }) => [styles.sfxBtn, sfxMuted && styles.sfxBtnMuted, { top: insets.top + 30 }, pressed && styles.playBtnPressed]}
        >
          {/* Kullanıcı: "belirsiz" + "o simgeyi değiştirelim" -> iOS hoparlör simgesi; dokununca kısa yazı. */}
          <Ico name={sfxMuted ? "speaker.slash.fill" : "speaker.wave.2.fill"} size={18} color="#fff8ec" />
        </Pressable>
      )}
      {YARIS_ON && raceOn && (
        <Pressable
          testID="race-quit"
          accessibilityRole="button"
          accessibilityLabel="Yarıştan çık"
          onPress={askQuitRace}
          hitSlop={12}
          style={({ pressed }) => [styles.sfxBtn, { right: undefined, left: 14, top: insets.top + 30 }, pressed && styles.playBtnPressed]}
        >
          <Ico name="xmark" size={18} color="#fff8ec" />
        </Pressable>
      )}
      {MARTI_ON && <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: "#fffaf0" }, flasStyle]} />}
      {CANLI_ON && raceOn && <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: "#141b2e" }, canliPerdeStil]} />}
      {/* Score HUD (EDITOR-DUZELTME: sisli bölümde açık renk + koyu gölge; rekor geçilince "YENİ REKOR!") */}
      {!gameOver && assetsReady && !menuOpen && !raceResult && <View style={[styles.hud, { top: insets.top + 24 }]} onLayout={(e) => { const l = e.nativeEvent.layout; setHudBottom(l.y + l.height); }}>
        <Text style={[styles.scoreText, (POPUP || nightHud || fogHud) && styles.puScoreText, fogHud && styles.fogHudShadow, raceOn && raceRef.current?.canli ? { opacity: 0 } : null]} testID="score-value">
          <DepoSayi depo={skorDepo} />
        </Text>
        <Text style={[styles.bestText, (POPUP || nightHud || fogHud) && styles.puBestText, fogHud && styles.fogHudShadow, yeniRekorHud && styles.newRecordHud]} testID="best-value">
          {yeniRekorHud ? "YENİ REKOR!" : <>{`${FAZ1_UI ? (mode === "daily" ? "GÜNÜN REKORU" : "REKOR") : "BEST"} `}{rekorGecildi ? <DepoSayi depo={skorDepo} /> : best}</>}
        </Text>
        {MEYDAN_ON && (challenge || OYUN_SONU_TEST) && <Text style={styles.challengeChip}>Hedef {challenge?.target ?? 99}</Text>}
        {OYUN_SONU_TEST && <Text style={[styles.skullChip, styles.skullChipUp]}>🎲 GENİŞ kuleler %20 · 5 zıplama</Text>}
        {OYUN_SONU_TEST && <Text style={styles.dailyChip}>📅 Günün haritası · 23 Kasım</Text>}
        {KURUKAFA_ON && ZAR_SERIT_ON && <DepoZar depo={skullKDepo}>{(k) => (
          <Text style={[styles.skullChip, k > 1 ? styles.skullChipUp : styles.skullChipDown]} testID="skull-hud">
            🎲 {k > 1 ? "Geniş kuleler!" : "Dar kuleler!"} <DepoSayi depo={skullSolDepo} /> zıplama
          </Text>
        )}</DepoZar>}
        {DAILY_MAP && mode === "daily" && score > 0 && <Text style={styles.dailyChip}>📅 Günün haritası · {todayLabel()}</Text>}
      </View>}

      {/* GORSEL-017 HOTFIX-01 (2026-09-23): was gated on __DEV__ alone, which
          is true in every dev-client/Expo-Go build (including on a real
          iPhone) -- so this telemetry line rendered on-device regardless of
          DEBUG_MODE. Now requires DEBUG_MODE too, matching every other
          debug surface in this file. */}
      {DEBUG_MODE && __DEV__ && lastJump && (
        <View pointerEvents="none" style={{ position: "absolute", top: insets.top + 116, alignSelf: "center", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.85)" }}>
          <Text style={{ color: "#26383b", fontSize: 12 }}>Son basış: {lastJump.ms} ms · Güç: %{lastJump.percent} · Görsel: %{lastJump.visualPercent} · İlk kare: {lastJump.pressToFirstFrameMs}ms</Text>
        </View>
      )}

      {/* GÜNÜN HARİTASI v2 (2026-11-12, kullanıcı: "serbest oyun / günün oyun
          sekmelerini kendin değiştiremiyorsun ... onun değişmesi gerekir"):
          tur başında (ilk zıplamadan önce) sol üstte mod seçici; dokununca
          harita hemen o moda geçer, oynamak ya da düşmek gerekmez. */}
      {DAILY_MAP && score === 0 && !gameOver && assetsReady && (
        <View pointerEvents="box-none" style={[styles.modeSegWrap, { top: insets.top + 112 }]}>
        <View style={styles.modeSeg} testID="mode-tabs">
          {(["free", "daily"] as const).map((m) => (
            <Pressable
              key={m}
              testID={`mode-tab-${m}`}
              hitSlop={6}
              onPress={() => { if (mode !== m) switchMode(m); }}
              style={[styles.modeSegBtn, mode === m && styles.modeSegBtnOn]}
            >
              <Text style={[styles.modeSegText, mode === m && styles.modeSegTextOn]}>{m === "free" ? "🎲 Serbest" : `📅 ${todayLabel()}`}</Text>
            </Pressable>
          ))}
        </View>
        </View>
      )}
      {/* Hint (only before first jump) */}
      {score === 0 && !gameOver && assetsReady && !raceOn && !menuOpen && !raceResult && runsDone < 3 && (
        <View style={styles.hint}>
          {FAZ1_UI ? (
            <View style={styles.hintPill}>
              <Text style={styles.hintPillText}>Basılı tut… bırak, zıpla!</Text>
            </View>
          ) : (
            <Text style={[styles.hintText, POPUP && styles.puHintText]}>Hold to charge · Release to jump</Text>
          )}
        </View>
      )}

      {DURAK_SEFER && !gameOver && <DepoGoster depo={stopDepo}>{(stopBanner) => (
        <Animated.View key={`stop-${stopBanner.key}`} entering={FadeIn.duration(180)} exiting={FadeOut.duration(260)} pointerEvents="none"
          style={[styles.stopBannerWrap, { top: insets.top + 108 }]}>
          <View style={[styles.stopSign, stopBanner.pier && styles.stopSignPier]}>
            <Text style={[styles.stopTitle, stopBanner.pier && styles.stopTitlePier]}>{stopBanner.title}</Text>
            {stopBanner.sub !== "" && <Text style={[styles.stopSignSub, stopBanner.pier && styles.stopSignSubPier]}>{stopBanner.sub}</Text>}
          </View>
        </Animated.View>
      )}</DepoGoster>}
      {REHBER_ON && tekirKart && (
        <Animated.View entering={FadeIn.duration(350)} exiting={FadeOut.duration(400)} pointerEvents="none"
          style={{ position: "absolute", left: 20, right: 20, top: hudBottom != null ? Math.max(insets.top + 64, hudBottom + 8) : insets.top + 120, alignItems: "center" }}>
          <View style={{ backgroundColor: "#fbf6ea", padding: 8, paddingBottom: 10, borderRadius: 6, transform: [{ rotate: "-2deg" }], shadowColor: "#000", shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, width: Math.min(W - 40, 420) }}>
            <CachedImage source={TEKIR_KART} style={{ width: Math.min(W - 40, 420) - 16, height: ((Math.min(W - 40, 420) - 16) * 840) / 1200, borderRadius: 3 }} contentFit="cover" transition={0} cachePolicy="memory-disk" />
            <Text style={{ marginTop: 6, textAlign: "center", fontSize: 17, fontWeight: "800", color: "#7a3b1d" }}>🐈 Tekir'in penceresi</Text>
            <Text style={{ textAlign: "center", fontSize: 14, color: "#5a4a3a" }}>"Demek buraya getiriyormuşsun beni..."</Text>
          </View>
        </Animated.View>
      )}
      {!gameOver && !menuOpen && <DepoGoster depo={kuralDepo}>{(kuralBant) => (
        <Animated.View key={`kural-${kuralBant.k}`} entering={FadeInDown.duration(220)} exiting={FadeOut.duration(320)} pointerEvents="none"
          style={[styles.kuralWrap, { top: hudBottom != null ? Math.max(insets.top + 64, hudBottom + 10) : insets.top + 150 }]} testID="kural-bandi">
          <View style={styles.kuralBox}>
            <Text style={styles.kuralBaslik} numberOfLines={1} adjustsFontSizeToFit>{kuralBant.baslik}</Text>
            <Text style={styles.kuralAlt} numberOfLines={1} adjustsFontSizeToFit>{kuralBant.alt}</Text>
          </View>
        </Animated.View>
      )}</DepoGoster>}
      {toast && (
        <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(300)} pointerEvents="none"
          style={[styles.toastWrap,
            gameOver ? (goCardBottom != null ? { top: goCardBottom + (goInfo.newRecord ? 22 : 8) } : { bottom: insets.bottom + 24 })
              : menuOpen ? { bottom: insets.bottom + 24 }
              : { top: hudBottom != null ? Math.max(insets.top + 64, hudBottom + 8) : insets.top + 150 }]}>
          <Text style={styles.toastText} numberOfLines={gameOver ? 2 : 3} ellipsizeMode="tail">{toast}</Text>
        </Animated.View>
      )}
      {POSTCARDS_ON && arrivalCard !== null && POSTCARDS[arrivalCard - 1] && !gameOver && (
        <Animated.View key={`arr-${arrivalCard}`} entering={FadeIn.duration(220)} exiting={FadeOut.duration(300)} pointerEvents="none"
          style={[styles.arrivalCard, { top: insets.top + 96 }]}>
          <View style={styles.arrivalImg}>
            <CachedImage source={POSTCARDS[arrivalCard - 1].source} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} contentFit="fill" transition={0} cachePolicy="memory-disk" />
          </View>
          <Text style={styles.arrivalText}>📮 {POSTCARDS[arrivalCard - 1].name}</Text>
        </Animated.View>
      )}
      {DURAK_SEFER && !gameOver && <DepoGoster depo={bridgeDepo}>{(bridgeStrip) => (
        <View pointerEvents="none" style={[styles.bridgeWrap, { top: insets.top + 176 }]} testID="bridge-strip">
          <View style={styles.bridgePill}>
            <Text style={styles.bridgeName}>🌉 {bridgeStrip.name}</Text>
            <View style={styles.bridgeRow}>
              <Text style={styles.bridgeSide}>{bridgeStrip.from}</Text>
              <View style={styles.bridgeTrack}>
                <View style={[styles.bridgeFill, { width: `${Math.round(bridgeStrip.progress * 100)}%` }]} />
              </View>
              <Text style={styles.bridgeSide}>{bridgeStrip.to}</Text>
            </View>
          </View>
        </View>
      )}</DepoGoster>}
      {DURAK_SEFER && pierFx > 0 && !gameOver && <PierConfetti key={`pier-${pierFx}`} W={W} H={H} onDone={() => setPierFx(0)} />}
      {/* PERFECT! popup */}
      <DepoPop depo={popDepo} styles={styles} ustDepo={DURAK_SEFER ? (stopDepo as unknown as Depo<unknown>) : undefined} />

      {/* Debug overlay */}
      {DEBUG_MODE && (
        <View
          style={[styles.debug, { top: insets.top + 60 }]}
         
          testID="debug-overlay"
        >
          <Text style={styles.debugText}>charge {debug.charge}%</Text>
          <Text style={styles.debugText}>vx {debug.vx}</Text>
          <Text style={styles.debugText}>vy {debug.vy}</Text>
          <Text style={styles.debugText}>next dist {debug.dist}</Text>
          <Text style={styles.debugText}>next width {debug.width}</Text>
          <Text style={styles.debugText}>land offset {debug.offset}</Text>
          <Text style={styles.debugText}>fps {debug.fps}</Text>
          <Text style={styles.debugText}>frame p50/p95 {debug.p50}/{debug.p95}ms</Text>
          <Text style={styles.debugText}>dropped {debug.dropped}</Text>
        </View>
      )}

      {/* Game Over — KARTPOSTAL (2026-11-16) */}
      {/* EDITOR-DUZELTME: düşüş geri bildirimi (yalnız yazı; kart bundan sonra gelir) */}
      {TERLIK_FIRLAT_ON && terlik && gameOver && (mafya
        ? <TerlikFirlat key={`terlik-${terlik.k}`} startX={terlik.x} W={W} H={H} img={MAFYA_BANKNOT_1} oran={1 / MAFYA_BANKNOT_1_ORAN} boy={110} silinir />
        : cadi
        ? null
        : korsan
        ? <TerlikFirlat key={`terlik-${terlik.k}`} startX={terlik.x} W={W} H={H} img={KORSAN_HARITA} oran={1 / KORSAN_HARITA_ORAN} boy={90} yapisir />
        : disko
        ? <TerlikFirlat key={`terlik-${terlik.k}`} startX={terlik.x} W={W} H={H} img={DISKO_PERUK_CAM} oran={1 / DISKO_PERUK_CAM_ORAN} boy={120} yapisir />
        : <TerlikFirlat key={`terlik-${terlik.k}`} startX={terlik.x} W={W} H={H} />)}
      {TERLIK_FIRLAT_ON && cadi && cadiSupurge && <TerlikFirlat key={`supurge-${cadiSupurge.k}`} startX={cadiSupurge.x} startY={cadiSupurge.y} sc0={cadiSupurge.y == null ? 0.12 : 0.55} W={W} H={H} img={CADI_SUPURGE} oran={1 / CADI_SUPURGE_ORAN} boy={110} buyu />}
      {/* CADI: süpürge çarpınca ekran kristal küreye döner, Cadı yüzünü cama dayar */}
      {TERLIK_FIRLAT_ON && cadi && cadiSupurge && <CadiKure key={`kure-${cadiSupurge.k}`} W={W} H={H} kapan={gameOver && !goBekle} />}
      {/* KORSAN: harita cama yapışır (X çatlağın ortasında), papağan kaçar */}
      {/* DİSKO: peruk cama yapışır, camda renkli ışıklar döner (DISKO-PERUK) */}
      {TERLIK_FIRLAT_ON && terlik && gameOver && disko && <DiskoIsik key={`disko-${terlik.k}`} W={W} H={H} />}
      {/* MAFYA: patron kodese düşer; kart arkasında çatlak izi kalmaz */}
      {TERLIK_FIRLAT_ON && terlik && gameOver && mafya && <MafyaKodes key={`mafya-${terlik.k}`} W={W} H={H} kapan={!goBekle} />}
      {TERLIK_FIRLAT_ON && terlik && gameOver && !mafya && !cadi && <TerlikCatlakIz key={`terlik-iz-${terlik.k}`} W={W} H={H} />}
      {golge && gameOver && (
        <GolgeIsBirakti key={`golge-${golge.k}`}
          fromX={golge.fx} fromY={golge.fy} toX={golge.tx} toY={golge.ty} boy={FART_CHAR_H * CONFIG.cameraZoom} z={CONFIG.cameraZoom} camX={camXR} camY={camYR} />
      )}
      {fallMsg && gameOver && (
        <Animated.View key={`dusus-${fallMsg.k}`} entering={FadeIn.duration(140)} exiting={FadeOut.duration(220)} pointerEvents="none"
          style={[styles.fallMsgWrap, { left: Math.max(12, Math.min(W - 192, fallMsg.x - 90)), top: H * 0.62 }]}>
          <Text style={styles.fallMsgText}>{fallMsg.text}</Text>
        </Animated.View>
      )}
      {gameOver && FAZ1_UI && !goBekle && (
        <Pressable style={[styles.overlay, styles.goOverlay, { paddingTop: insets.top + 70 }]} testID="game-over-overlay"
          onPress={() => { if (Date.now() - goAtRef.current >= HIZLI_TEKRAR_MS) restart(); }}>
          <Animated.View entering={FadeInDown.duration(250)} onStartShouldSetResponder={() => true} style={[styles.pcWrap, styles.goWrap, { maxHeight: Math.min(H - (insets.top + 70) - insets.bottom - 86, 0.6 * H) }]}
            onLayout={(e) => { const l = e.nativeEvent.layout; setGoCardBottom(l.y + l.height); }}>
            <View style={[styles.pcTilt, styles.goShrink]}>
            {/* KASILMA-DUSUS (2026-12-07): kartın yolsuz gölgesi + yuvarlak köşe kırpması her karede ekran dışı çiziliyordu.
                Bitiş kartında gerçek gölge yerine iki katmanlı sahte gölge, kırpma yalnız ince posta şeridinde. */}
            <View pointerEvents="none" style={{ position: "absolute", left: -4, right: -4, top: 6, bottom: -12, borderRadius: 12, backgroundColor: "rgba(42,27,18,0.10)" }} />
            <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 4, bottom: -6, borderRadius: 8, backgroundColor: "rgba(42,27,18,0.16)" }} />
            <View style={[styles.pcCard, styles.goShrink, styles.goCardHafif]}>
              <View style={[styles.pcAirmail, styles.goAirmailUst]}>
                {Array.from({ length: 18 }).map((_, k) => <View key={k} style={[styles.pcStripe, { backgroundColor: k % 2 ? "#1f4e79" : "#c0472b" }]} />)}
              </View>
              <ScrollView style={styles.goScroll} bounces={false} showsVerticalScrollIndicator={false}>
              <View style={[styles.pcInner, styles.goInner]}>
                <Text style={[styles.pcGreeting, styles.goGreeting]} numberOfLines={1} adjustsFontSizeToFit>İstanbul'dan selamlar</Text>
                <Text style={[styles.pcLabel, styles.goSmLabel]}>{DAILY_MAP && mode === "daily" ? `GÜNÜN HARİTASI · ${todayLabel()}` : "SKOR"}</Text>
                <CountUp to={score} style={[styles.pcScore, styles.goScore]} />
                <Text style={[styles.pcBest, styles.goSmBest]} testID="final-best">
                  {goInfo.newRecord
                    ? goInfo.prevBest > 0 ? `Önceki rekor ${goInfo.prevBest}` : "İlk rekorun"
                    : best - score > 0 ? `Rekora ${best - score} puan kaldı · Rekor ${best}` : `Rekor ${best}${best === score && score > 0 ? " · rekora eşitledin" : ""}`}
                </Text>
                {golge && (
                  <Text style={{ color: "#6e4632", fontSize: 13, fontWeight: "700", textAlign: "center", marginTop: 2 }} numberOfLines={1} adjustsFontSizeToFit testID="golge-satiri">Ben {score}, gölgem {score + 1}.</Text>
                )}
                {BULUT_ON && (yildirimSay > 0 || vurSay > 0) && (
                  <Text style={{ color: "#8a8a8a", fontSize: 11, textAlign: "center", marginTop: 2 }} numberOfLines={1} adjustsFontSizeToFit testID="yildirim-satiri">{yildirimSay === 0 ? `Yıldırım ${vurSay} kez çarptı.` : vurSay > 0 ? `Yıldırım ${yildirimSay} kez ıskaladı, ${vurSay} kez çarptı.` : `Yıldırım ${yildirimSay} kez ıskaladı.`}</Text>
                )}
                {ARKADAS_BAYRAK_ON && rakipSonuc && mode !== "daily" && (
                  <Text style={styles.rakipSonuc} numberOfLines={1} adjustsFontSizeToFit testID="rival-line">{rakipSonuc}</Text>
                )}
            {MEYDAN_ON && challenge ? (
              <View style={[styles.goInfoPill, score > challenge.target ? styles.challengeWin : styles.challengeLose]} testID="challenge-result">
                <Text style={styles.goInfoMain}>
                  {score > challenge.target ? `Geçtin! ${score} > ${challenge.target} 🎉` : score === challenge.target ? `Berabere: ${score}` : `Hedef ${challenge.target} · ${challenge.target - score} kule eksik`}
                </Text>
              </View>
            ) : DURAK_SEFER ? (
              <View style={[styles.pcLine, styles.goSmLine]} testID="stop-summary">
                <Text style={[styles.pcHand, styles.goSmHand]} numberOfLines={1} adjustsFontSizeToFit>
                  📍 {runEnd.stops > 0 ? `${stopName(runEnd.stops)} · ` : ""}{nextStopLine(runEnd.lastTower)}
                </Text>
                {(() => {
                  // OYNANIS-2026-11-26: sıradaki durağa ilerleme çubuğu + o durağın kartpostalı (açılmadıysa bulanık).
                  const k = stopsPassed(runEnd.lastTower) + 1;
                  const bas = k === 1 ? 0 : stopTowerId(k - 1);
                  const ilerleme = Math.max(0, Math.min(1, (runEnd.lastTower - bas) / Math.max(1, stopTowerId(k) - bas)));
                  const kart = POSTCARDS_ON ? POSTCARDS.find((c) => c.stop === k) : undefined;
                  const acik = !!kart && unlocked.includes(k);
                  return (
                    <View style={styles.goNextRow} testID="next-stop-progress">
                      {kart && (
                        <View style={styles.goNextCard}>
                          <CachedImage source={kart.source} style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }} contentFit="cover" blurRadius={acik ? 0 : 12} transition={0} />
                          {!acik && <Text style={styles.goNextQ}>?</Text>}
                        </View>
                      )}
                      <View style={styles.goNextBar}><View style={[styles.goNextFill, { width: `${Math.round(ilerleme * 100)}%` }]} /></View>
                    </View>
                  );
                })()}
                {LAKAP_ON && lakapText && (
                  <Text style={[styles.lakapLine, styles.goSmLakap]} numberOfLines={1} adjustsFontSizeToFit testID="lakap-line">🏷️ Lakabın: {lakapText}</Text>
                )}
                {POSTCARDS_ON && runNewCards.length > 0 && (
                  <Text style={styles.goInfoNew}>📮 Yeni kartpostal: {runNewCards.map((k) => POSTCARDS[k - 1]?.name).join(", ")}</Text>
                )}
              </View>
            ) : null}
            {MEYDAN_ON && incoming.length > 0 && (
              <Pressable style={({ pressed }) => [styles.friendPill, pressed && styles.playBtnPressed]} onPress={() => playIncoming(incoming[0])} testID="incoming-challenge">
                <Text style={styles.friendPillText}>{incoming[0].race ? `🏁 ${incoming[0].from || "Bir arkadaşın"} sana 2 dakikalık meydan okudu: ${incoming[0].score}. kule` : `${incoming[0].from || "Bir arkadaşın"} sana meydan okudu: ${incoming[0].score} puan`}</Text>
                <Text style={styles.friendPillGo}>Oyna ›</Text>
              </Pressable>
            )}
            {MEYDAN_ON && friendResults.length > 0 && (
              <Pressable
                style={({ pressed }) => [styles.goInfoPill, raceOutcome(friendResults[0]) < 0 ? styles.challengeLose : styles.challengeWin, pressed && styles.playBtnPressed]}
                onPress={() => { GameCenter.removeChallenge(friendResults[0].matchID); setFriendResults((l) => l.slice(1)); }}
                testID="friend-result"
              >
                <Text style={styles.goInfoMain}>
                  {friendResults[0].race
                    ? `🏁 ${friendResults[0].replier || "Arkadaşın"} meydan okumanı oynadı: ${friendResults[0].reply ?? 0}. kule (sen ${friendResults[0].score}) — ${raceOutcome(friendResults[0]) < 0 ? "seni geçti!" : raceOutcome(friendResults[0]) === 0 ? "berabere" : "geçemedi 🎉"}`
                    : `${friendResults[0].replier || "Arkadaşın"} senin ${friendResults[0].score} puanını oynadı: ${friendResults[0].reply ?? 0} — ${(friendResults[0].reply ?? 0) > friendResults[0].score ? "seni geçti!" : (friendResults[0].reply ?? 0) === friendResults[0].score ? "berabere" : "geçemedi 🎉"}`}
                </Text>
                <Text style={styles.goInfoNew}>tamam ✓</Text>
              </Pressable>
            )}
            {QUIP_ON && <View style={styles.bubble}>
              <Text style={styles.bubbleText} testID="game-over-line">{quip}</Text>
              <View style={styles.bubbleTail} />
            </View>}
                {IPUCU_ON && ipucu && !(MEYDAN_ON && challenge) && (
                  <Text style={styles.goIpucu} testID="ipucu-line">💡 {ipucu}</Text>
                )}
                <Pressable
                  testID="play-again-button"
                  style={({ pressed }) => [styles.trPlayBtn, styles.pcTicket, styles.goPlayBtn, pressed && styles.playBtnPressed]}
                  onPress={restart}
                >
                  <View pointerEvents="none" style={[styles.pcNotch, { left: -9 }]} /><View pointerEvents="none" style={[styles.pcNotch, { right: -9 }]} />
                  <Text style={styles.playBtnText}>{MEYDAN_ON && challenge ? "Aynı haritada tekrar" : "Bir daha"}</Text>
                </Pressable>
                {satisAni && (
                  <Pressable testID="satis-ani" onPress={() => setKarakterOpen(true)} hitSlop={8} style={{ alignSelf: "center", marginTop: 6 }}>
                    <Text style={[styles.goLink, { marginTop: 0 }]}>{`▶ ${SATIS_AD[satisAni]} nasıl düşer?`}</Text>
                  </Pressable>
                )}
                {MEYDAN_ON && challenge && (
                  <Pressable onPress={leaveChallenge} hitSlop={8}>
                    <Text style={styles.goLink}>Serbest oyuna dön</Text>
                  </Pressable>
                )}
                <View style={[styles.pcIconRow, styles.goSmIconRow]}>
                  {SHARE_CARD_ON && Platform.OS === "ios" && (
                    <Pressable testID="share-card" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => setShareOpen(true)}>
                      <View style={[styles.pcIconCircle, styles.goSmIcon]}><Ico name="square.and.arrow.up" size={22} color="#2f7d4f" /></View>
                      <Text style={styles.pcIconLabel}>Paylaş</Text>
                    </Pressable>
                  )}
                  {MEYDAN_ON && (
                    <Pressable testID="challenge-share" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={YARIS_ON ? startMeydan : () => { setSheetMode("score"); askChallenge(); }}>
                      <View style={[styles.pcIconCircle, styles.goSmIcon]}><Ico name="flag.2.crossed.fill" size={22} color="#c0472b" /></View>
                      <Text style={styles.pcIconLabel}>Meydan oku</Text>
                    </Pressable>
                  )}
                  {GAME_CENTER_ON && GameCenter.gameCenterAvailable && (
                    <Pressable testID="leaderboard-button" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={openLeaderboard}>
                      <View style={[styles.pcIconCircle, styles.goSmIcon]}><Ico name="trophy.fill" size={22} color="#b8862b" /></View>
                      <Text style={styles.pcIconLabel}>Sıralama</Text>
                    </Pressable>
                  )}
                </View>
                {MENU_ON && (
                  <Pressable onPress={() => { restart(); setMenuOpen(true); }} hitSlop={8} testID="go-menu" style={[styles.linkRow, styles.goSmLink]}>
                    <Ico name="house.fill" size={14} color="#c0472b" />
                    <Text style={[styles.goLink, { marginTop: 0 }]}>Ana menü</Text>
                  </Pressable>
                )}
              </View>
              </ScrollView>
            </View>
            {/* Pul: mevcut Galata kartpostalı */}
            <View pointerEvents="none" style={[styles.pcStamp, styles.goStamp]}>
              <CachedImage source={PC_STAMP} contentFit="cover" style={{ width: "100%", height: "100%" }} />
            </View>
            {/* Amcanın ifadeli kafası, çıkartma */}
            <View pointerEvents="none" style={[styles.pcSticker, styles.goSticker]}>
              {(() => {
                const sev = goInfo.newRecord ? "rec" : score === 0 || score < best * 0.3 ? "low" : "mid";
                if (!goYagmur || ozel) return (
                  <CachedImage source={mafya ? MAFYA_ETIKET : cadi ? CADI_ETIKET : korsan ? KORSAN_ETIKET : disko ? DISKO_ETIKET : PC_STICKER[sev]} contentFit="fill"
                    style={{ position: "absolute", width: 84, height: 84 * 1103 / 516, left: -7, top: -5 }} />
                );
                // EDITOR-DUZELTME: koşudaki yağmur kıyafeti (kasket + mont) ile aynı Amca; mevcut poz + kasket görselleri.
                const p = PC_STICKER_YAGMUR[sev];
                const k = 84 / 516;
                return (
                  <>
                    <CachedImage source={p.src} contentFit="fill" style={{ position: "absolute", width: 84, height: 84 * p.h / 516, left: -7, top: -5 }} />
                    <CachedImage source={RAIN_CAP_SOURCE} contentFit="fill"
                      style={{ position: "absolute", left: -7 + RAIN_CAP_BOX.x * k, top: -5 + RAIN_CAP_BOX.y * k, width: RAIN_CAP_BOX.w * k, height: RAIN_CAP_BOX.h * k }} />
                  </>
                );
              })()}
            </View>
            {goInfo.newRecord && <Postmark delay={countUpMs(score)} styles={styles} small />}
            </View>
          </Animated.View>
        </Pressable>
      )}

      {/* PAYLAŞIM KARTPOSTALI (2026-11-18): oyun sonu kartının üstünde, ekranın tamamı */}
      {SHARE_CARD_ON && gameOver && shareOpen && (() => {
        const k = runEnd.stops;
        const trNow = new Date(Date.now() + 3 * 3600 * 1000);
        const hh = String(trNow.getUTCHours()).padStart(2, "0");
        const mm = String(trNow.getUTCMinutes()).padStart(2, "0");
        return (
          <ShareSheet
            score={score}
            newRecord={goInfo.newRecord}
            place={reachedLine(k)}
            photo={POSTCARDS_ON && k >= 1 && k <= POSTCARDS.length ? POSTCARDS[k - 1].source : PC_STAMP}
            sticker={mafya ? MAFYA_ETIKET : cadi ? CADI_ETIKET : korsan ? KORSAN_ETIKET : disko ? DISKO_ETIKET : goInfo.newRecord ? PC_STICKER.rec : score === 0 || score < best * 0.3 ? PC_STICKER.low : PC_STICKER.mid}
            // Hava yazılmaz: Apple Weather verisi paylaşılan görselde de atıf ister.
            stamp={`${trNow.getUTCDate()} ${TR_MONTHS_TITLE[trNow.getUTCMonth()]}, İstanbul`}
            time={`${hh}:${mm}`}
            lakap={LAKAP_ON ? lakapText : null}
            onClose={() => setShareOpen(false)}
          />
        );
      })()}
      {HANIM_ON && hanim && !shareOpen && !menuOpen && (
        <HanimBanner text={hanim} top={insets.top + 6} onClose={() => { if (hanimTimer.current) clearTimeout(hanimTimer.current); setHanim(null); }} />
      )}
      {MENU_ON && menuOpen && assetsReady && !gameOver && (
        <View style={[styles.menuOverlay, { paddingTop: insets.top + (H < 760 ? 22 : 38) }]} testID="start-menu">
          {/* TASARIM 2026-11-16: başlık gökyüzünde, kart küçük; amca ve kuleler aşağıda görünür kalır. */}
          <Text style={styles.menuTitle} onPress={OZEL_GUN_TEST_TAP ? () => { setEventTest((v) => (v + 1 >= OZEL_GUN_TEST_ORDER.length ? -1 : v + 1)); setEventDay(todaysEvent()); } : undefined} suppressHighlighting>BYZANTION</Text>
          {curEvent ? null : <Text style={styles.menuSub}>Çatıdan çatıya</Text>}
          {BUILD_TAG !== "" && <Text style={styles.menuTag}>{BUILD_TAG}</Text>}
          {curEvent && (
            <Animated.View key={curEvent.id} entering={FadeIn.duration(320)} style={styles.eventPill} testID="event-pill">
              <Text style={styles.eventPillText} numberOfLines={1} adjustsFontSizeToFit>{curEvent.title}{eventTest >= 0 ? " (önizleme)" : ""}</Text>
            </Animated.View>
          )}
          {/* KARTPOSTAL MENÜ (2026-11-16): oyun sonuyla aynı dil — hava postası şeridi, pul, bilet "Oyna". */}
          {/* EDITOR-DUZELTME: kart Amca'nın üstüne binerse üst kenarından küçülür (en az %72); Amca tamamen görünür. */}
          <Animated.View style={[styles.pcWrap, menuKartOlcek < 1 && { transform: [{ scale: menuKartOlcek }], transformOrigin: "top" }]}
            onLayout={(e) => { const l = e.nativeEvent.layout; setMenuKart({ y: l.y, h: l.height }); }}>
            <View style={styles.pcTiltR}>
              <View style={styles.pcCard}>
                <View style={styles.pcAirmail}>
                  {Array.from({ length: 18 }).map((_, k) => <View key={k} style={[styles.pcStripe, { backgroundColor: k % 2 ? "#1f4e79" : "#c0472b" }]} />)}
                </View>
                <View style={[styles.pcInner, { paddingTop: 10, paddingBottom: 8 }]}>
                  {/* EDITOR-DUZELTME-2: rekor ve hava ayrı satırlarda; hava yazısı okunur boyutta. */}
                  {best > 0 && (
                    <View style={styles.pcMenuRow}>
                      <Text style={[styles.pcBest, { marginBottom: 0, fontSize: 17 }]}>Rekor {best}</Text>
                    </View>
                  )}
                  {DURAK_SEFER && mode === "free" && gununHedefi && gununHedefi.date === todayKey() && (
                    <View style={styles.pcMenuRow}>
                      <Text style={[styles.pcBest, { marginBottom: 0, fontSize: 15 }]} numberOfLines={1} adjustsFontSizeToFit testID="menu-gunun-hedefi">
                        {gununHedefi.done ? "Bugünün hedefi tamam ✓" : `Bugünün hedefi: ${stopName(gununHedefi.stop)}`}
                      </Text>
                    </View>
                  )}
                  <View style={[styles.pcMenuRow, styles.pcWeatherLine]}>
                  {ISTANBUL_ON && (
                    <Pressable
                      testID="menu-weather"
                      disabled={!WEATHER_TEST_TAP || !GameCenter.denemeKurulumu}
                      hitSlop={6}
                      onPress={() => setWeatherTest((i) => (i + 1 >= WEATHER_TEST_CYCLE.length ? -1 : i + 1))}
                      onLongPress={() => setSceneTest((k) => (k + 1) % 3)}
                      style={styles.pcWeatherRow}
                    >
                      <Ico name={shownWeather?.kind === "yagmur" ? "cloud.rain.fill" : shownWeather?.kind === "kar" ? "cloud.snow.fill" : shownWeather?.kind === "sis" ? "cloud.fog.fill"
                        : shownWeather?.wind ? "wind" : shownWeather?.kind === "bulutlu" ? "cloud.fill" : isNightNow ? (moon.full ? "moon.stars.fill" : "moon.fill") : "sun.max.fill"} size={16} color="#1f4e79" />
                      <Text style={styles.pcWeatherText} numberOfLines={1} adjustsFontSizeToFit>
                        {shownWeather ? weatherStamp(shownWeather, TR_MONTHS_TITLE) : "İstanbul"}{isNightNow && moon.full ? ", dolunay" : ""}{testEntry?.season ? `, ${trKucuk(SEASON_NAME[testEntry.season])}` : ""}{shownWeather?.test || sceneTest ? " (deneme)" : ""}
                      </Text>
                    </Pressable>
                  )}
                  {ISTANBUL_ON && shownWeather?.src === "apple" && !shownWeather.test && (
                    <Pressable hitSlop={6} onPress={() => Linking.openURL(shownWeather.legalUrl || "https://weatherkit.apple.com/legal-attribution.html").catch(() => {})} testID="weather-attribution">
                      <Text style={styles.pcWeatherAttr}>{"\uF8FF"}Weather</Text>
                    </Pressable>
                  )}
                  </View>
                  {MEYDAN_ON && incoming.length > 0 && (
                    <Pressable style={({ pressed }) => [styles.friendPill, pressed && styles.playBtnPressed]} onPress={() => playIncoming(incoming[0])} testID="menu-incoming">
                      <Text style={styles.friendPillText}>{incoming[0].race ? `${incoming[0].from || "Bir arkadaşın"} sana 2 dakikalık meydan okudu: ${incoming[0].score}. kule` : `${incoming[0].from || "Bir arkadaşın"} sana meydan okudu: ${incoming[0].score} puan`}</Text>
                      <Text style={styles.friendPillGo}>Oyna ›</Text>
                    </Pressable>
                  )}
                  <Pressable testID="menu-play" style={({ pressed }) => [styles.trPlayBtn, styles.iconBtn, styles.pcTicket, { marginTop: 8 }, pressed && styles.playBtnPressed]} onPress={() => { setMenuOpen(false); havaBekliyorRef.current = true; setTimeout(() => rehberYerlesRef.current(), 300); }}>
                    <View pointerEvents="none" style={[styles.pcNotch, { left: -9 }]} /><View pointerEvents="none" style={[styles.pcNotch, { right: -9 }]} />
                    <Ico name="play.fill" size={20} color="#fff8ec" />
                    <Text style={styles.playBtnText}>Oyna</Text>
                  </Pressable>
                  {YARIS_ON && MEYDAN_ON && (
                    <Pressable testID="menu-race" style={({ pressed }) => [styles.modeBtn, styles.iconBtn, pressed && styles.playBtnPressed]} onPress={startMeydan}>
                      <Ico name="flag.2.crossed.fill" size={18} color="#c0472b" />
                      <Text style={[styles.modeBtnText, { color: "#c0472b" }]}>Meydan oku · 2 dakika</Text>
                    </Pressable>
                  )}
                  {CANLI_ON && YARIS_ON && (
                    <Pressable testID="menu-canli" style={({ pressed }) => [styles.modeBtn, styles.iconBtn, pressed && styles.playBtnPressed]} onPress={() => setCanliLobi({ asama: "secim", kalan: 0 })}>
                      <Ico name="person.2.fill" size={18} color="#1f4e79" />
                      <Text style={[styles.modeBtnText, { color: "#1f4e79" }]}>Canlı yarış</Text>
                    </Pressable>
                  )}
                  <View style={[styles.pcIconRow, { marginTop: 10 }]}>
                    {MEYDAN_ON && (
                      <Pressable testID="menu-code" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => { setCodeError(""); setCodeOpen(true); }}>
                        <View style={[styles.pcIconCircle, styles.pcIconCircleSm]}><Ico name="key.fill" size={22} color="#6e4632" /></View>
                        <Text style={styles.pcIconLabel}>Kod gir</Text>
                      </Pressable>
                    )}
                    {GAME_CENTER_ON && GameCenter.gameCenterAvailable && (
                      <Pressable testID="menu-leaderboard" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={openLeaderboard}>
                        <View style={[styles.pcIconCircle, styles.pcIconCircleSm]}><Ico name="trophy.fill" size={22} color="#b8862b" /></View>
                        <Text style={styles.pcIconLabel}>Sıralama</Text>
                      </Pressable>
                    )}
                    {POSTCARDS_ON && (
                      <Pressable testID="menu-album" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => setAlbumOpen(true)}>
                        <View style={[styles.pcIconCircle, styles.pcIconCircleSm]}><Ico name="envelope.fill" size={22} color="#c0472b" /></View>
                        <Text style={styles.pcIconLabel}>Kartpostal {unlocked.length}/{POSTCARDS.length}</Text>
                      </Pressable>
                    )}
                    {MAHALLE_ON && (
                      <Pressable testID="menu-cats" style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => setCatBook(true)}>
                        <View style={[styles.pcIconCircle, styles.pcIconCircleSm]}><Ico name="pawprint.fill" size={22} color="#c77a2c" /></View>
                        <Text style={styles.pcIconLabel}>Kediler {cats.length}/{KEDI_ADLARI.length}</Text>
                      </Pressable>
                    )}
                  </View>
                  {KARAKTER_ON && (GameCenter.gameCenterAvailable || MAFYA_TEST_ACIK) && (
                    <Pressable testID="menu-karakter" onPress={() => setKarakterOpen(true)} hitSlop={6}
                      style={({ pressed }) => [styles.linkRow, { alignSelf: "center", marginTop: 8 }, pressed && styles.playBtnPressed]}>
                      <Ico name="person.crop.circle" size={20} color="#b5482c" />
                      <Text style={[styles.goLink, { marginTop: 0, color: "#b5482c" }]}>{ozel ? `Karakter: ${KARAKTERLER.find((x) => x.id === karakter)?.ad}` : "Karakter değiştir"}</Text>
                    </Pressable>
                  )}
                  {/* App Store 1.5 + 5.1.1: iletişim ve gizlilik politikası oyunun içinden açılabilsin. */}
                  <Pressable testID="menu-destek" onPress={() => Linking.openURL(DESTEK_URL).catch(() => {})} hitSlop={8} style={{ alignSelf: "center", marginTop: 10 }}>
                    <Text style={[styles.goLink, { marginTop: 0, fontSize: 13, color: "#9a7a66" }]}>Destek ve gizlilik</Text>
                  </Pressable>
                </View>
              </View>
              <View pointerEvents="none" style={styles.pcStamp}>
                <CachedImage source={PC_STAMP} contentFit="cover" style={{ width: "100%", height: "100%" }} />
              </View>
            </View>
          </Animated.View>
        </View>
      )}
      {YARIS_ON && raceOn && (
        <RaceHud raceRef={raceRef} ghostRef={ghostRef} towerRef={lastTowerRef} tick={advanceGhost} onTimeUp={endRace} bottom={insets.bottom + 14} top={insets.top + 200} />
      )}
      {YARIS_ON && raceResult && (
        <View style={styles.overlay} testID="race-result">
          {/* KARTPOSTAL YARIŞ SONU (2026-11-16): iki küçük kartpostal, kazanana damga. */}
          <Animated.View entering={FadeInDown.duration(380)} style={styles.pcWrap}>
            <View style={styles.pcTilt}>
              <View style={styles.pcCard}>
                <View style={styles.pcAirmail}>
                  {Array.from({ length: 18 }).map((_, k) => <View key={k} style={[styles.pcStripe, { backgroundColor: k % 2 ? "#1f4e79" : "#c0472b" }]} />)}
                </View>
                <View style={styles.pcInner}>
                  {raceResult.canli && (() => {
                    const c = raceResult.canli;
                    const win = c.kazanan === BEN;
                    const rakipKazandi = c.kazanan === RAKIP;
                    return (
                      <View testID="canli-sonuc" style={{ alignSelf: "stretch", alignItems: "center" }}>
                        <Text style={styles.pcGreetingC} numberOfLines={1} adjustsFontSizeToFit>Canlı yarış · 25. kule</Text>
                        <Text style={[styles.pcVerdict, { color: win ? "#2f7d32" : "#c0472b" }]} numberOfLines={1} adjustsFontSizeToFit>{c.ayrildi ? "Rakip ayrıldı" : win ? "Kazandın!" : `${raceResult.oppName || "Rakip"} kazandı`}</Text>
                        <View style={styles.pcMiniRow}>
                          <View style={[styles.pcMini, { transform: [{ rotate: "-3deg" }] }]}>
                            <Text style={styles.pcMiniWho} numberOfLines={1}>Sen</Text>
                            <Text style={styles.pcMiniBig} numberOfLines={1} adjustsFontSizeToFit>{Math.min(c.ben, CANLI_BITIS)}. kule</Text>
                            {win && <Postmark delay={250} styles={styles} label="KAZANDI" small />}
                          </View>
                          <View style={[styles.pcMini, { transform: [{ rotate: "3deg" }] }]}>
                            <Text style={styles.pcMiniWho} numberOfLines={1} adjustsFontSizeToFit>{raceResult.oppName || "Rakip"}</Text>
                            <Text style={styles.pcMiniBig} numberOfLines={1} adjustsFontSizeToFit>{Math.min(c.rakip, CANLI_BITIS)}. kule</Text>
                            {rakipKazandi && <Postmark delay={250} styles={styles} label="KAZANDI" small />}
                          </View>
                        </View>
                        {c.ayrildi && <Text style={[styles.pcHand, { fontSize: 16 }]}>{raceResult.oppName || "Rakip"} yarıştan ayrıldı</Text>}
                        {SKOR_ON && !!c.skorId && !!skorTablo[c.skorId] && (
                          <Text testID="canli-skor-ara" style={[styles.pcHand, { fontSize: 18, marginTop: 6 }]} numberOfLines={1} adjustsFontSizeToFit>
                            Aranızda: Sen {skorTablo[c.skorId].g} – {skorTablo[c.skorId].m} {raceResult.oppName || "Rakip"}
                          </Text>
                        )}
                        {CANLI_KEDI_ON && <Text style={[styles.pcHand, { fontSize: 20, marginTop: 6 }]}>🐈 {kediSonucMetni(c.kedi)}</Text>}
                        <Pressable style={({ pressed }) => [styles.trPlayBtn, styles.iconBtn, styles.pcTicket, { marginTop: 12 }, pressed && styles.playBtnPressed]} onPress={() => { if (c.test) startRace({ canli: true, oppName: "TEST RAKİBİ" }); else { closeRace(); setMenuOpen(true); setCanliLobi({ asama: "secim", kalan: 0 }); } }} testID="canli-tekrar">
                          <View pointerEvents="none" style={[styles.pcNotch, { left: -9 }]} /><View pointerEvents="none" style={[styles.pcNotch, { right: -9 }]} />
                          <Ico name="arrow.counterclockwise" size={18} color="#fff8ec" />
                          <Text style={styles.playBtnText}>{c.test ? "Tekrar yarış" : "Yeni canlı yarış"}</Text>
                        </Pressable>
                      </View>
                    );
                  })()}
                  {!raceResult.canli && (<>
                  {(() => {
                    const { me, opp, oppName } = raceResult;
                    const out = opp ? compareRace(me, opp) : 0;
                    const title = !opp ? "Yarış bitti" : out > 0 ? "Kazandın!" : out < 0 ? `${oppName || "Rakip"} kazandı` : "Berabere";
                    const color = !opp ? "#2a1b12" : out > 0 ? "#2f7d32" : out < 0 ? "#c0472b" : "#6e4632";
                    const mini = (who: string, r: RaceSummary, win: boolean, ghost: boolean, tilt: string) => (
                      <View style={[styles.pcMini, { transform: [{ rotate: tilt }] }, ghost && { opacity: 0.8 }]}>
                        <Text style={styles.pcMiniWho} numberOfLines={1}>{ghost ? "👻 " : ""}{who}</Text>
                        <Text style={styles.pcMiniBig} numberOfLines={1} adjustsFontSizeToFit>{r.far}. kule</Text>
                        <Text style={styles.pcMiniSmall}>en iyi {r.best} puan</Text>
                        <Text style={styles.pcMiniSmall}>{r.runs} deneme</Text>
                        {win && <Postmark delay={250} styles={styles} label="KAZANDI" small />}
                      </View>
                    );
                    return (
                      <>
                        <Text style={styles.pcGreetingC} numberOfLines={1} adjustsFontSizeToFit>2 dakikalık meydan okuma</Text>
                        <Text style={[styles.pcVerdict, { color }]} numberOfLines={1} adjustsFontSizeToFit>{title}</Text>
                        {!opp && <Text style={[styles.pcHand, { fontSize: 16 }]}>Arkadaşına gönder, hayaletinle yarışsın</Text>}
                        <View style={styles.pcMiniRow}>
                          {mini("Sen", me, !!opp && out > 0, false, "-3deg")}
                          {opp && mini(oppName || "Rakip", opp, out < 0, true, "3deg")}
                        </View>
                        <Text style={styles.raceNote}>Kazanan: tek koşuda en uzak kule · eşitlikte en iyi puan</Text>
                      </>
                    );
                  })()}
                  {MEYDAN_ON && (
                    <Pressable style={({ pressed }) => [styles.trPlayBtn, styles.iconBtn, styles.pcTicket, { marginTop: 12 }, pressed && styles.playBtnPressed]} onPress={() => { setSheetMode("race"); askChallenge(); }} testID="race-send">
                      <View pointerEvents="none" style={[styles.pcNotch, { left: -9 }]} /><View pointerEvents="none" style={[styles.pcNotch, { right: -9 }]} />
                      <Ico name="paperplane.fill" size={18} color="#fff8ec" />
                      <Text style={styles.playBtnText}>Arkadaşına gönder</Text>
                    </Pressable>
                  )}
                  <View style={styles.pcIconRow}>
                    <Pressable style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => startRace({ seed: raceResult.seed, ghost: decodeRace(raceResult.race), oppName: "Önceki sen" })} testID="race-self-ghost">
                      <View style={styles.pcIconCircle}><Ico name="arrow.counterclockwise" size={22} color="#6e4632" /></View>
                      <Text style={styles.pcIconLabel}>Hayaletinle tekrar</Text>
                    </Pressable>
                    <Pressable style={({ pressed }) => [styles.pcIconBtn, pressed && styles.playBtnPressed]} onPress={() => startRace({})} testID="race-new">
                      <View style={styles.pcIconCircle}><Ico name="flag.checkered" size={22} color="#1f4e79" /></View>
                      <Text style={styles.pcIconLabel}>Yeni meydan okuma</Text>
                    </Pressable>
                  </View>
                  </>)}
                  <Pressable onPress={() => { closeRace(); setMenuOpen(true); }} hitSlop={8} testID="race-close" style={styles.linkRow}>
                    <Ico name="house.fill" size={14} color="#c0472b" />
                    <Text style={[styles.goLink, { marginTop: 0 }]}>Ana menü</Text>
                  </Pressable>
                </View>
              </View>
              <View pointerEvents="none" style={styles.pcStamp}>
                <CachedImage source={PC_STAMP} contentFit="cover" style={{ width: "100%", height: "100%" }} />
              </View>
            </View>
          </Animated.View>
        </View>
      )}
      {CANLI_ON && canliLobi && (() => {
        const l = canliLobi;
        // Apple: kısıt bilgisi yalnız giriş yapılmış oyuncuda geçerli (girişsiz simülatörde true döner).
        const kisitli = !!gcPlayer?.authenticated && GameCenter.multiplayerRestricted();
        const yok = !GameCenter.realMatchAvailable;
        const kapali = kisitli || yok;
        return (
          <View style={[styles.albumOverlay, { zIndex: 95 }]} testID="canli-lobi">
            <View style={styles.albumCard}>
              {l.asama === "secim" && (<>
                <Text style={styles.albumTitle}>Canlı yarış</Text>
                <Text style={styles.albumSub}>25. kuleye ilk varan kazanır{CANLI_KEDI_ON ? " · Kedi kimin?" : ""}</Text>
                {kisitli && <Text style={styles.friendMsg} testID="canli-kisitli">{KISITLI_NOT}</Text>}
                {yok && !kisitli && <Text style={styles.friendMsg}>Bu sürümde Game Center canlı yarışı yok.</Text>}
                {!!l.not && <Text style={styles.friendMsg} testID="canli-not">{l.not}</Text>}
                {SKOR_ON && skorListe(skorTablo).length > 0 && (
                  <View testID="canli-skor" style={styles.skorKutu}>
                    <Text style={styles.skorBaslik}>Arkadaşlarla skor · kim kaç kez kazandı</Text>
                    <View style={styles.skorSatir}>
                      <Text style={[styles.skorAd, styles.skorEtiket]}>Rakip</Text>
                      <Text style={[styles.skorSayi, styles.skorEtiket]}>Sen</Text>
                      <Text style={[styles.skorSayi, styles.skorEtiket]}>O</Text>
                    </View>
                    {skorListe(skorTablo).slice(0, 6).map((r) => (
                      <View key={r.id} style={styles.skorSatir}>
                        <Text style={styles.skorAd} numberOfLines={1}>{r.ad}</Text>
                        <Text style={[styles.skorSayi, r.g > r.m && { color: "#2f7d32" }]}>{r.g}</Text>
                        <Text style={[styles.skorSayi, r.m > r.g && { color: "#c0472b" }]}>{r.m}</Text>
                      </View>
                    ))}
                  </View>
                )}
                <Pressable testID="canli-davet" disabled={kapali} style={({ pressed }) => [styles.modeBtn, styles.iconBtn, kapali && { opacity: 0.45 }, pressed && styles.playBtnPressed]} onPress={() => canliAra("invite")}>
                  <Ico name="person.crop.circle.badge.plus" size={18} color="#c0472b" />
                  <Text style={styles.modeBtnText}>Arkadaşını davet et</Text>
                </Pressable>
                <Pressable testID="canli-rastgele" disabled={kapali} style={({ pressed }) => [styles.modeBtn, styles.iconBtn, kapali && { opacity: 0.45 }, pressed && styles.playBtnPressed]} onPress={() => canliAra("auto")}>
                  <Ico name="shuffle" size={18} color="#c0472b" />
                  <Text style={styles.modeBtnText}>Rastgele rakip</Text>
                </Pressable>
                {CANLI_TEST_RAKIP_IZIN && (
                  <Pressable testID="canli-test" style={({ pressed }) => [styles.modeBtn, styles.iconBtn, pressed && styles.playBtnPressed]} onPress={() => { setCanliLobi(null); startRace({ canli: true, oppName: "TEST RAKİBİ" }); }}>
                    <Ico name="iphone" size={18} color="#1f4e79" />
                    <Text style={[styles.modeBtnText, { color: "#1f4e79" }]}>Test rakibi (tek telefon)</Text>
                  </Pressable>
                )}
                <Pressable testID="canli-vazgec" style={({ pressed }) => [styles.modeBtn, pressed && styles.playBtnPressed]} onPress={canliVazgec}>
                  <Text style={styles.modeBtnText}>Vazgeç</Text>
                </Pressable>
              </>)}
              {l.asama === "araniyor" && (<>
                <Text style={styles.albumTitle}>Rakip aranıyor…</Text>
                <Text style={styles.albumSub}>Bulunamazsa tek kişilik oyuna dönülür</Text>
                <Text style={{ fontSize: 56, fontWeight: "900", color: "#c0472b", textAlign: "center", marginVertical: 8 }} testID="canli-sayac">{l.kalan}</Text>
                <Pressable testID="canli-vazgec" style={({ pressed }) => [styles.modeBtn, pressed && styles.playBtnPressed]} onPress={canliVazgec}>
                  <Text style={styles.modeBtnText}>Vazgeç</Text>
                </Pressable>
              </>)}
              {l.asama === "baglaniyor" && (<>
                <Text style={styles.albumTitle}>Rakibe bağlanılıyor…</Text>
                <Text style={styles.albumSub} numberOfLines={1}>{l.rakip || "Rakip"}</Text>
                <Pressable testID="canli-vazgec" style={({ pressed }) => [styles.modeBtn, pressed && styles.playBtnPressed]} onPress={canliVazgec}>
                  <Text style={styles.modeBtnText}>Vazgeç</Text>
                </Pressable>
              </>)}
              {l.asama === "geri" && (<>
                <Text style={styles.albumTitle} numberOfLines={1} adjustsFontSizeToFit>Rakip: {l.rakip || "Rakip"}</Text>
                <Text style={styles.albumSub}>25. kuleye ilk varan kazanır</Text>
                <Text style={{ fontSize: 88, fontWeight: "900", color: "#c0472b", textAlign: "center" }} testID="canli-geri-sayim">{Math.max(1, l.kalan)}</Text>
              </>)}
            </View>
          </View>
        );
      })()}
      {MEYDAN_ON && friendSheet && (
        <View style={styles.albumOverlay} testID="friend-sheet">
          <View style={styles.albumCard}>
            <Text style={styles.albumTitle}>Kime meydan okuyalım?</Text>
            <Text style={styles.albumSub}>{sheetMode === "race" && raceResult ? `2 dakikalık meydan okumanı (${raceResult.me.far}. kule) ve hayaletini gönder` : `${score} puanını ve bu haritayı gönder`}</Text>
            <ScrollView style={{ maxHeight: 360, marginTop: 8 }}>
              {friendsMsg && <Text style={styles.friendMsg}>{friendsMsg}</Text>}
              {friends.map((f) => (
                <Pressable key={f.id} disabled={sendingTo !== null} style={({ pressed }) => [styles.friendRow, pressed && styles.playBtnPressed]} onPress={() => sendToFriend(f)}>
                  <View style={styles.friendAvatar}><Text style={styles.friendAvatarText}>{(f.alias || f.name || "?").slice(0, 1).toUpperCase()}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.friendName} numberOfLines={1}>{f.alias || f.name}</Text>
                    {f.score != null && <Text style={styles.friendScore}>🏆 En yüksek: {f.score} puan</Text>}
                  </View>
                  <Text style={styles.friendGo}>{sendingTo === f.id ? "…" : "Gönder ›"}</Text>
                </Pressable>
              ))}
            </ScrollView>
            {sheetMode === "score" && (
              <View style={styles.goCodeRow} testID="challenge-code-show">
                <Text style={styles.goCodeLabel}>Harita kodu</Text>
                <Text style={styles.goCodeValue} selectable>{makeCode(seedRef.current, score)}</Text>
                <Pressable
                  testID="copy-code"
                  hitSlop={10}
                  style={({ pressed }) => [styles.goCopyBtn, pressed && styles.playBtnPressed]}
                  onPress={() => {
                    const ok = GameCenter.copyText(makeCode(seedRef.current, score));
                    setCopied(ok);
                    if (copiedTimer.current) clearTimeout(copiedTimer.current);
                    copiedTimer.current = setTimeout(() => setCopied(false), 1500);
                  }}
                >
                  <Ico name={copied ? "checkmark" : "doc.on.doc"} size={16} />
                </Pressable>
              </View>
            )}
            <Pressable style={({ pressed }) => [styles.modeBtn, styles.iconBtn, pressed && styles.playBtnPressed]} onPress={() => { setFriendSheet(false); shareChallenge(); }}>
              <Ico name="square.and.arrow.up" size={17} color="#c0472b" />
              <Text style={styles.modeBtnText}>Kodu paylaş (WhatsApp, mesaj…)</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.modeBtn, pressed && styles.playBtnPressed]} onPress={() => setFriendSheet(false)}>
              <Text style={styles.modeBtnText}>Kapat</Text>
            </Pressable>
          </View>
        </View>
      )}
      {MEYDAN_ON && codeOpen && (
        <View style={styles.albumOverlay} testID="code-modal">
          <View style={styles.albumCard}>
            <Text style={styles.albumTitle}>🔑 Meydan okuma kodu</Text>
            <Text style={styles.albumSub}>Arkadaşının gönderdiği kodu yaz ya da mesajın tamamını yapıştır (örn. 1K9Z0QX-37)</Text>
            <TextInput
              value={codeText}
              onChangeText={(t) => { setCodeText(t); setCodeError(""); }}
              autoCapitalize="characters"
              autoCorrect={false}
              placeholder="KOD-PUAN"
              placeholderTextColor="#b8a17e"
              style={styles.codeInput}
              onSubmitEditing={startChallenge}
              returnKeyType="go"
              autoFocus
            />
            {codeError !== "" && <Text style={styles.codeError}>{codeError}</Text>}
            <Pressable style={({ pressed }) => [styles.trPlayBtn, pressed && styles.playBtnPressed]} onPress={startChallenge}>
              <Text style={styles.playBtnText}>Aynı haritada başla</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.modeBtn, pressed && styles.playBtnPressed]} onPress={() => setCodeOpen(false)}>
              <Text style={styles.modeBtnText}>Vazgeç</Text>
            </Pressable>
          </View>
        </View>
      )}
      {KARAKTER_ON && karakterOpen && <KarakterKart styles={styles} ilkOnizle={gameOver ? satisAni : null} golgeAcik={golgeAcik} onGolgeAcik={setGolgeAcik} secili={karakter} sahip={karakterSahip} onSec={setKarakter} onSahip={setKarakterSahip} onClose={() => setKarakterOpen(false)} />}
      {MAHALLE_ON && catBook && (
        <View style={styles.albumOverlay} testID="cat-book">
          <View style={styles.albumCard}>
            <Text style={styles.albumTitle}>🐈 Kedi defteri</Text>
            <Text style={styles.albumSub}>{cats.length}/{KEDI_ADLARI.length} · kedilerin yanına in</Text>
            <ScrollView contentContainerStyle={styles.albumGrid}>
              {KEDI_ADLARI.map((name, n) => {
                const met = cats.includes(name);
                const gor = kediGorunumNo(n);
                return (
                  <View key={name} style={styles.albumItem}>
                    {met ? (
                      <View style={[styles.albumImg, { backgroundColor: "#f6ead2", alignItems: "center", justifyContent: "center" }]}>
                        <Image source={gor === 0 ? KEDI_SOURCE : gor === 1 ? KEDI_GRI_SOURCE : KEDI_YENI[gor - 2].src} style={{ width: "86%", height: "70%" }} resizeMode="contain" fadeDuration={0} />
                      </View>
                    ) : (
                      <View style={[styles.albumImg, styles.albumLocked]}><Text style={styles.albumLockedText}>?</Text></View>
                    )}
                    <Text style={styles.albumName}>{met ? name : "???"}</Text>
                  </View>
                );
              })}
            </ScrollView>
            <Pressable style={({ pressed }) => [styles.trPlayBtn, pressed && styles.playBtnPressed]} onPress={() => setCatBook(false)}>
              <Text style={styles.playBtnText}>Kapat</Text>
            </Pressable>
          </View>
        </View>
      )}
      {POSTCARDS_ON && albumOpen && (
        <View style={styles.albumOverlay} testID="album">
          <View style={styles.albumCard}>
            <Text style={styles.albumTitle}>📮 Kartpostallar</Text>
            <Text style={styles.albumSub}>{unlocked.length}/{POSTCARDS.length} · her durakta bir kart</Text>
            <ScrollView contentContainerStyle={styles.albumGrid}>
              {POSTCARDS.map((pc) => {
                const open = unlocked.includes(pc.stop);
                return (
                  <Pressable key={pc.stop} style={styles.albumItem} disabled={!open} onPress={() => setBigCard(pc.stop)}>
                    {open ? (
                      <View style={styles.albumImg}>
                        <CachedImage source={pc.source} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} contentFit="fill" transition={0} cachePolicy="memory-disk" />
                      </View>
                    ) : (
                      <View style={[styles.albumImg, styles.albumLocked]}><Text style={styles.albumLockedText}>?</Text></View>
                    )}
                    <Text style={styles.albumName}>{open ? pc.name : `${stopTowerId(pc.stop)}. kule`}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Pressable style={({ pressed }) => [styles.trPlayBtn, pressed && styles.playBtnPressed]} onPress={() => { setBigCard(null); setAlbumOpen(false); }}>
              <Text style={styles.playBtnText}>Kapat</Text>
            </Pressable>
          </View>
        </View>
      )}
      {POSTCARDS_ON && albumOpen && bigCard !== null && POSTCARDS[bigCard - 1] && (
        <Pressable style={styles.bigCardOverlay} onPress={() => setBigCard(null)} testID="big-card">
          <View style={styles.bigCardFrame}>
            <View style={styles.bigCardImg}>
              <CachedImage source={POSTCARDS[bigCard - 1].source} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} contentFit="fill" transition={0} cachePolicy="memory-disk" />
              <View style={styles.bigCardStamp}>
                <Text style={styles.bigCardName}>{POSTCARDS[bigCard - 1].name}</Text>
                <Text style={styles.bigCardSub}>{POSTCARDS[bigCard - 1].sub}</Text>
              </View>
            </View>
            <Text style={styles.bigCardNote}>“{POSTCARDS[bigCard - 1].note}”</Text>
            <Text style={styles.bigCardSign}>— Amcadan selamlar</Text>
          </View>
        </Pressable>
      )}
      {gameOver && !FAZ1_UI && (
        <View style={styles.overlay} testID="game-over-overlay">
          <View style={styles.card}>
            <Text style={styles.gameOverTitle}>Game Over</Text>
            <Text style={styles.statLabel}>SCORE</Text>
            <Text style={styles.statValue} testID="final-score">
              {score}
            </Text>
            <Text style={styles.finalBest} testID="final-best">
              BEST {best}
            </Text>
            <Text style={styles.gameOverLine} testID="game-over-line">
              {GAME_OVER_LINE}
            </Text>
            {FRAME_DIAG && SHOW_DIAG_TEXT && diagText !== "" && (
              <Text testID="r068-diag" style={{ fontSize: 9, color: "#333", marginBottom: 8 }}>{diagText}</Text>
            )}
            <Pressable
              testID="play-again-button"
              style={({ pressed }) => [
                styles.playBtn,
                pressed && styles.playBtnPressed,
              ]}
              onPress={restart}
            >
              <Text style={styles.playBtnText}>Play Again</Text>
            </Pressable>
          </View>
        </View>
      )}
        </>
      )}
      {DEBUG_MODE && __DEV__ && showArtTiming && (
        <View style={styles.artTiming}>
          <Text style={styles.artLoadingText}>Görsel yükleme ölçümü</Text>
          <Text style={styles.artTimingText}>Başlangıç → hazır / yükleme olayı süresi</Text>
          {([["background", "Manzara"], ["bricks", "Tuğla"], ["character", "Karakter"]] as const).map(([id, label]) => {
            const clock = artTimings;
            const end = clock.ends[id];
            const start = clock.starts[id];
            return <Text key={id} style={styles.artTimingText}>{label}: {end === undefined ? "Yükleme bildirimi bekleniyor" : `${Math.round(end)} ms`} / {start === undefined || end === undefined ? "—" : `${Math.round(end - start)} ms`}</Text>;
          })}
          <Text style={styles.artTimingText}>{artReady ? `Tüm görseller hazır: ${Math.round(Math.max(...Object.values(artTimings.ends)))} ms` : "Ölçüm sürüyor; oyuna giriş engellenmiyor."}</Text>
          {artError && <Text style={styles.artTimingText}>Bir görsel yükleme hatası bildirildi.</Text>}
          <Text style={styles.artTimingText}>Süreler eşzamanlıdır, toplanmaz. Expo açılışı dahil değildir.</Text>
          <Pressable accessibilityRole="button" onPress={() => setShowArtTiming(false)}><Text style={styles.artLoadingText}>Kapat</Text></Pressable>
        </View>
      )}
      {/* GORSEL-016: the old always-on smoke mount-probe/debug panel (magenta
          dot + "[smoke-debug]" text, previously rendered unconditionally
          under __DEV__ regardless of DEBUG_MODE) is removed along with the
          smoke effect itself. The pose dev-freeze buttons are unrelated to
          smoke and stay, but now also require DEBUG_MODE -- GORSEL-017
          HOTFIX-01 (2026-09-23): the user's real-iPhone screenshot showed
          these charge-percent boxes rendering in the top-right corner on
          device, because __DEV__ alone is true in any dev-client/Expo-Go
          build, DEBUG_MODE or not. */}
      {DEBUG_MODE && __DEV__ && (
        <View style={styles.poseDevRow}>
          {[0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1, -1].map(v => (
            <Pressable key={v} onPress={() => { poseOverride.value = v; }} style={styles.poseDevBtn}>
              <Text style={styles.artTimingText}>{v < 0 ? "OFF" : String(v * 100)}</Text>
            </Pressable>
          ))}
        </View>
      )}
      {/* DURAK OYUNU en üst katmanda: skor, ses düğmesi ve yapraklar örtülür. */}
      {BAGAJ_ON && bagaj && (
        <BagajIstifi
          onBitti={() => {
            setBagaj(false);
            runOnUI(() => {
              "worklet";
              running.value = 1;
            })();
          }}
        />
      )}

    </View>
  );
}

// ---------------------------------------------------------------------------
// A single pooled platform view. Reads its slot from the shared array every
// time the shared platform array changes.
// ---------------------------------------------------------------------------
// REVIZYON-023: static, blurred preview of the very first frame (Bosphorus
// skyline + sea + connected rooftop district), laid out exactly like the live
// start camera, shown while the live layers finish loading. Same sources as
// the live scene (already preloaded/cached), no character, no input.
function StartCover({ W, H }: { W: number; H: number }) {
  const s = CONFIG.cameraZoom;
  if (POPUP) {
    const bh = (H * PU_BACKDROP_H) / (PU_BACKDROP_H - PU_BACKDROP_PAD);
    const bw = (bh * PU_BACKDROP_W) / PU_BACKDROP_H;
    return (
      <>
        <View style={{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: PU_SKY_TOP }} />
        <CachedImage source={PU_BACKDROP_SOURCE} cachePolicy="memory-disk" priority="high" transition={0} blurRadius={3}
          contentFit="fill" style={{ position: "absolute", left: (W - bw) / 2, top: -(bh - H), width: bw, height: bh }} />
      </>
    );
  }
  if (OPENING_SKY) return null; // AÇILIŞ 2026-11-17: düz gökyüzü rengi (örtünün kendi rengi)
  const camX0 = CONFIG.startTowerWidth / 2 - (CONFIG.cameraStartFraction * W) / s;
  const bgScale = Math.max(W / BG_IMG_W, H / BG_IMG_H) * BG_FAR_OVERSCAN;
  const bgW = BG_IMG_W * bgScale;
  const bgH = BG_IMG_H * bgScale;
  const maxShift = Math.max(0, (bgW - W) / 2);
  const shift = Math.min(maxShift, Math.max(-maxShift, -camX0 * s * BG_FAR_PARALLAX_RATIO));
  const offX = camX0 * (1 - BACK_DISTRICT_PARALLAX);
  const base = Math.floor((camX0 * BACK_DISTRICT_PARALLAX) / BACK_TILE_W);
  const top = (DISTRICT_TOP_Y + (CONFIG.cameraPlayerAnchorY * H) / s) * s;
  return (
    <>
      <CachedImage source={MASTER_NEIGHBORHOOD_SOURCE} cachePolicy="memory-disk" priority="high" transition={0} blurRadius={6}
        contentFit="fill" style={{ position: "absolute", left: (W - bgW) / 2 + shift, top: (BG_SEA_END_WORLD_Y + (CONFIG.cameraPlayerAnchorY * H) / s) * s - BG_SEA_END_ROW * bgScale, width: bgW, height: bgH }} />
      {SHOW_BACK_DISTRICT && [0, 1].map((k) => (
        <CachedImage key={k} source={DISTRICT_SOURCE} cachePolicy="memory-disk" priority="high" transition={0} blurRadius={4}
          contentFit="fill" style={{ position: "absolute", left: (offX + (base + k) * BACK_TILE_W - (k ? 1.5 : 0) - camX0) * s, top, width: BACK_TILE_W * s, height: BACK_TILE_H * s }} />
      ))}
    </>
  );
}

// REVIZYON-054: one house per pool slot (see HOUSE_* constants). Every View
// and Image is always mounted; only continuous geometry (position/width/
// crop offsets) follows the slot's current platform, so a recycled slot never
// swaps native surfaces (the R037/R038 iOS ghost-surface lesson). Pure render:
// reads p.x/p.topY/p.width/p.id and the neighbours' x/width, writes nothing.
// REVIZYON-061: the pool views are memo()'d. Every GameScreen re-render
// (setScore on each landing, setLastJump on each release in dev builds) used
// to re-render all 14 houses; their animated styles close over functions
// re-created per render (geom/colPos), so Reanimated stopped and restarted
// ~13 mappers per house on the UI thread at takeoff and landing. Props here
// are a SharedValue, the memoized StyleSheet and stable callbacks.
// İSKELE ANI konfetisi: yalnız iskele durağında ~1,9 sn takılı kalır, sonra kendini kaldırır.
// Tek paylaşılan ilerleme değeri; her parça yalnız transform/opaklık (gölge, maske yok).
function ConfettiPiece({ t, q, W, H }: any) {
  const st = useAnimatedStyle(() => {
    const k = Math.max(0, Math.min(1, (t.value - q.delay) / (1 - q.delay)));
    return {
      opacity: k <= 0 ? 0 : k > 0.85 ? (1 - k) / 0.15 : 1,
      transform: [
        { translateX: (q.x + q.drift * k) * W },
        { translateY: -30 + k * H * 0.75 },
        { rotate: `${q.rot * k}deg` },
      ],
    };
  });
  return <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: q.size, height: q.size * 0.6, backgroundColor: q.c }, st]} />;
}
function PierConfetti({ W, H, onDone }: { W: number; H: number; onDone: () => void }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withTiming(1, { duration: 1900, easing: Easing.out(Easing.quad) });
    const id = setTimeout(onDone, 2000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, zIndex: 45 }}>
      {CONFETTI.map((q, i) => <ConfettiPiece key={i} t={t} q={q} W={W} H={H} />)}
    </View>
  );
}

const PlatformHouseView = memo(function PlatformHouseView({ index, platforms, styles, probe, roofWx, cepheHal, kediTitre, kediNefes, woken, look, kTick, kGone, kAmcaX }: any) {
  // REVIZYON-062: every updater passes its SharedValue's .value itself. Reanimated
  // only subscribes a mapper to SharedValues found directly in the updater's
  // closure (extractInputs does not look inside nested worklet functions), so
  // reading platforms inside geom(platforms.value) alone left these mappers with no inputs:
  // they ran once and froze. Before R061 every parent re-render restarted
  // them (hiding it); after memo() the houses stayed put while the caps moved.
  const geom = (list: any[]) => {
    "worklet";
    const p = slotPlatform(list, index);
    if (!p || p.deniz) return null;
    const r = houseRun(p, platformById(list, p.id - 1), platformById(list, p.id + 1));
    return { p, r, rise: r * HOUSE_HIP_SLOPE, fw: p.width + 2 * r };
  };
  // REVIZYON-064: per-slot change gate. The iPhone A/B (R064 A vs B) tied the
  // in-flight UI hitches to every platform-list change re-running all 14x13
  // house styles and pushing their layout props (houseStyle's transform array
  // never passes shallowEqual, so all 14 houses re-laid out per spawn/cleanup).
  // Only this one cheap reaction follows platforms; it publishes the slot's
  // geometry to houseGeom when id/x/topY/width/hip run actually changed, so a
  // list change re-styles just the spawned slot and its neighbours. The styles
  // read houseGeom.value directly (R062 rule: a SharedValue in the updater's own
  // closure), and the reaction is declared first so its mapper runs before them
  // in the same frame -- the cap (PlatformView, unchanged) and house stay aligned.
  const houseGeom = useSharedValue<any>(null);
  useAnimatedReaction(
    () => geom(platforms.value),
    (g, prev) => {
      const old = houseGeom.value;
      const same = g === null ? old === null
        : old !== null && g.p.id === old.p.id && g.p.x === old.p.x && g.p.topY === old.p.topY && g.p.width === old.p.width && g.r === old.r;
      if (!same && probe) {
        // R065 probe only (react closure, not a mapper input): tag this frame's house write.
        const kind = old === null ? 1 : g === null ? 2 : 4;
        if (probe.pHouseFrame.value !== probe.pFrames.value) { probe.pHouseFrame.value = probe.pFrames.value; probe.pHouseKind.value = 0; }
        probe.pHouseKind.value = probe.pHouseKind.value | kind;
        if (probe.phase.value === PHASE.AIRBORNE) {
          if (kind === 1) probe.pEvAppear.value += 1;
          else if (kind === 2) probe.pEvGone.value += 1;
          else probe.pEvMove.value += 1;
        }
      }
      // primitive copy: never alias a platform object the course code may reuse
      if (!same) houseGeom.value = g === null ? null : { p: { id: g.p.id, x: g.p.x, topY: g.p.topY, width: g.p.width }, r: g.r, rise: g.rise, fw: g.fw };
    }
  );
  const houseStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g) return { opacity: 0, width: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: 1, width: g.fw, transform: [{ translateX: g.p.x - g.r }, { translateY: g.p.topY }] };
  });
  const facadeStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { top: g ? g.rise + HOUSE_GUTTER_H - HOUSE_GUTTER_OVERLAP : 0 };
  });
  const colPos = (k: number, g: any) => {
    "worklet";
    if (!g) return { left: 0, top: 0 };
    const q = Math.floor(houseHash(g.p.id, 1) * 4) % 4;
    if (!FACADE_ATLAS) return { left: (g.fw - HOUSE_COL_W) / 2, top: k * HOUSE_PERIOD - HOUSE_FLOOR_STARTS[q] };
    // seeded variant; never the same as the previous platform's raw pick
    let v = Math.floor(houseHash(g.p.id, 4) * FACADE_CELLS) % FACADE_CELLS;
    if (v === Math.floor(houseHash(g.p.id - 1, 4) * FACADE_CELLS) % FACADE_CELLS) v = (v + 1 + Math.floor(houseHash(g.p.id, 5) * (FACADE_CELLS - 1))) % FACADE_CELLS;
    return { left: (g.fw - HOUSE_COL_W) / 2 - v * HOUSE_COL_W, top: k * FACADE_PERIODS[v] - FACADE_STARTS[v][q] };
  };
  const col0 = useAnimatedStyle(() => colPos(0, houseGeom.value));
  const col1 = useAnimatedStyle(() => colPos(1, houseGeom.value));
  const col2 = useAnimatedStyle(() => colPos(2, houseGeom.value));
  const col3 = useAnimatedStyle(() => colPos(3, houseGeom.value));
  // Roof face: band (house width x rise) > clip L (rot +a, interior right of
  // the left hip line) > unrotate > clip R (rot -a, interior left of the right
  // hip line) > unrotate > tile image placed in house coordinates.
  const roofBandStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return g ? { width: g.fw, height: g.rise } : { width: 0, height: 0 };
  });
  const clipLStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { left: g ? g.r + HOUSE_CLIP_L * HOUSE_SIN : 0, top: -HOUSE_CLIP_L * HOUSE_COS };
  });
  // Inside the un-rotated wrapper, coordinates are band coordinates minus O1.
  const clipRStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g) return { left: 0, top: 0 };
    const o1x = g.r + HOUSE_CLIP_L * HOUSE_SIN;
    const o2x = g.r + g.p.width - HOUSE_CLIP_L * HOUSE_SIN;
    return { left: o2x - HOUSE_CLIP_S - o1x, top: 0 };
  });
  const roofImgStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g) return { left: 0, top: 0 };
    const o2x = g.r + g.p.width - HOUSE_CLIP_L * HOUSE_SIN;
    // one period further left so the image always covers the whole band (hip run < period)
    return { left: g.r - houseHash(g.p.id, 2) * HOUSE_ROOF_TEX_PERIOD - HOUSE_ROOF_TEX_PERIOD - (o2x - HOUSE_CLIP_S), top: HOUSE_CLIP_L * HOUSE_COS };
  });
  const hipLineL = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return g ? { left: g.r, height: Math.hypot(g.r, g.rise) } : { height: 0 };
  });
  const hipLineR = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return g ? { left: g.r + g.p.width - 3, height: Math.hypot(g.r, g.rise) } : { height: 0 };
  });
  const gutterStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return g ? { top: g.rise - HOUSE_GUTTER_OVERLAP, width: g.fw + 6 } : { width: 0 };
  });
  const gutterImgStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { left: g ? -houseHash(g.p.id, 3) * 100 * HOUSE_K : 0 };
  });
  // R066: house width reaches the fixed-box gradients only as scaleX (non-layout).
  const lightStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { transform: [{ scaleX: g ? (0.18 * g.fw) / HOUSE_GRAD_W : 1 }] };
  });
  const shadeStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { transform: [{ scaleX: g ? (0.28 * g.fw) / HOUSE_GRAD_W : 1 }] };
  });
  const eaveStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return { transform: [{ scaleX: g ? g.fw / HOUSE_GRAD_W : 1 }] };
  });
  // MAHALLE (2026-11-20): teyze cephede, kedi saçak köşesinde; yalnız seçilen kulelerde görünür.
  // Sabit kutu (MAHALLE_BOX) + transform: düzen (layout) özelliği değişmez (R066 kuralı gibi).
  // Pencereler (1 teyze, 3 komşu amca, 4 çocuk) ve kediler (turuncu uyuyan / gerinen, gri uyuyan).
  const OFF = { opacity: 0, transform: [{ translateX: -99999 }, { translateY: 0 }, { scale: 1 }] };
  const winStyle = (kind: number, aspect: number) => useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g || sakin(g.p.id) !== kind) return OFF;
    const b = teyzeBox(g, HOUSE_GUTTER_H, aspect);
    return { opacity: 1, transform: [{ translateX: b.left + b.w / 2 - MAHALLE_BOX / 2 }, { translateY: b.top + b.h / 2 - (MAHALLE_BOX * aspect) / 2 }, { scale: b.w / MAHALLE_BOX }] };
  });
  // mode 0 = turuncu uyuyan, 1 = turuncu gerinen (amca bu kuleye indiyse), 2 = gri uyuyan
  // MEVSIM-MAHALLE: kış/yağmur turuncu kedisinde kuyruk sarkmıyor -> gövde alt çizgisi tuvalin altında (%99).
  const soguk = roofWx === "kar" || roofWx === "yagmur" || cepheHal === "kis";
  const uyuyanFoot = soguk ? KEDI_DIK_FOOT : KEDI_UYUYAN_FOOT;
  // CESIT-SAKIN: mode 12..15 = yeni görünümler (smokin, beyaz, üç renk, oturan tekir); yalnız turuncu (0) uyanıp gerinir.
  const catStyle = (mode: number, aspect: number, footK = KEDI_DIK_FOOT) => useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g || sakin(g.p.id) !== 2) return OFF;
    const gor = kediGorunum(g.p.id, soguk);
    const awake = woken ? woken.value === g.p.id : false;
    const want = gor === 1 ? 2 : gor >= 2 ? 10 + gor : awake ? 1 : 0;
    if (want !== mode) return OFF;
    const b = kediBox(g, aspect, FART_CHAR_H, HOUSE_GUTTER_H, mode === 0 ? uyuyanFoot : footK);
    if (b.w <= 0) return OFF;
    const titre = kediTitre ? kediTitre.value * 0.9 : 0;
    return { opacity: 1, transform: [{ translateX: b.left + b.w / 2 - MAHALLE_BOX / 2 + titre }, { translateY: b.top + b.h / 2 - (MAHALLE_BOX * aspect) / 2 }, { scale: b.w / MAHALLE_BOX }] };
  });
  // CUMBA: cumba + teyze (normalde halı silker; amca bu kuleye inince bakar). Aynı kutu, teyze tuvali daha uzun.
  const cumbaLayer = (mode: number, aspect: number, kadin = 0) => useAnimatedStyle(() => {
    const g = houseGeom.value;
    if (!g || sakin(g.p.id) !== (mode === 3 ? 2 : 1)) return OFF;
    if (mode === 1 || mode === 2) {
      if (kadinNo(g.p.id, soguk) !== kadin) return OFF; // CESIT-SAKIN: bu kulenin kadını
      const looking = look ? look.value === g.p.id : false;
      if ((mode === 2) !== looking) return OFF;
    }
    const b = cumbaBox(g, HOUSE_GUTTER_H, FART_CHAR_H);
    if (b.w <= 0) return OFF; // kuleye sığmıyor: bu kulede teyze yok (ölçek her yerde aynı kalsın)
    const h = b.w * aspect;
    return { opacity: 1, transform: [{ translateX: b.left + b.w / 2 - MAHALLE_BOX / 2 }, { translateY: b.top + h / 2 - (MAHALLE_BOX * aspect) / 2 }, { scale: b.w / MAHALLE_BOX }] };
  });
  const cumbaStyle = cumbaLayer(0, CUMBA_ASPECT);
  const teyzeStyle = cumbaLayer(1, CUMBA_TEYZE_ASPECT);
  const teyzeBakisStyle = cumbaLayer(2, CUMBA_TEYZE_ASPECT);
  const kadin1 = cumbaLayer(1, CUMBA_TEYZE_ASPECT, 1), kadin1b = cumbaLayer(2, CUMBA_TEYZE_ASPECT, 1);
  const kadin2 = cumbaLayer(1, CUMBA_TEYZE_ASPECT, 2), kadin2b = cumbaLayer(2, CUMBA_TEYZE_ASPECT, 2);
  const kadin3 = cumbaLayer(1, CUMBA_TEYZE_ASPECT, 3), kadin3b = cumbaLayer(2, CUMBA_TEYZE_ASPECT, 3);
  const kadinStyles = [[kadin1, kadin1b], [kadin2, kadin2b], [kadin3, kadin3b]];
  const kediCumbaStyle = cumbaLayer(3, CUMBA_ASPECT); // kedili kulede aynı cumba (kedi pervazında)
  const amcaStyle = winStyle(3, AMCA_ASPECT);
  const cocukStyle = winStyle(4, COCUK_ASPECT);
  const nefesStyle = useAnimatedStyle(() => {
    const n = kediNefes ? kediNefes.value : 0;
    return { opacity: n > 0.02 ? (1 - n) * 0.75 : 0, transform: [{ translateX: -9 * n }, { translateY: -5 * n }, { scale: 0.5 + 0.9 * n }] };
  });
  const kediStyle = catStyle(0, KEDI_ASPECT);
  const kediGerStyle = catStyle(1, KEDI_GERINEN_ASPECT);
  const kediGriStyle = catStyle(2, KEDI_GRI_ASPECT);
  const kediY0 = catStyle(12, KEDI_YENI_ASPECT, KEDI_YENI[0].foot), kediY1 = catStyle(13, KEDI_YENI_ASPECT, KEDI_YENI[1].foot);
  const kediY2 = catStyle(14, KEDI_YENI_ASPECT, KEDI_YENI[2].foot), kediY3 = catStyle(15, KEDI_YENI_ASPECT, KEDI_YENI[3].foot);
  const kediYeniStyles = [kediY0, kediY1, kediY2, kediY3];
  // KARGALAR: kulenin kendi kargaları (slot 0/1); poz 0 tünemiş (amcaya dönük), 1 bakış (omzunun üstünden amcaya).
  // Havalanınca bu kuleden silinir; uçuş ve yeni yer Game içindeki dünya katmanında (kule kırpmasına takılmaz).
  const kargaStyle = (slot: number, pose: number) => useAnimatedStyle(() => {
    const g = houseGeom.value;
    const tick = kTick ? kTick.value : 0;
    const gone = kGone ? kGone.value : [];
    const ax = kAmcaX ? kAmcaX.value : -1e9;
    if (!g) return OFF;
    const d = kargaYer(g, slot);
    if (!d || gone.includes(g.p.id * 4 + slot)) return OFF;
    if (pose !== kargaBekle(tick, d.seed)) return OFF;
    const face = ax < -1e8 ? d.flip : ax < d.wx ? -1 : 1; // bakışta da gövde aynı yönde (yalnız baş döner)
    const B = FART_CHAR_H * KARGA_BOX_K;
    return { opacity: 1, transform: [{ translateX: d.x - MAHALLE_BOX / 2 }, { translateY: d.y - B * KARGA_FOOT_Y + B / 2 - MAHALLE_BOX / 2 }, { scaleX: (face * B) / MAHALLE_BOX }, { scaleY: B / MAHALLE_BOX }] };
  });
  const k0a = kargaStyle(0, 0), k0b = kargaStyle(0, 1), k0c = kargaStyle(0, 2);
  const k1a = kargaStyle(1, 0), k1b = kargaStyle(1, 1), k1c = kargaStyle(1, 2);
  const iciclesStyle = useAnimatedStyle(() => {
    const g = houseGeom.value;
    return g ? { top: g.rise + HOUSE_GUTTER_H - HOUSE_GUTTER_OVERLAP - 2, width: g.fw } : { width: 0 };
  });
  const facadeSrc = cepheKaynak(cepheHal);
  // Mahalle: kar/yağmur kendi hâlleri; kar yağmayan kışta da üşüyen kediler ve şallı teyze (kış hâli).
  const mk = mahalleKaynak(roofWx === "kar" || roofWx === "yagmur" ? roofWx : cepheHal === "kis" ? "kar" : null);
  return (
    <Animated.View pointerEvents="none" style={[styles.house, houseStyle]}>
      <Animated.View style={[styles.houseFacade, facadeStyle]}>
        <Animated.View style={[styles.houseCol, col0]}><Image source={facadeSrc} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} /></Animated.View>
        <Animated.View style={[styles.houseCol, col1]}><Image source={facadeSrc} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} /></Animated.View>
        <Animated.View style={[styles.houseCol, col2]}><Image source={facadeSrc} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} /></Animated.View>
        {FACADE_ATLAS ? <Animated.View style={[styles.houseCol, col3]}><Image source={facadeSrc} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} /></Animated.View> : null}
        {HOUSE_GRAD_FIXED ? (
          <>
            <Animated.View pointerEvents="none" style={[styles.houseLightFixed, lightStyle]}>
              <LinearGradient pointerEvents="none" colors={["rgba(255,240,214,0.10)", "rgba(255,240,214,0)"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.houseGradFill} />
            </Animated.View>
            <Animated.View pointerEvents="none" style={[styles.houseShadeFixed, shadeStyle]}>
              <LinearGradient pointerEvents="none" colors={["rgba(52,30,18,0)", `rgba(52,30,18,${HOUSE_SHADE_A})`]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.houseGradFill} />
            </Animated.View>
            <Animated.View pointerEvents="none" style={[styles.houseEaveFixed, eaveStyle]}>
              <LinearGradient pointerEvents="none" colors={["rgba(30,18,10,0.43)", "rgba(30,18,10,0)"]} style={styles.houseGradFill} />
            </Animated.View>
          </>
        ) : (
          <>
            <LinearGradient pointerEvents="none" colors={["rgba(255,240,214,0.10)", "rgba(255,240,214,0)"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.houseLight} />
            <LinearGradient pointerEvents="none" colors={["rgba(52,30,18,0)", `rgba(52,30,18,${HOUSE_SHADE_A})`]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.houseShade} />
            <LinearGradient pointerEvents="none" colors={["rgba(30,18,10,0.43)", "rgba(30,18,10,0)"]} style={styles.houseEaveShadow} />
          </>
        )}
        {KONTUR_PARILTI ? <View style={styles.houseShadeStrip} /> : null}
        {roofWx === "yagmur" && <View style={styles.houseWet} />}
        <View style={styles.houseEdgeL} />
        <View style={styles.houseEdgeR} />
      </Animated.View>
      {MAHALLE_ON && (
        <>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * CUMBA_ASPECT }, cumbaStyle]}>
            <Image source={CUMBA_SOURCE} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * CUMBA_ASPECT }, kediCumbaStyle]}>
            <Image source={CUMBA_KEDI_SOURCE} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * CUMBA_TEYZE_ASPECT }, teyzeStyle]}>
            <Image source={mk.teyze} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * CUMBA_TEYZE_ASPECT }, teyzeBakisStyle]}>
            <Image source={mk.teyzeBakis} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          {kadinStyles.map((st, i) => st.map((sty, poz) => (
            <Animated.View key={`kadin-${i}-${poz}`} style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * CUMBA_TEYZE_ASPECT }, sty]}>
              <Image source={mk.kadin[i + 1][poz]} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
            </Animated.View>
          )))}
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * AMCA_ASPECT }, amcaStyle]}>
            <Image source={mk.amca} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * COCUK_ASPECT }, cocukStyle]}>
            <Image source={mk.cocuk} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        </>
      )}
      <Animated.View style={[styles.houseClip, { left: 0 }, roofBandStyle]}>
        <Animated.View style={[styles.houseRoofClipL, ROOF_MASK_OFF, clipLStyle]}>
          <View style={styles.houseRoofUnL}>
            <Animated.View style={[styles.houseRoofClipR, ROOF_MASK_OFF, clipRStyle]}>
              <View style={styles.houseRoofUnR}>
                <AnimatedImage source={HOUSE_ROOF_SOURCE} style={[styles.houseRoofImg, roofImgStyle]} resizeMode="stretch" fadeDuration={0} />
                {/* HAVA İZİ (2026-11-17): kar örtüsü / ıslak kiremit, çatı yüzünün kendi kırpmasıyla (iniş çizgisinin altında). */}
                {roofWx === "kar" && (
                  <Animated.View style={[styles.houseRoofImg, roofImgStyle]}>
                    <LinearGradient colors={["rgba(250,252,255,0.97)", "rgba(244,248,255,0.9)", "rgba(240,246,255,0.35)"]} locations={[0, 0.45, 1]} style={styles.houseGradFill} />
                  </Animated.View>
                )}
                {roofWx === "yagmur" && (
                  <Animated.View style={[styles.houseRoofImg, roofImgStyle, { backgroundColor: "rgba(28,36,58,0.22)" }]}>
                    <LinearGradient colors={["rgba(255,255,255,0)", "rgba(230,240,255,0.32)", "rgba(255,255,255,0)"]} locations={[0.25, 0.42, 0.6]} style={styles.houseGradFill} />
                  </Animated.View>
                )}
              </View>
            </Animated.View>
          </View>
        </Animated.View>
        <Animated.View style={[styles.houseHipLine, styles.houseHipLineL, hipLineL]} />
        <Animated.View style={[styles.houseHipLine, styles.houseHipLineR, hipLineR]} />
      </Animated.View>
      <Animated.View style={[styles.houseClip, { left: -3, height: HOUSE_GUTTER_H }, gutterStyle]}>
        <AnimatedImage source={HOUSE_GUTTER_SOURCE} style={[styles.houseGutterImg, gutterImgStyle]} resizeMode="stretch" fadeDuration={0} />
        {roofWx === "kar" && <View style={styles.houseSnowLip} />}
      </Animated.View>
      {roofWx === "kar" && (
        <Animated.View style={[styles.houseIcicles, iciclesStyle]}>
          {ICICLES.map((c, i) => <View key={i} style={[styles.houseIcicle, { left: `${c.x}%`, borderTopWidth: c.h, borderLeftWidth: c.w, borderRightWidth: c.w }]} />)}
        </Animated.View>
      )}
      {MAHALLE_ON && (
        <>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * KEDI_ASPECT }, kediStyle]}>
            <Image source={mk.kedi} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
            {kediNefes ? <Animated.View pointerEvents="none" style={[{ position: "absolute", left: MAHALLE_BOX * 0.39 - 7, top: MAHALLE_BOX * KEDI_ASPECT * 0.74 - 4, width: 9, height: 6, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.95)" }, nefesStyle]} /> : null}
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * KEDI_GERINEN_ASPECT }, kediGerStyle]}>
            <Image source={mk.kediGerinen} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
            {kediNefes ? <Animated.View pointerEvents="none" style={[{ position: "absolute", left: MAHALLE_BOX * 0.26 - 7, top: MAHALLE_BOX * KEDI_GERINEN_ASPECT * 0.7 - 4, width: 9, height: 6, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.95)" }, nefesStyle]} /> : null}
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * KEDI_GRI_ASPECT }, kediGriStyle]}>
            <Image source={mk.kediGri} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
            {kediNefes ? <Animated.View pointerEvents="none" style={[{ position: "absolute", left: MAHALLE_BOX * 0.44 - 7, top: MAHALLE_BOX * KEDI_GRI_ASPECT * 0.7 - 4, width: 9, height: 6, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.95)" }, nefesStyle]} /> : null}
          </Animated.View>
          {kediYeniStyles.map((sty, i) => (
            <Animated.View key={`kedi-yeni-${i}`} style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX * KEDI_YENI_ASPECT }, sty]}>
              <Image source={mk.kediYeni[i]} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
              {kediNefes ? <Animated.View pointerEvents="none" style={[{ position: "absolute", left: MAHALLE_BOX * KEDI_YENI[i].burun[0] - 7, top: MAHALLE_BOX * KEDI_YENI_ASPECT * KEDI_YENI[i].burun[1] - 4, width: 9, height: 6, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.95)" }, nefesStyle]} /> : null}
            </Animated.View>
          ))}
        </>
      )}
      {KARGA_ON && (
        <>
          {[[k0a, KARGA_TUNEMIS], [k0b, KARGA_BAKIS], [k0c, KARGA_YEM], [k1a, KARGA_TUNEMIS], [k1b, KARGA_BAKIS], [k1c, KARGA_YEM]].map(([st, src]: any, i) => (
            <Animated.View key={`karga-${i}`} style={[{ position: "absolute", left: 0, top: 0, width: MAHALLE_BOX, height: MAHALLE_BOX }, st]}>
              <Image source={src} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
            </Animated.View>
          ))}
        </>
      )}
    </Animated.View>
  );
});

// POPUP-001: one cardboard pop-up house per pool slot (always mounted, only
// continuous geometry follows the slot's platform -- R037/R038 rule). The cap
// (PlatformView, exactly p.x/p.topY/p.width) stays the landing edge; the roof
// below it is the house's own: hip | tiles exactly p.width | hip. The card
// wall, its folded side face, white cut edges, the shadow it casts on the page
// and its glue tabs on the page floor all come from p.x/p.topY/p.width/p.id.
const PopupHouseView = memo(function PopupHouseView({ index, platforms, styles }: any) {
  const houseStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    if (!p) return { opacity: 0, width: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: 1, width: p.width + 2 * PU_HIP, height: PAGE_FLOOR_Y - p.topY + 14, transform: [{ translateX: p.x - PU_HIP }, { translateY: p.topY }] };
  });
  const wallW = (p: any) => {
    "worklet";
    return p.width + 2 * PU_HIP - 2 * PU_WALL_INSET;
  };
  const shadowStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { left: PU_WALL_INSET + PU_SHADOW_X, width: wallW(p) + PU_SIDE } : { width: 0 };
  });
  const wallStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { width: wallW(p) } : { width: 0 };
  });
  const wallEdgeStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { width: wallW(p) + 5 } : { width: 0 };
  });
  const wallTexStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    if (!p) return { left: 0, top: 0 };
    const phase = houseHash(p.id, 5) < 0.5 ? 0 : PU_WALL_TEX_H / 2;
    return { left: (wallW(p) - PU_WALL_TEX_W) / 2, top: -phase };
  });
  const sideStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { left: PU_WALL_INSET + wallW(p) } : { left: 0 };
  });
  const roofMidStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { width: p.width } : { width: 0 };
  });
  const roofMidImgStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return { left: p ? -Math.floor(houseHash(p.id, 6) * 4) * PU_ROOF_TILE_PERIOD : 0 };
  });
  const hipRStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { left: PU_HIP + p.width } : { left: 0 };
  });
  const tabRStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return p ? { left: PU_WALL_INSET + wallW(p) - 18 } : { left: 0 };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.puHouse, houseStyle]}>
      <Animated.View style={[styles.puShadow, shadowStyle]} />
      <Animated.View style={[styles.puWallEdge, wallEdgeStyle]} />
      <Animated.View style={[styles.puWall, wallStyle]}>
        {[0, 1, 2, 3].map((k) => (
          <Animated.View key={k} style={[styles.puWallTex, { marginTop: k * PU_WALL_TEX_H }, wallTexStyle]}>
            <Image source={PU_WALL_SOURCE} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
          </Animated.View>
        ))}
        <LinearGradient pointerEvents="none" colors={["rgba(40,22,12,0.30)", "rgba(40,22,12,0)"]} style={styles.puEaveShadow} />
        <View style={styles.puFold} />
      </Animated.View>
      <Animated.View style={[styles.puSide, sideStyle]}>
        <LinearGradient pointerEvents="none" colors={["#c9a473", "#a57d4f"]} style={styles.houseFill} />
      </Animated.View>
      <View style={[styles.puTab, { left: PU_WALL_INSET + 4 }]} />
      <Animated.View style={[styles.puTab, tabRStyle]} />
      <Image source={PU_ROOF_HIP_L_SOURCE} style={styles.puHip} resizeMode="stretch" fadeDuration={0} />
      <Animated.View style={[styles.puRoofMid, roofMidStyle]}>
        <AnimatedImage source={PU_ROOF_MID_SOURCE} style={[styles.puRoofMidImg, roofMidImgStyle]} resizeMode="stretch" fadeDuration={0} />
      </Animated.View>
      <Animated.View style={[styles.puHipRWrap, hipRStyle]}>
        <Image source={PU_ROOF_HIP_R_SOURCE} style={styles.houseFill} resizeMode="stretch" fadeDuration={0} />
      </Animated.View>
    </Animated.View>
  );
});

// MARTI KAPTI (gri kutu): deniz bölümü yüzeyleri. 1 konteyner istifi (güverteye kadar), 2 sallanan kayık, 3 iskele.
const KONTEYNER_RENK = ["#c0392b", "#2e6da4", "#2f8f5b", "#d08a26"];
// Worklet sıra kuralı: kediDurum() bu sabitleri tanımlandığı anda yakalar, bu yüzden ÖNCE tanımlanmalı.
/** Final cumbası (kedi-pencere.png 1024×1536 → 512×768): dünya ölçüsü; pervaz üstü görselin %63,5'inde,
 *  kedinin oturduğu yer genişliğin %24,5'inde; görselin üstü kule tepesinin PENCERE_UST altında. Kedi finalde FIN_SC ölçekte. */
const PENCERE_SRC = require("@/assets/environment/mahalle/kedi-pencere.png");
const TEKIR_KART = require("@/assets/postcards/kart-tekir.jpg");
const PENCERE_W = 180, PENCERE_H = 270, PENCERE_UST = 20;
const PERVAZ_Y = PENCERE_UST + PENCERE_H * (975 / 1536), PERVAZ_X = PENCERE_W * 0.245;
const FIN_SC = 0.5;
/** PEŞİMDEKİ KEDİ: Kıvılcım poz sayfasından kesilen 5 poz (aynı ölçek). ax/ay = takip noktası (piksel):
 *  yerdeki pozlarda basan patiler, havada gövde ortası. TEKIR_S: piksel → dünya (bekleme ≈ 110 birim boy). */
const TEKIR_POZ = [
  // Video 15-43 sonrası "Tuttum!" (Kıvılcım kedi-pozlar3.png, sabit gövde ölçeği). Sıra kod içi poz numarası.
  { src: require("@/assets/environment/mahalle/tekir3-hazir.png"), w: 297, h: 345, ax: 151, ay: 341 },
  { src: require("@/assets/environment/mahalle/tekir3-hazirlanma.png"), w: 418, h: 247, ax: 235, ay: 243 },
  { src: require("@/assets/environment/mahalle/tekir3-kalkis.png"), w: 345, h: 347, ax: 79, ay: 343 },
  { src: require("@/assets/environment/mahalle/tekir3-havada.png"), w: 381, h: 276, ax: 190, ay: 137 },
  { src: require("@/assets/environment/mahalle/tekir3-inis.png"), w: 355, h: 356, ax: 243, ay: 351 },
  { src: require("@/assets/environment/mahalle/tekir3-uzanma.png"), w: 365, h: 303, ax: 332, ay: 298 },
  { src: require("@/assets/environment/mahalle/tekir3-tutma.png"), w: 338, h: 297, ax: 290, ay: 292 },
  { src: require("@/assets/environment/mahalle/tekir3-uyuma.png"), w: 284, h: 232, ax: 138, ay: 228 },
] as const;
/** Video 15-43: kedi amcanın boyunun ~2/3'üydü → oturan kedi ≈ amcanın %40'ı (≈ 81 birim). */
const TEKIR_S = 81 / 345;
/** CANLI YARIŞ balık tabelası (dünya birimi). */
const BALIK_W = 104, BALIK_H = 70, BALIK_DY = 110;
// DÜKKÂN terası (dünya birimi): tente + direkler + tezgâh + sahip; alt kenarı kule yüzeyinde.
// Dükkân çizimi: kare 394x459; dünyada 175 yüksek (Amca ~165). DK_TASMA: dükkân sağ kenardan bu kadar taşar (çatı kapağı payı), Amca'ya yer açar. DK_W dükkân gövdesi, DK_IMG_W uzanan kol payıyla tüm kare.
const DK_W = 109, DK_H = 175, DK_IMG_W = 150, DK_TASMA = 14;
const DUKKAN_KARE = [
  { bekle: require("../assets/dukkan/cay-bekle.png"), ikram: require("../assets/dukkan/cay-ikram.png") },
  { bekle: require("../assets/dukkan/simit-bekle.png"), ikram: require("../assets/dukkan/simit-ikram.png") },
  { bekle: require("../assets/dukkan/berber-bekle.png"), ikram: require("../assets/dukkan/berber-ikram.png") },
];
/** Kedi kulenin arka ucunda oturur (amcanın üstüne binmesin). */
const KEDI_ARKA = 0.16;
const KEDI_ON_UC = 0.86;
/** Sıçrama zaman çizelgesi (rehberHop 0→1): hazırlanma → kalkış → havada → iniş → oturma. */
const T_HAZIR = 0.18, T_KALK = 0.3, T_INIS = 0.78, T_OTUR = 0.9;
/** Kedinin konumu ve pozu (yalnız değer alır). poz: 0 hazır, 1 hazırlanma, 2 kalkış, 3 havada, 4 iniş,
 *  5 uzanma ve 6 tutma (kurtarış, tut 0→1), 7 uyuma. */
function kediDurum(list: any[], id: number, eski: number, h: number, tut: number, uyku: number) {
  "worklet";
  if (id < 0) return null;
  let a: any = null, b: any = null;
  for (let i = 0; i < list.length; i++) { if (list[i].id === id) b = list[i]; if (list[i].id === eski) a = list[i]; }
  if (!b) return null;
  const by = b.topY;
  // Kurtarış: kulenin ön kenarına uzanır, sonra dişleriyle tutup çeker.
  if (tut < 1) return { x: b.x + b.width + 4, y: by, poz: tut < 0.3 ? 5 : 6, ters: false };
  // Uyurken kurtardığı ön kenarda kıvrılır (amca arkada durur).
  const bx = b.x + b.width * (uyku > 0 && h >= T_OTUR ? KEDI_ON_UC : KEDI_ARKA);
  const ax = a ? a.x + a.width * KEDI_ARKA : bx, ay = a ? a.topY : by;
  const u = Math.max(0, Math.min(1, (h - T_HAZIR) / (T_OTUR - T_HAZIR)));
  const x = ax + (bx - ax) * u;
  let y = ay + (by - ay) * u - Math.sin(Math.PI * u) * 110;
  let poz = h <= 0 || h >= T_OTUR ? 0 : h < T_HAZIR ? 1 : h < T_KALK ? 2 : h < T_INIS ? 3 : 4;
  if (poz === 3) y -= 20; // havada takip noktası gövde ortası
  if (poz === 0 && uyku > 0) poz = 7;
  const ters = bx < ax && poz >= 1 && poz <= 4;
  return { x, y, poz, ters };
}
const DenizSlot = memo(function DenizSlot({ index, platforms, denizT, govdeY, denizIlk }: any) {
  const st = useAnimatedStyle(() => {
    const list = platforms.value;
    let p: any = null;
    for (let i = 0; i < list.length; i++) if (list[i].deniz && list[i].id - denizIlk.value === index) { p = list[i]; break; }
    if (!p || !p.deniz || p.deniz >= 10) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const x = denizX(p, denizT.value);
    const h = p.deniz === 1 ? Math.max(40, govdeY.value - p.topY + 12) : p.deniz === 2 ? 46 : 520;
    const bg = p.deniz === 1 ? KONTEYNER_RENK[p.renk % 4] : p.deniz === 2 ? "#8a5a2b" : "#6d5a46";
    const rot = p.deniz === 2 ? Math.sin(p.w * denizT.value * 1.3 + p.ph) * 3 : 0;
    return { opacity: 1, width: p.width, height: h, backgroundColor: bg, transform: [{ translateX: x }, { translateY: p.topY }, { rotate: `${rot}deg` }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, borderTopWidth: 6, borderTopColor: "rgba(255,255,255,0.55)", borderLeftWidth: 2, borderRightWidth: 2, borderColor: "rgba(0,0,0,0.35)" }, st]}>
      <View style={{ position: "absolute", left: "30%", top: 6, bottom: 0, width: 2, backgroundColor: "rgba(0,0,0,0.18)" }} />
      <View style={{ position: "absolute", left: "65%", top: 6, bottom: 0, width: 2, backgroundColor: "rgba(0,0,0,0.18)" }} />
    </Animated.View>
  );
});

// KAPALIÇARŞI yüzeyi: parça görseli, yürünen satırı (ust) p.topY'ye, yürünen aralığı (x0..x1) p.width'e oturur;
// altında taş duvar (güzergâh şeridinin önünde çatı kütlesi). Yalnız çizim; çarpışma p.x/p.topY/p.width.
/** Parça görselinin yürünen aralığa oranı ve duvar bantları (taş sıra + tuğla derz). */
const CARSI_GORSEL = 1.35;
const DUVAR_BANT = Array.from({ length: 20 }, (_, k) => k);
const CarsiSlot = memo(function CarsiSlot({ index, platforms, denizIlk }: any) {
  // R062: platforms/denizIlk güncelleyicinin kendi kapanışında okunur, bul() yalnız değer alır.
  const bul = (list: any[], ilk: number) => {
    "worklet";
    for (let i = 0; i < list.length; i++) if (list[i].deniz >= 10 && list[i].id - ilk === index) return list[i];
    return null;
  };
  const duvar = useAnimatedStyle(() => {
    const p = bul(platforms.value, denizIlk.value);
    if (!p) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    const q = CARSI_PARCA[p.deniz - 10];
    const sc = (p.width * CARSI_GORSEL) / (q.x1 - q.x0);
    const alt = p.topY + (q.h - q.ust) * sc * 0.7;
    const gx = p.deniz - 10 === 5 ? p.width * 0.9 : p.width * 1.05;
    return { opacity: 1, width: gx, transform: [{ translateX: p.x + (p.width - gx) / 2 }, { translateY: alt }] };
  });
  const stil = CARSI_PARCA.map((q, k) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const p = bul(platforms.value, denizIlk.value);
      if (!p || p.deniz - 10 !== k) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
      // Görsel, yürünen aralıktan CARSI_GORSEL kat geniş (çatı kütlesi); yürünen aralığın ortası p'nin ortasında.
      const sc = (p.width * CARSI_GORSEL) / (q.x1 - q.x0);
      const ox = p.x + p.width / 2 - ((q.x0 + q.x1) / 2) * sc;
      return { opacity: 1, width: q.w * sc, height: q.h * sc, transform: [{ translateX: ox }, { translateY: p.topY - q.ust * sc }] };
    })
  );
  return (
    <>
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, height: 900, overflow: "hidden", backgroundColor: "#9a6a4c", borderLeftWidth: 4, borderRightWidth: 4, borderColor: "rgba(60,30,15,0.45)" }, duvar]}>
        {DUVAR_BANT.map((k) => (
          <View key={k} style={{ position: "absolute", left: 0, right: 0, top: k * 46, height: k % 3 === 0 ? 14 : 3, backgroundColor: k % 3 === 0 ? "#c9a77f" : "rgba(235,215,185,0.35)" }} />
        ))}
      </Animated.View>
      {CARSI_PARCA.map((q, k) => (
        <Animated.View key={k} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0 }, stil[k]]}>
          <Image source={q.src} style={{ width: "100%", height: "100%" }} resizeMode="stretch" fadeDuration={0} />
        </Animated.View>
      ))}
    </>
  );
});

const PlatformView = memo(function PlatformView({ index, platforms, styles, onArtLoad, onArtStart, onArtError, effectK }: any) {
  // KURUKAFA: etki sürerken iniş yüzeyinin yeni genişliği tepede şeritle gösterilir
  // (büyüdüyse altın, küçüldüyse kırmızı). Yalnız çizim; çatı silüeti değişmez.
  const effectStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    const k = effectK ? effectK.value : 1;
    if (!p || k === 1) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return {
      opacity: 0.95,
      width: p.width * k,
      backgroundColor: k > 1 ? "#f2b632" : "#d8432f",
      transform: [{ translateX: p.x + (p.width * (1 - k)) / 2 }, { translateY: p.topY - 10 }],
    };
  });
  const style = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    if (!p || p.deniz) {
      return {
        opacity: 0,
        transform: [{ translateX: -99999 }, { translateY: -99999 }],
      };
    }
    return {
      opacity: 1,
      width: p.width,
      transform: [{ translateX: p.x }, { translateY: p.topY }],
    };
  });
  const centerStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    return {
      opacity: p && !GORUNUM_REV ? 0.55 : 0,
      left: (p ? p.width : 0) / 2 - CONFIG.perfectTolerance,
    };
  });
  // GORSEL-012 (2026-09-22): every per-platform decorative sprite (the
  // GORSEL-004A chimney-top.png overlay AND the GORSEL-011/011B column /
  // roof-island overlays) is retired here -- see AI_REVIEW.md for the
  // reasoning. `visualType` ("chimney"/"normal") is untouched in the data
  // (procedural-course.ts is not part of THAT change) even though both
  // render identically now.
  // Historical rooftop-island sprites were retired in REVIZYON-041. The
  // collision surface remains p.x/p.width/p.topY; only its thin rim is drawn
  // here, while PlatformHouseView supplies the house under it.
  // REVIZYON-037: the free-standing baseShadow/baseTint rectangles (View +
  // LinearGradient, not derived from the sprite's own alpha) that used to sit
  // under/over that edge are gone -- the iPhone video showed them as loose
  // brown/ghost rectangles next to or independent of real chimneys, on top of
  // the R036 connector's own ghosts. Pure render: reads p.x/p.width/p.topY/p.cat.
  // REVIZYON-038: one native image layer per pool slot. R037 retained three
  // mutually-hidden animated trees (cat 0/1/2); when a recycled slot changed
  // category, iOS occasionally retained the old clipped surface as a brown
  // rectangular ghost. A single shared medium roof-island silhouette removes
  // category switching and cuts the native image surfaces from 42 to 14.
  // REVIZYON-031: landing-cap rim (light top edge over a dark under-edge) on
  // top of the sprite: legible on sky, sea and roof. Visual only; reads
  // p.x/p.width/p.topY, writes nothing.
  const capRimStyle = useAnimatedStyle(() => {
    const p = slotPlatform(platforms.value, index);
    if (!p || p.deniz) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }] };
    return { opacity: 1, width: p.width, transform: [{ translateX: p.x }, { translateY: p.topY }] };
  });
  return (
    <>
      <Animated.View style={[styles.tower, NO_CLIP, style]}>
        {/* GORSEL-012: raster brick tile permanently hidden (see
            `towerBrick`'s own style, opacity 0) -- the flat colour accents
            below it (shade/cap/highlight) are NOT a repeating texture and
            stay visible on every platform, unconditionally, giving the
            simple capped-column look the background now sits behind. */}
        <View style={styles.towerBrick}>
          <Image
            source={BRICK_SOURCE}
            onLoadStart={index === 0 ? () => onArtStart("bricks") : undefined}
            onLoad={index === 0 ? () => onArtLoad("bricks") : undefined}
            onError={index === 0 ? onArtError : undefined}
            fadeDuration={0}
            style={styles.brickImage}
            resizeMode="repeat"
          />
        </View>
        <View style={styles.towerShade} />
        <View style={styles.capShadow} />
        <View style={styles.towerCap} />
        <View style={styles.capHighlight} />
        <Animated.View style={[styles.towerCenter, centerStyle]} />
      </Animated.View>
      {/* GORSEL-014/OYUN_AKISI-001: the real rooftop-chimney piece, drawn as
          a SIBLING of `tower` (not a child) -- `tower` has overflow:"hidden"
          for its own rounded corners, and this art is taller than the cap,
          so as a child it would have been clipped, same reasoning as every
          earlier per-platform overlay in this file.
          GORSEL-017 (2026-09-23): retired for USE_FIXED_PANEL_COURSE -- every
          chimney is now painted directly into the panel background art
          itself (panel-course.ts), so drawing a separate sprite on top would
          be exactly the "ayrı render edilen ... kolon" the task explicitly
          forbids. Platform collision boxes stay fully invisible in this
          mode (only styles.towerCenter's perfect-zone hint stripe shows). */}
      {!USE_FIXED_PANEL_COURSE && (
        <>
          {/* REVIZYON-041: the separate roof-island sprite is deliberately
              gone. The landing surface is now one masonry shaft emerging
              from behind the painted district, with only this thin cap rim. */}
          <Animated.View pointerEvents="none" style={[styles.playableChimneyCap, NO_CLIP, capRimStyle]}>
            <View style={styles.playableChimneyCapHighlight} />
          </Animated.View>
        </>
      )}
      {effectK && <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, height: 12, borderRadius: 6, borderWidth: 2, borderColor: "#fff8ec" }, effectStyle]} />}
    </>
  );
});

// PERFECT! pop with a quick scale-in.
// GAZ trial: one pooled puff (static lobes; only the wrapper animates).
const FartPuff = memo(function FartPuff({ i, puffs, now, cut }: any) {
  const st = useAnimatedStyle(() => {
    const P = puffs.value[i];
    if (!P) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }, { scale: 1 }] };
    const age = (now.value - P.b) / FART_LIFE;
    if (age < 0 || age >= 1) return { opacity: 0, transform: [{ translateX: -99999 }, { translateY: -99999 }, { scale: 1 }] };
    let op = 0.95 * (1 - age * age);
    let sc = (0.55 + 0.75 * age) * P.s;
    if (cut.value > P.b) {
      const k = Math.min(1, (now.value - cut.value) / 140);
      op *= 1 - k;
      sc *= 1 + 0.6 * k;
    }
    return { opacity: op, transform: [{ translateX: P.x - FART_BOX / 2 }, { translateY: P.y - FART_BOX / 2 }, { scale: sc }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: FART_BOX, height: FART_BOX }, st]}>
      {FART_LOBES.map((l, k) => (
        <View key={k} style={{ position: "absolute", left: l.x * FART_BOX, top: l.y * FART_BOX, width: l.d * FART_BOX, height: l.d * FART_BOX, borderRadius: (l.d * FART_BOX) / 2, backgroundColor: l.c,
          borderWidth: l.b ? 2 : 0, borderColor: "rgba(112,120,52,0.7)" }} />
      ))}
    </Animated.View>
  );
});

type PopDurum = { vis: boolean; label: string; sub: string; n: number };
function DepoSimsek({ depo: d, yT }: { depo: Depo<Simsek | null>; yT: SharedValue<number> }) {
  const s = useDepo(d);
  return s ? <SimsekView key={`simsek-${s.k}`} s={s} yT={yT} /> : null;
}
function DepoZar({ depo: d, children }: { depo: Depo<number>; children: (k: number) => React.ReactNode }) {
  const k = useDepo(d);
  return k ? <>{children(k)}</> : null;
}
const BOS_DEPO: Depo<unknown> = depo<unknown>(null);
function DepoGoster<T>({ depo: d, children }: { depo: Depo<T | null>; children: (v: T) => React.ReactNode }) {
  const v = useDepo(d);
  return v ? <>{children(v)}</> : null;
}
function DepoSayi({ depo: d }: { depo: Depo<number> }) {
  return <>{useDepo(d)}</>;
}
function DepoPop({ depo: d, styles, ustDepo }: { depo: Depo<PopDurum>; styles: any; ustDepo?: Depo<unknown> }) {
  const ust = !!useDepo(ustDepo ?? BOS_DEPO);
  const t0 = PERF_KAYIT_ON ? performance.now() : 0;
  useLayoutEffect(() => { if (PERF_KAYIT_ON) perfIz("pop", performance.now() - t0); });
  const p = useDepo(d);
  if (!p.vis) return null;
  return (
    <View style={[styles.perfectWrap, ust && { top: "34%" }]}>
      <PerfectPop key={`${p.n}-${p.label}`} styles={styles} label={p.label} sub={p.sub} big={FAZ1_UI} />
    </View>
  );
}
function PerfectPop({ styles, label, sub, big }: any) {
  const s = useSharedValue(0);
  useEffect(() => {
    s.value = withTiming(1, { duration: 180 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const st = useAnimatedStyle(() => ({
    opacity: s.value,
    transform: [{ scale: 0.6 + s.value * 0.4 }],
  }));
  return (
    <Animated.View style={st} testID="perfect-label">
      <Text style={big ? styles.bigPopText : styles.perfectText}>{label}</Text>
      {sub ? (/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(sub)
        // Yazılı alt satır (Kurukafa): emoji stili renksiz/siyah kalıyordu; ipucu hapı gibi koyu zeminde krem yazı.
        ? <View style={styles.bigPopSubPill}><Text style={styles.bigPopSubText}>{sub}</Text></View>
        : <Text style={styles.bigPopSub}>{sub}</Text>) : null}
    </Animated.View>
  );
}

// REVIZYON-064: diagnostics overlay (PERF_PROBE only). JS reads the UI-thread
// counters every 500 ms and also measures its own rAF gaps (JS-thread stalls).
function PerfProbeOverlay({ top, sv }: any) {
  const [txt, setTxt] = useState("");
  const js = useRef({ n: 0, h: 0, max: 0, last: 0 });
  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      const j = js.current;
      if (j.last) { const d = t - j.last; j.n += 1; if (d > 25) j.h += 1; if (d > j.max) j.max = d; }
      j.last = t;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const id = setInterval(() => {
      const j = js.current;
      setTxt(`UI ${sv.pFrames.value} kare | >25ms ${sv.pHitch.value} (>40 ${sv.pHitchBig.value}) max ${Math.round(sv.pMaxMs.value)}\n` +
        `ucus ${sv.pAirFrames.value} kare, >25ms ${sv.pAirHitch.value} | liste degisimi(ucus) ${sv.pListAir.value}, liste+1 kare icinde takilma ${sv.pHitchNearList.value}\n` +
        `JS ${j.n} kare | >25ms ${j.h} max ${Math.round(j.max)}${HOUSE_AB_FROZEN ? "  [AB: EVLER DONDURULMUS]" : (HOUSE_GRAD_FIXED ? "  [R066: GRADYAN SABIT KUTU]" : "  [R065: FAZ/EV OLAY SAYACI]")}\n` +
        `faz >25ms: bekle ${sv.pHitchIdle.value} / sarj ${sv.pHitchCharge.value} / ucus ${sv.pAirHitch.value} / olu ${sv.pHitchDead.value}\n` +
        `ucus takilma/olay: ev-gorun ${sv.pHitchAppear.value}/${sv.pEvAppear.value}  ev-kaybol ${sv.pHitchGone.value}/${sv.pEvGone.value}  ev-kay/boy ${sv.pHitchMove.value}/${sv.pEvMove.value}  liste-evsiz ${sv.pHitchListOnly.value}/${sv.pListNoHouse.value}  olaysiz ${sv.pHitchNoEvent.value}`);
    }, 500);
    return () => { cancelAnimationFrame(raf); clearInterval(id); };
    // SharedValues are stable for the screen's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 4, right: 4, top, padding: 4, backgroundColor: "rgba(0,0,0,0.6)", borderRadius: 6, zIndex: 50 }}>
      <Text style={{ color: "#fff", fontSize: 10 }}>{txt}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: "#4f9ec4", overflow: "hidden" },
  artTiming: { position: "absolute", top: "25%", left: 16, right: 16, padding: 12, borderRadius: 12, backgroundColor: colors.gameSky },
  // TEMP DEBUG (GORSEL-004 iPhone diagnosis, 2026-09-18) -- delete alongside
  // the panel above once the root cause is found.
  // 2026-09-22 device-rejection fix (item C, defense in depth): moved from
  // bottom-left (inside natural one-handed thumb reach, where an accidental
  // tap while trying to charge a jump could silently freeze the pose -- see
  // the poseOverride reset in onPressIn/onPressOut/cancelCharge above for
  // the actual fix) to a small stack in the top-right corner, away from
  // where a real charge press lands.
  poseDevRow: { position: "absolute", right: 4, top: 46, flexDirection: "row", flexWrap: "wrap", width: 132, justifyContent: "flex-end", gap: 3 },
  poseDevBtn: { backgroundColor: "rgba(0,0,0,0.6)", paddingHorizontal: 5, paddingVertical: 4, borderRadius: 5 },
  artTimingText: { color: colors.hudText, fontSize: 14, marginBottom: 8 },
  artLoadingText: { color: colors.hudText, fontSize: 18, padding: 12 },
  fill: absoluteFill(),
  touch: absoluteFill(),
  world: {
    ...absoluteFill(),
    transformOrigin: "0% 0%",
    pointerEvents: "none",
  },

  backgroundWash: {
    ...absoluteFill(),
    backgroundColor: colors.gameSky,
    opacity: 0.14, // REVIZYON-034: 0.26 -> 0.14 (less desaturation of the master)
  },
  brickImage: { width: "100%", height: "100%" },
  // GORSEL-013 (2026-09-22, device rejection of the GORSEL-012 fix round):
  // the short cap sliver still read on-device as "a line, not a chimney" --
  // the user's own instruction for exactly this outcome is to make the
  // dynamic cap fully transparent rather than iterate on its look again.
  // Physics platforms move independently of the fixed painted scene and
  // cannot be pixel-registered to it, so no per-platform art is drawn here
  // any more: the player's landing surface is invisible, and the real
  // chimneys/rooftops the player appears to be jumping between are the
  // ones already painted into the background. towerCenter (perfect-landing
  // hint, a distinct functional affordance, not "a cap") is intentionally
  // NOT touched here -- it stays visible.
  capShadow: { position: "absolute", top: CONFIG.capHeight, left: 0, right: 0, height: 4, backgroundColor: colors.platformShade, opacity: 0 },
  capHighlight: { position: "absolute", top: 2, left: 3, right: 3, height: 2, backgroundColor: colors.platformCenter, opacity: 0 },
  // GORSEL-012 (2026-09-22): raster brick texture permanently hidden --
  // "tekrarlayan tuğla gövdeler" was explicitly rejected. Kept mounted
  // (still loaded, still tracked by markArtStarted/Loaded("bricks")) rather
  // than deleted, so this is a one-line, easily-reversible style change.
  towerBrick: {
    position: "absolute",
    left: 3,
    right: 3,
    top: CONFIG.capHeight,
    bottom: 0,
    opacity: 0,
  },

  // GORSEL-012 device-rejection fix (2026-09-22, item B): the container is
  // still CONFIG.columnHeight (1600) tall -- UNCHANGED, this is purely a
  // physics-irrelevant render box, collision/footSoles never read it -- but
  // its own flat fill is now transparent. Previously this WAS the "long
  // brown rectangle" the device video showed (colors.platform painted the
  // entire 1600px box solid): only towerCap/capShadow/capHighlight below
  // (already short, CONFIG.capHeight=12px + a few px) remain visible, so
  // what's on screen is a short clean cap at the real landing surface and
  // nothing else -- no long body, no thin column.
  tower: {
    position: "absolute",
    left: 0,
    top: 0,
    height: CONFIG.columnHeight,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: "transparent",
    overflow: "hidden",
    pointerEvents: "none",
  },
  // Tied to the now-invisible tall body -- would otherwise show as its own
  // thin full-height vertical sliver on the right edge. Hidden (opacity 0)
  // rather than deleted, so it is a one-line, easily-reversible change.
  towerShade: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: "14%",
    backgroundColor: colors.platformShade,
    opacity: 0,
  },
  towerCap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: CONFIG.capHeight,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: colors.platformTop,
    borderWidth: 1.5,
    borderColor: colors.platformShade,
    opacity: 0,
  },
  towerCenter: {
    position: "absolute",
    top: CONFIG.capHeight + 3,
    width: CONFIG.perfectTolerance * 2,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.platformCenter,
  },
  // GORSEL-014/OYUN_AKISI-001: sized/positioned per-platform by
  // rooftopStyle0/1/2 (width/height/transform); this is just the base.
  rooftopImage: { position: "absolute", left: 0, top: 0, pointerEvents: "none" },
  rooftopImageFill: { width: "100%", height: "100%" },
  house: { position: "absolute", left: 0, top: 0, height: HOUSE_FACADE_H, pointerEvents: "none" },
  puHouse: { position: "absolute", left: 0, top: 0, pointerEvents: "none" },
  puShadow: { position: "absolute", top: PU_ROOF_H + 10, bottom: 6, backgroundColor: "rgba(40,24,40,0.26)", borderRadius: 4 },
  puWallEdge: { position: "absolute", left: PU_WALL_INSET - 2.5, top: PU_ROOF_H - 3, bottom: 4, backgroundColor: "#fffaf0" },
  puWall: { position: "absolute", left: PU_WALL_INSET, top: PU_ROOF_H - 3, bottom: 6, overflow: "hidden", backgroundColor: "#f6e9cc",
    borderLeftWidth: 2, borderRightWidth: 2, borderBottomWidth: 2, borderColor: "#2a1c16" },
  puWallTex: { position: "absolute", width: PU_WALL_TEX_W, height: PU_WALL_TEX_H },
  puEaveShadow: { position: "absolute", left: 0, right: 0, top: 0, height: 12 },
  puFold: { position: "absolute", left: 0, right: 0, bottom: 10, height: 1.5, backgroundColor: "rgba(42,28,22,0.45)" },
  puSide: { position: "absolute", top: PU_ROOF_H, bottom: 9, width: PU_SIDE, overflow: "hidden", borderRightWidth: 2, borderBottomWidth: 2, borderColor: "#2a1c16",
    transform: [{ skewY: "-24deg" }], transformOrigin: "0% 0%" },
  puTab: { position: "absolute", bottom: 0, width: 14, height: 8, backgroundColor: "#ecdab4", borderWidth: 1.5, borderColor: "#2a1c16",
    borderBottomLeftRadius: 3, borderBottomRightRadius: 3 },
  puHip: { position: "absolute", left: 0, top: 0, width: PU_HIP, height: PU_ROOF_H },
  puHipRWrap: { position: "absolute", top: 0, width: PU_HIP, height: PU_ROOF_H },
  puRoofMid: { position: "absolute", left: PU_HIP, top: 0, height: PU_ROOF_H, overflow: "hidden" },
  puRoofMidImg: { position: "absolute", top: 0, width: PU_ROOF_TILE_W, height: PU_ROOF_H },
  puPageFloor: { position: "absolute", top: PAGE_FLOOR_Y, height: 2200, backgroundColor: PU_PAPER, borderTopWidth: 3, borderColor: "#2a1c16" },
  puPageFold: { position: "absolute", left: 0, right: 0, top: 26, height: 2, backgroundColor: "rgba(120,86,60,0.45)" },
  houseFacade: { position: "absolute", left: 0, right: 0, height: HOUSE_FACADE_H, overflow: "hidden" },
  houseCol: { position: "absolute", width: HOUSE_COL_W * FACADE_CELLS, height: HOUSE_PERIOD },
  houseFill: { width: "100%", height: "100%" },
  houseLight: { position: "absolute", left: 0, top: 0, bottom: 0, width: "18%" },
  houseShade: { position: "absolute", right: 0, top: 0, bottom: 0, width: "28%" },
  houseEaveShadow: { position: "absolute", left: 0, right: 0, top: 0, height: 14 },
  houseLightFixed: { position: "absolute", left: 0, top: 0, bottom: 0, width: HOUSE_GRAD_W, transformOrigin: "0% 0%" },
  houseShadeFixed: { position: "absolute", right: 0, top: 0, bottom: 0, width: HOUSE_GRAD_W, transformOrigin: "100% 0%" },
  houseEaveFixed: { position: "absolute", left: 0, top: 0, height: 14, width: HOUSE_GRAD_W, transformOrigin: "0% 0%" },
  houseGradFill: { position: "absolute", left: 0, top: 0, right: 0, bottom: 0 },
  houseEdgeL: { position: "absolute", left: 0, top: 0, bottom: 0, width: HOUSE_EDGE_W, backgroundColor: HOUSE_EDGE_COLOR },
  houseEdgeR: { position: "absolute", right: 0, top: 0, bottom: 0, width: HOUSE_EDGE_W, backgroundColor: HOUSE_EDGE_COLOR },
  houseShadeStrip: { position: "absolute", right: HOUSE_EDGE_W, top: 0, bottom: 0, width: 7, backgroundColor: "rgba(40,24,14,0.26)" },
  targetGlow: { position: "absolute", left: 0, top: 0, width: GLOW_W, height: GLOW_H, pointerEvents: "none", transformOrigin: "0% 100%" },
  houseClip: { position: "absolute", top: 0, overflow: "hidden" },
  houseRoofImg: { position: "absolute", top: 0, width: HOUSE_ROOF_W, height: HOUSE_ROOF_H },
  houseRoofClipL: { position: "absolute", width: HOUSE_CLIP_S, height: HOUSE_CLIP_S, overflow: "hidden", transformOrigin: "0% 0%", transform: [{ rotate: HOUSE_HIP_DEG }] },
  houseRoofUnL: { position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: "0% 0%", transform: [{ rotate: HOUSE_HIP_NEG_DEG }] },
  houseRoofClipR: { position: "absolute", width: HOUSE_CLIP_S, height: HOUSE_CLIP_S, overflow: "hidden", transformOrigin: "100% 0%", transform: [{ rotate: HOUSE_HIP_NEG_DEG }] },
  houseRoofUnR: { position: "absolute", left: 0, top: 0, width: HOUSE_CLIP_S, height: HOUSE_CLIP_S, transformOrigin: "100% 0%", transform: [{ rotate: HOUSE_HIP_DEG }] },
  houseHipLine: { position: "absolute", top: 0, width: 3, backgroundColor: "#3a2218", borderColor: "rgba(226,150,108,0.65)" },
  houseHipLineL: { transformOrigin: "0% 0%", transform: [{ rotate: HOUSE_HIP_DEG }], borderRightWidth: 1 },
  houseHipLineR: { transformOrigin: "100% 0%", transform: [{ rotate: HOUSE_HIP_NEG_DEG }], borderLeftWidth: 1 },
  houseSnowLip: { position: "absolute", left: 0, right: 0, top: 0, height: 9, borderRadius: 5, backgroundColor: "rgba(250,252,255,0.96)" },
  houseIcicles: { position: "absolute", left: 0, height: 40 },
  houseIcicle: { position: "absolute", top: 0, width: 0, height: 0, borderLeftColor: "transparent", borderRightColor: "transparent", borderTopColor: "rgba(226,240,255,0.95)" },
  houseWet: { position: "absolute", left: 0, top: 0, right: 0, bottom: 0, backgroundColor: "rgba(22,32,58,0.13)" },
  houseGutterImg: { position: "absolute", top: 0, width: HOUSE_GUTTER_W, height: HOUSE_GUTTER_H },
  playableChimneyCap: { position: "absolute", left: 0, top: 0, height: 8, borderTopLeftRadius: 3, borderTopRightRadius: 3, backgroundColor: "#9f573d", borderWidth: 1.25, borderColor: "rgba(74,42,34,0.78)", overflow: "hidden" },
  playableChimneyCapHighlight: { position: "absolute", left: 2, right: 2, top: 1, height: 2, backgroundColor: "rgba(239,171,121,0.76)" },

  // GORSEL-006 sprite box: square, same aspect as the 1024x1024 canvas, sized
  // from the physical sole span (SPRITE_SCALE) -- never from device pixels.

  burst: { position: "absolute", left: 0, top: 0, width: 1, height: 1, pointerEvents: "none" },
  burstDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.perfect,
  },

  sfxBtn: { position: "absolute", right: 14, width: 40, height: 40, borderRadius: 20, flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(42,27,18,0.78)", borderWidth: 1.5, borderColor: "rgba(255,250,241,0.6)", zIndex: 60 },
  sfxBtnMuted: { backgroundColor: "rgba(192,71,43,0.9)" },
  sfxBtnText: { fontSize: 14, fontWeight: "800", color: "#fff" },
  hud: { position: "absolute", left: 0, right: 0, alignItems: "center", pointerEvents: "none", zIndex: 35 }, // yağış (30) skorun arkasında kalsın
  scoreText: {
    fontSize: 56,
    fontWeight: "800",
    color: colors.hudText,
    letterSpacing: -1,
    textShadowColor: "rgba(255,255,255,0.55)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  bestText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.hudText,
    letterSpacing: 1,
    marginTop: -4,
    textShadowColor: "rgba(255,255,255,0.55)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },

  hint: {
    position: "absolute",
    bottom: 70,
    left: 0,
    right: 0,
    alignItems: "center",
    pointerEvents: "none",
  },
  hintText: { fontSize: 14, fontWeight: "600", color: colors.muted },
  // POPUP-002: the paper sky is dark blue, so the Popup HUD is light text with a
  // firm dark shadow (same size/position); the hint sits on a small dark pill.
  fogHudShadow: { textShadowColor: "rgba(0,0,0,0.95)", textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 6 },
  newRecordHud: { color: "#ffd25e", textShadowColor: "rgba(42,27,18,0.85)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3, fontWeight: "900" },
  fallMsgWrap: { position: "absolute", width: 180, alignItems: "center", zIndex: 90 },
  fallMsgText: { backgroundColor: "rgba(32,20,12,0.86)", color: "#fff8ec", fontSize: 22, fontWeight: "900", paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 999, overflow: "hidden", textAlign: "center" },
  puScoreText: { color: "#ffffff", textShadowColor: "rgba(16,24,40,0.85)", textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 },
  puBestText: { color: "#ffffff", textShadowColor: "rgba(16,24,40,0.9)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  puHintText: { color: "#ffffff", backgroundColor: "rgba(20,28,44,0.62)", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12, overflow: "hidden" },

  perfectWrap: {
    position: "absolute",
    top: "26%",
    left: 0,
    right: 0,
    alignItems: "center",
    pointerEvents: "none",
  },
  perfectText: {
    fontSize: 34,
    fontWeight: "900",
    color: colors.perfect,
    letterSpacing: 1,
  },

  debug: {
    position: "absolute",
    right: 14,
    backgroundColor: "rgba(32,70,83,0.82)",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    minWidth: 132,
    pointerEvents: "none",
  },
  debugText: {
    color: "#EAF6F4",
    fontSize: 12,
    fontVariant: ["tabular-nums"],
    lineHeight: 18,
  },

  dailyChip: { marginTop: 2, fontSize: 12, fontWeight: "800", color: "#2a1b12", opacity: 0.8 },
  modeSegWrap: { position: "absolute", left: 0, right: 0, alignItems: "center", zIndex: 60 },
  modeSeg: { flexDirection: "row", backgroundColor: "rgba(255,250,241,0.78)", borderRadius: 999, borderWidth: 1.5, borderColor: "rgba(42,27,18,0.35)", padding: 3 },
  modeSegBtn: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
  modeSegBtnOn: { backgroundColor: "#c0472b" },
  modeSegText: { fontSize: 13, fontWeight: "800", color: "#2a1b12" },
  modeSegTextOn: { color: "#fff8ec" },
  stopCardNew: { fontSize: 14, fontWeight: "800", color: "#c0472b", marginTop: 4 },
  albumOverlay: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, backgroundColor: "rgba(20,12,6,0.55)", alignItems: "center", justifyContent: "center", zIndex: 80 },
  albumCard: { width: "90%", maxWidth: 400, maxHeight: "82%", backgroundColor: "#fff8ec", borderRadius: 22, borderWidth: 3, borderColor: "#c0472b", padding: 16 },
  albumTitle: { fontSize: 22, fontWeight: "900", color: "#2a1b12", textAlign: "center" },
  skorKutu: { alignSelf: "stretch", backgroundColor: "#f6ead6", borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12, marginBottom: 10 },
  skorBaslik: { fontSize: 13, fontWeight: "900", color: "#6e4632", textAlign: "center", marginBottom: 4 },
  skorSatir: { flexDirection: "row", alignItems: "center", paddingVertical: 3 },
  skorAd: { flex: 1, fontSize: 15, fontWeight: "700", color: "#2a1b12", marginRight: 8 },
  skorSayi: { width: 44, fontSize: 15, fontWeight: "900", color: "#2a1b12", textAlign: "center", fontVariant: ["tabular-nums"] },
  skorEtiket: { fontSize: 12, fontWeight: "800", color: "#9a7a62" },
  albumSub: { fontSize: 13, fontWeight: "700", color: "#7a5a44", textAlign: "center", marginTop: 2, marginBottom: 10 },
  albumGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", paddingBottom: 10 },
  albumItem: { width: "48%", marginBottom: 12, alignItems: "center" },
  albumImg: { width: "100%", aspectRatio: 10 / 7 }, // overflow:hidden telefonda resmi köşede minicik kırpıyordu (kullanıcı ekran görüntüsü 14:04)
  bigCardOverlay: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, backgroundColor: "rgba(10,6,3,0.7)", alignItems: "center", justifyContent: "center", zIndex: 90 },
  bigCardFrame: { width: "94%", maxWidth: 520, backgroundColor: "#f6eedc", borderRadius: 6, padding: 10, paddingBottom: 14, transform: [{ rotate: "-1.5deg" }] },
  bigCardImg: { width: "100%", aspectRatio: 10 / 7 },
  bigCardStamp: { position: "absolute", left: 10, top: 10, backgroundColor: "rgba(246,238,220,0.92)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  bigCardName: { fontSize: 20, fontWeight: "900", color: "#50281e" },
  bigCardSub: { fontSize: 12, fontWeight: "600", color: "#6e4632" },
  bigCardNote: { marginTop: 10, fontSize: 16, fontStyle: "italic", color: "#3b2418", textAlign: "center" },
  bigCardSign: { marginTop: 4, fontSize: 13, color: "#6e4632", textAlign: "right" },
  arrivalCard: { position: "absolute", right: 14, width: 132, backgroundColor: "#f6eedc", borderRadius: 4, padding: 5, paddingBottom: 6, zIndex: 41, transform: [{ rotate: "-6deg" }], shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  arrivalImg: { width: "100%", aspectRatio: 10 / 7 },
  arrivalText: { marginTop: 3, fontSize: 11, fontWeight: "800", color: "#50281e", textAlign: "center" },
  albumLocked: { backgroundColor: "#e8dcc6", borderWidth: 2, borderColor: "#cdbb9c", borderStyle: "dashed", alignItems: "center", justifyContent: "center" },
  albumLockedText: { fontSize: 30, fontWeight: "900", color: "#b8a17e" },
  albumName: { marginTop: 4, fontSize: 14, fontWeight: "800", color: "#2a1b12" },
  modeBtn: { width: "100%", marginTop: 10, borderRadius: 16, paddingVertical: 12, alignItems: "center", borderWidth: 2, borderColor: "#c0472b", backgroundColor: "#fff8ec" },
  modeBtnText: { color: "#c0472b", fontSize: 16, fontWeight: "800" },
  stopBannerWrap: { position: "absolute", left: 0, right: 0, alignItems: "center", zIndex: 40 },
  // EDITOR-DUZELTME: durak bandı daha koyu, dolu zemin + gölgeli net yazı (yağmur/gökte okunur).
  stopSign: { backgroundColor: "#13314f", borderRadius: 10, borderWidth: 3, borderColor: "#f4ead8", paddingHorizontal: 18, paddingVertical: 7,
    shadowColor: "#000", shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  stopTitle: { color: "#fffaf0", fontSize: 24, fontWeight: "900", letterSpacing: 0.5, textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.55)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  stopSignPier: { backgroundColor: "#e2a33a", borderColor: "#2a1b12", paddingHorizontal: 22, paddingVertical: 9 },
  stopTitlePier: { color: "#2a1b12", fontSize: 28 },
  stopSignSubPier: { color: "#2a1b12" },
  challengeBox: { width: "100%", borderRadius: 14, padding: 10, marginBottom: 10, alignItems: "center" },
  challengeWin: { backgroundColor: "#e3f2d6" },
  challengeLose: { backgroundColor: "#f6e0d6" },
  challengeTitle: { fontSize: 13, fontWeight: "800", color: "#6e4632" },
  challengeMain: { fontSize: 18, fontWeight: "900", color: "#2a1b12", marginTop: 2 },
  friendRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 8, borderRadius: 12, marginBottom: 6, backgroundColor: "#fff", borderWidth: 1, borderColor: "#ead8c0" },
  friendAvatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#3c2878", alignItems: "center", justifyContent: "center", marginRight: 10 },
  friendAvatarText: { color: "#fff", fontWeight: "900", fontSize: 16 },
  friendName: { flex: 1, fontSize: 16, fontWeight: "800", color: "#2a1b12" },
  pcWrap: { width: "86%", maxWidth: 370 },
  // OYUN SONU küçük kart (2026-11-23, Claudex planı; menü kartı pc* stillerini aynen kullanır)
  // EDITOR-DUZELTME-2: zIndex 32 -> yağış katmanı (PrecipLayer, 30) kartların arkasında kalır.
  goOverlay: { justifyContent: "flex-start", backgroundColor: "rgba(20,48,58,0.22)", zIndex: 32 },
  goWrap: { width: "76%", maxWidth: 330 },
  goShrink: { flexShrink: 1 },
  goCardHafif: { overflow: "visible", shadowOpacity: 0 },
  goAirmailUst: { borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  goScroll: { flexGrow: 0 },
  goInner: { margin: 8, marginTop: 6, paddingTop: 6, paddingBottom: 4, paddingHorizontal: 12 },
  goGreeting: { fontSize: 16, marginLeft: 40, marginRight: 46, marginBottom: 0 },
  goScore: { fontSize: 48, lineHeight: 54 },
  goPlayBtn: { marginTop: 6, paddingVertical: 9 },
  goSmIconRow: { marginTop: 6 },
  goSmLabel: { marginTop: 0 },
  goSmBest: { marginBottom: 2 },
  goSmLine: { paddingVertical: 2, marginTop: 2 },
  goSmHand: { fontSize: 17 },
  goSmLakap: { fontSize: 16, marginTop: 0 },
  goSmLink: { marginTop: 4 },
  goSmIcon: { width: 44, height: 44, borderRadius: 22 },
  goStamp: { right: 14, top: 18, width: 46, height: 54 },
  goSticker: { left: -14, top: -20, width: 70, height: 70, borderRadius: 35 },
  pcTilt: { transform: [{ rotate: "-2deg" }] },
  pcTiltR: { transform: [{ rotate: "1.5deg" }] },
  pcTicket: { overflow: "visible" },
  pcNotch: { position: "absolute", top: "50%", marginTop: -9, width: 18, height: 18, borderRadius: 9, backgroundColor: "#fbf3e2" },
  pcMenuRow: { flexDirection: "row", alignItems: "center", alignSelf: "stretch", marginRight: 56, gap: 12, marginBottom: 2 },
  pcWeatherRow: { flexDirection: "row", alignItems: "center", flexShrink: 1, gap: 5 },
  pcWeatherAttr: { fontSize: 10, fontWeight: "600", color: "#7a5a44", textDecorationLine: "underline" },
  pcWeatherText: { flexShrink: 1, fontFamily: "Noteworthy-Bold", fontSize: 17, color: "#1f4e79" },
  pcWeatherLine: { marginTop: 2, gap: 8 },
  amcaBubble: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 30, paddingVertical: 18, borderRadius: 40, backgroundColor: "#fff8ec", borderWidth: 5, borderColor: "#6e4632" },
  amcaBubbleText: { fontSize: 40, fontWeight: "800", color: "#4a2c1c", flexShrink: 1 },
  pcMenuNote: { fontSize: 18, alignSelf: "stretch", marginRight: 56, textAlign: "left", marginBottom: 2 },
  pcGreetingC: { fontFamily: PC_SCRIPT, fontSize: 20, color: "#1f4e79", alignSelf: "stretch", marginRight: 56, marginLeft: 6 },
  pcVerdict: { fontFamily: PC_TYPE, fontSize: 30, marginTop: 4, alignSelf: "stretch", marginRight: 58, textAlign: "left" },
  pcMiniRow: { flexDirection: "row", gap: 10, marginTop: 12, alignSelf: "stretch", justifyContent: "center" },
  pcMini: { flex: 1, maxWidth: 160, alignItems: "center", paddingVertical: 12, paddingHorizontal: 6, backgroundColor: "#fff", borderWidth: 1.5, borderStyle: "dashed", borderColor: "#c9a77c", borderRadius: 4, shadowColor: "#2a1b12", shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  pcMiniWho: { fontFamily: PC_HAND, fontSize: 17, color: "#1f4e79" },
  pcMiniBig: { fontFamily: PC_TYPE, fontSize: 24, color: "#2a1b12", marginTop: 2 },
  pcMiniSmall: { fontFamily: PC_TYPE, fontSize: 11, color: "#8a6a4a" },
  pcPostmarkSm: { width: 70, height: 70, borderRadius: 35, right: -14, top: undefined, bottom: -18 },
  pcPostmarkInnerSm: { width: 60, height: 60, borderRadius: 30, paddingHorizontal: 4 },
  pcCard: { backgroundColor: "#fbf3e2", borderRadius: 6, overflow: "hidden", shadowColor: "#2a1b12", shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 } },
  pcAirmail: { flexDirection: "row", height: 10, overflow: "hidden" },
  pcStripe: { width: 26, height: 10, transform: [{ skewX: "-35deg" }], marginRight: -4 },
  pcInner: { margin: 10, marginTop: 8, paddingTop: 14, paddingBottom: 12, paddingHorizontal: 16, borderWidth: 2, borderStyle: "dashed", borderColor: "#c9a77c", borderRadius: 4, alignItems: "center" },
  pcGreeting: { fontFamily: PC_SCRIPT, fontSize: 20, color: "#1f4e79", marginBottom: 2, alignSelf: "stretch", marginLeft: 48, marginRight: 52 },
  pcLabel: { fontFamily: PC_TYPE, fontSize: 12, letterSpacing: 3, color: "#9b7a5c", marginTop: 4 },
  pcScore: { fontFamily: PC_TYPE, fontSize: 76, color: "#2a1b12", lineHeight: 86 },
  pcBest: { fontFamily: PC_TYPE, fontSize: 14, color: "#7a5a44", marginBottom: 6 },
  pcLine: { alignSelf: "stretch", borderBottomWidth: 1.5, borderBottomColor: "#d9c3a3", borderStyle: "dotted", paddingVertical: 4, marginTop: 4 },
  pcHand: { fontFamily: PC_HAND, fontSize: 19, color: "#1f4e79", textAlign: "center" },
  pcIconRow: { flexDirection: "row", justifyContent: "center", gap: 10, marginTop: 14 },
  pcIconBtn: { alignItems: "center" },
  pcIconCircle: { width: 54, height: 54, borderRadius: 27, backgroundColor: "#fff", borderWidth: 2, borderColor: "#e6cdb0", alignItems: "center", justifyContent: "center" },
  pcIconCircleSm: { width: 46, height: 46, borderRadius: 23 },
  // EDITOR-DUZELTME-2: 11,5 -> 13,5 (Kartpostal/Kediler sayaçları okunur).
  pcIconLabel: { marginTop: 4, fontSize: 13.5, fontWeight: "800", color: "#6e4632" },
  pcStamp: { position: "absolute", right: 18, top: 22, width: 54, height: 64, borderWidth: 4, borderColor: "#fff", borderRadius: 2, transform: [{ rotate: "6deg" }], shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, backgroundColor: "#fff" },
  pcSticker: { position: "absolute", left: -18, top: -26, width: 84, height: 84, borderRadius: 42, overflow: "hidden", borderWidth: 3, borderColor: "#fff", backgroundColor: "#f3d9b0", transform: [{ rotate: "-8deg" }] },
  pcPostmark: { position: "absolute", right: 2, top: 96, width: 106, height: 106, borderRadius: 53, borderWidth: 3, borderColor: "rgba(140,30,70,0.9)", alignItems: "center", justifyContent: "center" },
  pcPostmarkInner: { width: 90, height: 90, borderRadius: 45, paddingHorizontal: 8, borderWidth: 1.5, borderColor: "rgba(140,30,70,0.9)", alignItems: "center", justifyContent: "center" },
  pcPostmarkBig: { fontFamily: PC_TYPE, fontSize: 14, color: "rgba(140,30,70,0.95)", marginVertical: 2 },
  pcPostmarkSmall: { fontFamily: PC_TYPE, fontSize: 8, color: "rgba(140,30,70,0.95)", letterSpacing: 1 },
  menuOverlay: { ...absoluteFill(), alignItems: "center", backgroundColor: "rgba(20,48,58,0.12)", zIndex: 32 },
  menuTitle: { fontSize: 42, fontWeight: "900", color: "#fff8ec", letterSpacing: 3, textShadowColor: "rgba(42,27,18,0.65)", textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 8 },
  eventPill: { backgroundColor: "rgba(192,71,43,0.92)", paddingHorizontal: 14, paddingVertical: 4, borderRadius: 14, marginTop: 0, marginBottom: 6, maxWidth: "92%", transform: [{ rotate: "-2deg" }] },
  eventPillText: { color: "#fff8ec", fontWeight: "900", fontSize: 15 },
  menuTag: { fontSize: 9, color: "rgba(255,248,236,0.7)", marginTop: -8, marginBottom: 6 },
  menuSub: { fontSize: 16, fontWeight: "800", color: "#fff8ec", marginTop: 2, marginBottom: 10, textShadowColor: "rgba(42,27,18,0.6)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  menuCard: { paddingTop: 14, paddingBottom: 10 },
  iconBtn: { flexDirection: "row", justifyContent: "center", gap: 8 },
  linkRow: { flexDirection: "row", alignItems: "center", alignSelf: "center", gap: 6, marginTop: 10 },
  raceCols: { flexDirection: "row", gap: 8, marginTop: 10, width: "100%" },
  raceCol: { flex: 1, alignItems: "center", paddingVertical: 10, paddingHorizontal: 6, borderRadius: 14, backgroundColor: "#fff", borderWidth: 2, borderColor: "#ead8c0" },
  raceColWin: { borderColor: "#e2a33a", borderWidth: 3, backgroundColor: "#fff6df" },
  raceBig: { fontSize: 24, fontWeight: "900", color: "#2a1b12", marginTop: 2 },
  raceSmall: { fontSize: 12, fontWeight: "700", color: "#8a6a4a" },
  raceVerdict: { fontSize: 30, fontWeight: "900", textAlign: "center", marginTop: 2 },
  raceRow: { flexDirection: "row", alignItems: "center", marginTop: 8, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, backgroundColor: "#fff", borderWidth: 1, borderColor: "#ead8c0" },
  raceWho: { fontSize: 15, fontWeight: "900", color: "#2a1b12" },
  raceStat: { flex: 1, fontSize: 14, fontWeight: "800", color: "#6e4632", textAlign: "right" },
  raceNote: { fontSize: 11, color: "#8a6a4a", textAlign: "center", marginTop: 8 },
  friendScore: { fontSize: 12, fontWeight: "700", color: "#8a6a4a", marginTop: 1 },
  friendGo: { fontSize: 14, fontWeight: "900", color: "#c0472b" },
  friendMsg: { fontSize: 14, color: "#6e4632", textAlign: "center", marginVertical: 12 },
  friendPill: { width: "100%", marginTop: 10, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#3c2878" },
  friendPillText: { flex: 1, fontSize: 14, fontWeight: "800", color: "#fff" },
  friendPillGo: { marginLeft: 8, fontSize: 15, fontWeight: "900", color: "#ffd66b" },
  lakapLine: { marginTop: 2, fontFamily: PC_HAND, fontSize: 18, color: "#a8432a", textAlign: "center" },
  toastWrap: { position: "absolute", left: 16, right: 16, alignItems: "center", zIndex: 95 },
  // EDITOR-DUZELTME-2: kural bandı (büyük başlık + tek satır açıklama).
  kuralWrap: { position: "absolute", left: 18, right: 18, alignItems: "center", zIndex: 96 },
  kuralBox: { backgroundColor: "rgba(26,18,46,0.92)", borderRadius: 18, borderWidth: 2, borderColor: "rgba(255,248,236,0.85)", paddingHorizontal: 22, paddingVertical: 12, alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.45, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  kuralBaslik: { color: "#ffd25e", fontSize: 32, fontWeight: "900", letterSpacing: 0.5, textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.6)", textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 },
  kuralAlt: { marginTop: 2, color: "#fff8ec", fontSize: 18, fontWeight: "800", textAlign: "center" },
  toastText: { backgroundColor: "rgba(30,20,60,0.92)", color: "#fff", fontSize: 15, fontWeight: "800", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, overflow: "hidden", textAlign: "center" },
  goInfoPill: { width: "100%", marginTop: 10, borderRadius: 12, paddingVertical: 7, paddingHorizontal: 10, alignItems: "center", backgroundColor: "rgba(192,71,43,0.08)" },
  goInfoMain: { fontSize: 14, fontWeight: "800", color: "#2a1b12", textAlign: "center" },
  goNextRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6, alignSelf: "stretch", paddingHorizontal: 6 },
  goNextCard: { width: 46, height: 32, borderRadius: 3, overflow: "hidden", backgroundColor: "#d8c9a8", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#fff" },
  goNextQ: { fontSize: 16, fontWeight: "800", color: "#fff", textShadowColor: "rgba(0,0,0,0.5)", textShadowRadius: 3 },
  goNextBar: { flex: 1, height: 8, borderRadius: 4, backgroundColor: "rgba(31,78,121,0.15)", overflow: "hidden" },
  goNextFill: { height: 8, borderRadius: 4, backgroundColor: "#c0472b" },
  goIpucu: { marginTop: 6, marginBottom: 2, fontSize: 14, fontWeight: "700", color: "#1f4e79", textAlign: "center", paddingHorizontal: 8 },
  goInfoNew: { marginTop: 3, fontSize: 13, fontWeight: "700", color: "#9a5a1e", textAlign: "center" },
  goLink: { marginTop: 8, fontSize: 14, fontWeight: "800", color: "#c0472b", textAlign: "center" },
  goIconRow: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginTop: 14 },
  goIcon: { flex: 1, marginHorizontal: 3, alignItems: "center", paddingVertical: 8, borderRadius: 14, backgroundColor: "#fff8ec", borderWidth: 2, borderColor: "#e6cdb0" },
  goIconEmoji: { fontSize: 24 },
  goIconLabel: { marginTop: 2, fontSize: 11, fontWeight: "800", color: "#6e4632" },
  goCodeRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 12 },
  goCodeLabel: { fontSize: 12, fontWeight: "700", color: "#9b7a5c", marginRight: 8 },
  goCodeValue: { fontSize: 17, fontWeight: "900", letterSpacing: 1.5, color: "#2a1b12" },
  goCopyBtn: { marginLeft: 8, width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center", backgroundColor: "#fff8ec", borderWidth: 2, borderColor: "#e6cdb0" },
  goCopyText: { fontSize: 16 },
  codeShow: { width: "100%", marginTop: 10, borderRadius: 12, borderWidth: 2, borderStyle: "dashed", borderColor: "#c0472b", paddingVertical: 6, alignItems: "center", backgroundColor: "#fffdf6" },
  codeShowLabel: { fontSize: 12, fontWeight: "700", color: "#6e4632" },
  codeShowValue: { fontSize: 24, fontWeight: "900", letterSpacing: 2, color: "#2a1b12" },
  challengeRow: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  challengeHalf: { width: "48%" },
  challengeChip: { marginTop: 6, alignSelf: "center", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, overflow: "hidden", fontSize: 15, fontWeight: "900", color: "#fff", backgroundColor: "rgba(60,40,120,0.85)" },
  codeInput: { marginTop: 12, marginBottom: 6, borderWidth: 2, borderColor: "#c0472b", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 24, fontWeight: "800", letterSpacing: 2, color: "#2a1b12", backgroundColor: "#fff", textAlign: "center" },
  codeError: { color: "#b23a2a", fontWeight: "700", textAlign: "center", marginBottom: 6 },
  skullChip: { marginTop: 6, alignSelf: "center", paddingHorizontal: 14, paddingVertical: 5, borderRadius: 14, overflow: "hidden", fontSize: 17, fontWeight: "900", color: "#fff" },
  skullBadge: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 30, borderWidth: 5, borderColor: "#fff8ec" },
  skullBadgeText: { fontSize: 46, fontWeight: "900", color: "#fff" },
  skullChipUp: { backgroundColor: "rgba(196,140,32,0.9)" },
  skullChipDown: { backgroundColor: "rgba(178,48,40,0.9)" },
  bridgeWrap: { position: "absolute", left: 0, right: 0, alignItems: "center", zIndex: 39 },
  bridgePill: { backgroundColor: "rgba(20,40,70,0.78)", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 6, alignItems: "center" },
  bridgeName: { color: "#f4ead8", fontSize: 13, fontWeight: "700", marginBottom: 4 },
  bridgeRow: { flexDirection: "row", alignItems: "center" },
  bridgeSide: { color: "#f4ead8", fontSize: 11, fontWeight: "600" },
  bridgeTrack: { width: 120, height: 6, borderRadius: 3, backgroundColor: "rgba(244,234,216,0.3)", marginHorizontal: 8, overflow: "hidden" },
  bridgeFill: { height: 6, borderRadius: 3, backgroundColor: "#e8a33d" },
  stopSignSub: { color: "#f4ead8", fontSize: 13, fontWeight: "800", textAlign: "center", marginTop: 1 },
  stopSubPill: { marginTop: 6, backgroundColor: "rgba(255,248,236,0.88)", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 3 },
  stopSub: { color: "#2a1b12", fontSize: 16, fontWeight: "800" },
  stopCardBox: { alignSelf: "stretch", alignItems: "center", backgroundColor: "#f3e3c8", borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 16, marginTop: -6 },
  stopCardMain: { fontSize: 16, fontWeight: "800", color: "#2a1b12" },
  stopCardSub: { fontSize: 14, fontWeight: "700", color: "#7a5a44", marginTop: 2 },
  flagPole: { position: "absolute", left: 0, top: 0, width: 4, height: 54, backgroundColor: "#3a281c" },
  flagCloth: { position: "absolute", left: 4, top: 2, backgroundColor: "#c0472b", borderWidth: 1.5, borderColor: "#fff8ec", paddingHorizontal: 7, paddingVertical: 4, borderTopRightRadius: 6, borderBottomRightRadius: 6 },
  flagText: { color: "#fff8ec", fontSize: 14, fontWeight: "900", letterSpacing: 0.5 },
  rakipCloth: { backgroundColor: "#1f4e79", borderWidth: 2 },
  rakipText: { fontSize: 16.5 },
  rakipSonuc: { color: "#1f4e79", fontSize: 15, fontWeight: "900", textAlign: "center", marginTop: 4 },
  overlay: {
    ...absoluteFill(),
    backgroundColor: "rgba(20,48,58,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "84%",
    maxWidth: 360,
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: "center",
    ...Platform.select({
      web: { boxShadow: "0px 12px 24px rgba(0,0,0,0.15)" },
      default: {
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 8,
      },
    }),
  },
  gameOverTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.onSurface,
    marginBottom: 20,
  },
  finalBest: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.muted,
    marginTop: 4,
    marginBottom: 24,
  },
  gameOverLine: {
    fontSize: 13,
    fontStyle: "italic",
    color: colors.muted,
    marginTop: -16,
    marginBottom: 24,
    textAlign: "center",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.muted,
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 56,
    fontWeight: "800",
    color: colors.onSurface,
    marginTop: 2,
  },
  playBtn: {
    width: "100%",
    backgroundColor: colors.brandPrimary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  playBtnPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  // FAZ1 Turkish result card + HUD bits (plain Views, no clipping masks)
  trCard: {
    width: "86%", maxWidth: 370, backgroundColor: "#fff8ec", borderRadius: 22, borderWidth: 3, borderColor: "#c0472b",
    paddingTop: 18, paddingBottom: 14, paddingHorizontal: 22, alignItems: "center",
    ...Platform.select({
      web: { boxShadow: "0px 12px 24px rgba(0,0,0,0.25)" },
      default: { shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
    }),
  },
  kilimRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  kilimDot: { width: 10, height: 10, transform: [{ rotate: "45deg" }] },
  trScore: { fontSize: 72, fontWeight: "900", color: "#2a1b12", marginTop: -2, letterSpacing: -2 },
  trBest: { fontSize: 15, fontWeight: "700", color: "#7a5a44", marginTop: 0, marginBottom: 18 },
  recordBadge: { backgroundColor: "#e2a33a", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 5, marginBottom: 18 },
  recordBadgeText: { color: "#2a1b12", fontSize: 15, fontWeight: "900", letterSpacing: 1 },
  bubble: { alignSelf: "stretch", backgroundColor: "#f3e3c8", borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, marginBottom: 22 },
  bubbleText: { fontSize: 17, lineHeight: 23, fontWeight: "700", color: "#3a281c", textAlign: "center" },
  bubbleTail: { position: "absolute", bottom: -7, left: 34, width: 14, height: 14, backgroundColor: "#f3e3c8", transform: [{ rotate: "45deg" }] },
  trPlayBtn: { width: "100%", backgroundColor: "#c0472b", borderRadius: 16, paddingVertical: 16, alignItems: "center" },
  trBuildTag: { fontSize: 9, color: "rgba(58,40,28,0.35)", marginTop: 10 },
  hintPill: { backgroundColor: "rgba(32,20,12,0.72)", borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  hintPillText: { color: "#fff8ec", fontSize: 16, fontWeight: "800", letterSpacing: 0.3 },
  bigPopText: {
    fontSize: 60, fontWeight: "900", color: "#ffcf4a", textAlign: "center", letterSpacing: -1,
    textShadowColor: "rgba(60,30,10,0.9)", textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 2,
  },
  bigPopSub: { fontSize: 40, textAlign: "center", marginTop: -2 },
  bigPopSubPill: { alignSelf: "center", marginTop: 4, backgroundColor: "rgba(32,20,12,0.72)", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6, maxWidth: 320 },
  bigPopSubText: { color: "#fff8ec", fontSize: 16, fontWeight: "800", textAlign: "center", letterSpacing: 0.2 },
  playBtnText: {
    color: colors.onBrandPrimary,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
}));
