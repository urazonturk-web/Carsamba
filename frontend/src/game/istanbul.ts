// GERÇEK İSTANBUL (2026-11-17, kullanıcı: "hava o gün İstanbul'da nasıl ise bizim oyunda da gerçek zamanlı
// olsun … ilk üçünü yapalım"; ai_review_evidence/YARATICI-FIKIR-2026-11-17/RAPOR.md).
// 1) Gerçek saat: gün doğumu/batımı İstanbul için internetsiz hesaplanır; gökyüzü en az o saatin tonunda olur.
// 2) Ay evresi: internetsiz; dolunayda Boğaz'da yakamoz.
// 3) Hava: yalnız GÖRÜNÜŞ (fizik, kamera, çatı aynı). Kullanıcı konumu istenmez, sabit İstanbul koordinatı.
//    Kaynak şimdilik Open-Meteo (anahtarsız; ücretsiz katmanı ticari olmayan kullanım içindir -> TestFlight
//    denemesi için). App Store'dan önce Apple WeatherKit'e geçilmeli (hesap işlemi, kullanıcı onayı gerekir).

export const ISTANBUL_ON = true as boolean;
/** Menüdeki hava satırına dokununca hava türleri sırayla denenir; uzun basınca gece + dolunay denemesi. */
export const WEATHER_TEST_TAP = true as boolean;

const LAT = 41.0082;
const LON = 28.9784;
const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const TR_OFFSET_MS = 3 * 3_600_000; // Türkiye 2016'dan beri sabit UTC+3

/** Bugünün (İstanbul takvimiyle) gün doğumu ve batımı, epoch ms. */
export function sunTimes(now = Date.now()) {
  const local = new Date(now + TR_OFFSET_MS);
  const day0 = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const J = day0 / DAY_MS + 2440587.5 + 0.5; // öğlen civarı
  const n = Math.round(J - 2451545.0 + 0.0008);
  const Js = n - LON / 360;
  const M = (357.5291 + 0.98560028 * Js) % 360;
  const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
  const L = (M + C + 180 + 102.9372) % 360;
  const Jt = 2451545 + Js + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD);
  const sinD = Math.sin(L * RAD) * Math.sin(23.4397 * RAD);
  const cosD = Math.cos(Math.asin(sinD));
  const cosW = (Math.sin(-0.833 * RAD) - Math.sin(LAT * RAD) * sinD) / (Math.cos(LAT * RAD) * cosD);
  const w = Math.acos(Math.max(-1, Math.min(1, cosW))) / RAD;
  const toMs = (jd: number) => (jd - 2440587.5) * DAY_MS;
  return { rise: toMs(Jt - w / 360), set: toMs(Jt + w / 360) };
}

/** Gerçek saate göre gökyüzü adımı (oyundakiyle aynı ölçek: 0 sabah, 1 öğle, 2 ikindi, 3 gün batımı, 4 gece). */
export function realSkyStep(now = Date.now()) {
  const { rise, set } = sunTimes(now);
  const min = 60_000;
  if (now < rise - 25 * min || now > set + 40 * min) return 4;
  if (now >= set - 50 * min) return 3;
  if (now >= set - 4 * 60 * min) return 2;
  if (now >= rise + 4 * 60 * min) return 1;
  return 0;
}

const SYNODIC = 29.530588853;
const NEW_MOON_2000 = Date.UTC(2000, 0, 6, 18, 14);

/** Ay: yaş (gün), aydınlık oranı 0..1, büyüyor mu, Türkçe adı, dolunay mı. */
export function moonInfo(now = Date.now()) {
  const age = ((((now - NEW_MOON_2000) / DAY_MS) % SYNODIC) + SYNODIC) % SYNODIC;
  const illum = (1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2;
  const waxing = age < SYNODIC / 2;
  const full = Math.abs(age - SYNODIC / 2) < 1.5;
  const name = age < 1.5 || age > SYNODIC - 1.5 ? "Yeni ay" : full ? "Dolunay"
    : Math.abs(age - SYNODIC / 4) < 1.5 ? "İlk dördün" : Math.abs(age - (3 * SYNODIC) / 4) < 1.5 ? "Son dördün"
    : illum < 0.5 ? "Hilal" : "Şişkin ay";
  return { age, illum, waxing, full, name };
}

export type WeatherKind = "acik" | "bulutlu" | "yagmur" | "kar" | "sis";
export type WindKind = "lodos" | "poyraz" | null;
export type IstWeather = { kind: WeatherKind; wind: WindKind; temp: number; at: number; test?: boolean; light?: boolean;
  /** "apple" = WeatherKit (ekranda  Weather atfı zorunlu), "om" = Open-Meteo (yalnız deneme yedeği). */
  src?: "apple" | "om"; legalUrl?: string };

/** 2026-11-17: kaynak Apple WeatherKit. Open-Meteo yalnız WeatherKit yanıt vermezse yedek (ücretsiz katmanı ticari
 *  olmayan kullanım içindir) -> App Store'dan önce false yapılmalı. */
export const OPEN_METEO_FALLBACK = true as boolean;

const WIND_FROM = (windKmh: number, windDir: number): WindKind =>
  windKmh < 20 ? null : windDir >= 190 && windDir <= 255 ? "lodos" : windDir >= 15 && windDir <= 75 ? "poyraz" : null;

/** Apple WeatherKit condition (WeatherCondition.rawValue) -> oyun havası. */
export function mapAppleCondition(cond: string, windKmh: number, windDir: number): { kind: WeatherKind; wind: WindKind; light: boolean } {
  const SNOW = ["snow", "heavySnow", "flurries", "sunFlurries", "blizzard", "blowingSnow", "sleet", "wintryMix", "freezingRain"];
  const RAIN = ["rain", "heavyRain", "drizzle", "freezingDrizzle", "sunShowers", "hail", "isolatedThunderstorms",
    "scatteredThunderstorms", "thunderstorms", "strongStorms", "tropicalStorm", "hurricane"];
  const LIGHT = ["drizzle", "freezingDrizzle", "sunShowers"];
  let kind: WeatherKind = "acik";
  if (SNOW.includes(cond)) kind = "kar";
  else if (RAIN.includes(cond)) kind = "yagmur";
  else if (cond === "foggy" || cond === "haze" || cond === "smoky") kind = "sis";
  else if (cond === "cloudy" || cond === "mostlyCloudy") kind = "bulutlu";
  return { kind, wind: WIND_FROM(windKmh, windDir), light: kind === "yagmur" && LIGHT.includes(cond) };
}

/** WeatherKit sonucu (yerel modülden) -> IstWeather. */
export function fromApple(r: { ok: boolean; condition?: string; temp?: number; windKmh?: number; windDir?: number; legalUrl?: string } | null): IstWeather | null {
  if (!r || !r.ok || !r.condition) return null;
  const m = mapAppleCondition(r.condition, +(r.windKmh ?? 0), +(r.windDir ?? 0));
  return { ...m, temp: Math.round(+(r.temp ?? 0)), at: Date.now(), src: "apple", legalUrl: r.legalUrl };
}

export const WEATHER_CACHE_KEY = "byz.weather.v2"; // v2: kaynak Apple WeatherKit
export const WEATHER_TOAST_KEY = "byz.weatherToastDay.v1";
export const WEATHER_STALE_MS = 6 * 3_600_000;
export const WEATHER_REFRESH_MS = 30 * 60_000;

const KIND_NAME: Record<WeatherKind, string> = { acik: "Açık", bulutlu: "Kapalı", yagmur: "Yağmurlu", kar: "Karlı", sis: "Sisli" };

/** WMO hava kodu + rüzgâr -> oyun havası. Rüzgâr yönü: esmeye başladığı yön (derece). */
export function mapWeather(code: number, windKmh: number, windDir: number): { kind: WeatherKind; wind: WindKind; light: boolean } {
  let kind: WeatherKind = "acik";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) kind = "kar";
  else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) kind = "yagmur";
  else if (code === 45 || code === 48) kind = "sis";
  else if (code === 3) kind = "bulutlu";
  let wind: WindKind = null;
  if (windKmh >= 20) {
    if (windDir >= 190 && windDir <= 255) wind = "lodos"; // güneybatı
    else if (windDir >= 15 && windDir <= 75) wind = "poyraz"; // kuzeydoğu
  }
  // Çisenti / hafif sağanak (WMO 51, 53, 56, 61, 80): "Hafif yağmurlu", daha az damla.
  const light = kind === "yagmur" && [51, 53, 56, 61, 80].includes(code);
  return { kind, wind, light };
}

export async function fetchWeather(): Promise<IstWeather | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}`
    + "&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&timezone=Europe%2FIstanbul";
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    if (!r.ok) return null;
    const j = await r.json();
    const c = j?.current;
    if (!c || typeof c.weather_code !== "number") return null;
    const m = mapWeather(c.weather_code, +c.wind_speed_10m || 0, +c.wind_direction_10m || 0);
    return { ...m, temp: Math.round(+c.temperature_2m || 0), at: Date.now(), src: "om" };
  } catch {
    return null;
  }
}

export function parseWeather(raw: unknown): IstWeather | null {
  if (typeof raw !== "string") return null;
  try {
    const w = JSON.parse(raw);
    if (!w || !(w.kind in KIND_NAME)) return null;
    return { kind: w.kind, wind: w.wind === "lodos" || w.wind === "poyraz" ? w.wind : null, temp: +w.temp || 0, at: +w.at || 0, light: !!w.light,
      src: w.src === "apple" ? "apple" : "om", legalUrl: typeof w.legalUrl === "string" ? w.legalUrl : undefined };
  } catch {
    return null;
  }
}

/** Menü kartpostalındaki damga: "17 Kasım, Lodos, 14°". 2026-11-17 kullanıcı: el yazısında "·" eksi gibi
 *  görünüp "-15°" sanılıyordu -> virgülle ayrılır; eksi yalnız sıcaklık gerçekten sıfırın altındaysa görünür. */
/** Türkçe küçük harf (İ→i, I→ı); Hermes'te yerel ayarlı toLocaleLowerCase'e güvenmeden. */
export function trKucuk(s: string) {
  return s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
}

export function weatherStamp(w: IstWeather, months: readonly string[], now = Date.now()) {
  const d = new Date(now + TR_OFFSET_MS);
  const parts = [`${d.getUTCDate()} ${months[d.getUTCMonth()]}`];
  if (w.wind) parts.push(w.wind === "lodos" ? "Lodos" : "Poyraz");
  if (w.kind !== "acik" || !w.wind) parts.push(w.light ? "Hafif yağmurlu" : KIND_NAME[w.kind]);
  parts.push(`${w.temp}°`);
  // EDITOR-DUZELTME-2: virgülden sonrası küçük harf ("3 Aralık, poyraz, hafif yağmurlu, 7°"); ay adı büyük kalır.
  return parts.map((p, i) => (i === 0 ? p : trKucuk(p))).join(", ");
}

/** Günün ilk koşusunda tek satır. */
// EDITOR-DUZELTME (2026-12-03): bildirimler kısa (≤6 kelime).
export function weatherLine(w: IstWeather, night: boolean, fullMoon: boolean) {
  if (w.kind === "kar") return "İstanbul'a kar yağıyor!";
  if (w.kind === "yagmur") return w.light ? "Yağmur çiseliyor, şemsiyeni unutma!" : "Yağmur var, şemsiyeni unutma!";
  if (w.kind === "sis") return "Boğaz'da sis var, vapurlar düdükte.";
  if (w.wind === "lodos") return "Lodos var, çamaşırları topla!";
  if (w.wind === "poyraz") return "Poyraz esiyor, atkını tak!";
  if (night && fullMoon) return "Bu gece dolunay, Boğaz'da yakamoz.";
  if (w.kind === "bulutlu") return "Hava kapalı, tam çay havası.";
  return night ? "Gece oldu, yıldızlar çatılarda." : "Hava açık, tam zıplamalık!";
}

// MEVSİM (2026-11-17, kullanıcı: "mevsimine göre de"; ai_review_evidence/MEVSIM-2026-11-17/RAPOR.md):
// takvim temel, gerçek sıcaklık düzeltir (>= 26 °C yaz, <= 7 °C kış). Yalnız görünüş.
export type Season = "ilkbahar" | "yaz" | "sonbahar" | "kis";
export const SEASON_NAME: Record<Season, string> = { ilkbahar: "İlkbahar", yaz: "Yaz", sonbahar: "Sonbahar", kis: "Kış" };
export function seasonFor(now = Date.now(), temp?: number | null): Season {
  if (temp != null && temp >= 26) return "yaz";
  if (temp != null && temp <= 7) return "kis";
  const m = new Date(now + TR_OFFSET_MS).getUTCMonth(); // 0 = Ocak
  return m <= 1 || m === 11 ? "kis" : m <= 4 ? "ilkbahar" : m <= 7 ? "yaz" : "sonbahar";
}

/** Deneme sırası (menüde dokununca). season verilmişse mevsim de denenir. */
export const WEATHER_TEST_CYCLE: Array<{ kind: WeatherKind; wind: WindKind; season?: Season; light?: boolean }> = [
  { kind: "yagmur", wind: null }, { kind: "kar", wind: null, season: "kis" }, { kind: "sis", wind: null },
  { kind: "acik", wind: "lodos" }, { kind: "bulutlu", wind: "poyraz" }, { kind: "bulutlu", wind: null },
  { kind: "acik", wind: null, season: "ilkbahar" }, { kind: "acik", wind: null, season: "yaz" },
  { kind: "acik", wind: null, season: "sonbahar" }, { kind: "acik", wind: null, season: "kis" },
];

/** Türkiye saatiyle bugünün anahtarı. */
export function trDayKey(now = Date.now()) {
  const d = new Date(now + TR_OFFSET_MS);
  return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`;
}
