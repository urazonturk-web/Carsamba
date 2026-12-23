import { Platform } from "react-native";
import { requireOptionalNativeModule } from "expo";

export type GameCenterPlayer = { authenticated: boolean; displayName: string; underage: boolean };

type Native = {
  isAuthenticated(): boolean;
  authenticate(): Promise<GameCenterPlayer>;
  submitScore(score: number, leaderboardId: string): Promise<boolean>;
  submitScoreTower?(score: number, tower: number, leaderboardIds: string[]): Promise<boolean>;
  showLeaderboard(leaderboardId: string): Promise<boolean>;
  copyText?(text: string): boolean;
  challengeFriend?(seed: number, score: number, from: string): Promise<ChallengeSendResult>;
  loadChallenges?(): Promise<{ incoming: FriendChallenge[]; results: FriendChallenge[] }>;
  finishChallenge?(matchID: string, score: number, name: string): Promise<{ status: string; message?: string }>;
  removeChallenge?(matchID: string): Promise<boolean>;
  loadFriends?(leaderboardId: string): Promise<{ status: string; message?: string; friends: GameCenterFriend[] }>;
  challengePlayer?(playerID: string, seed: number, score: number, from: string, race: string): Promise<ChallengeSendResult>;
  finishChallengeRace?(matchID: string, score: number, name: string, race: string, outcome: number): Promise<{ status: string; message?: string }>;
  battery?(): Promise<{ level: number; state: number }>;
  istanbulWeather?(): Promise<AppleWeather>;
  shareSnapshot?(x: number, y: number, w: number, h: number, message: string): Promise<string>;
  storeCanPay?(): boolean;
  requestReview?(): Promise<boolean>;
  storeProducts?(ids: string[]): Promise<StoreProduct[]>;
  storePurchase?(id: string): Promise<StorePurchaseResult>;
  storeOwned?(): Promise<string[]>;
  storeRestore?(): Promise<string[]>;
  multiplayerRestricted?(): boolean;
  isTestBuild?(): boolean;
  findMatch?(mode: string, timeoutMs: number): Promise<RealMatchResult>;
  cancelFind?(): Promise<boolean>;
  sendData?(base64: string, reliable: boolean): Promise<boolean>;
  disconnect?(): Promise<boolean>;
  addListener?(event: string, cb: (e: any) => void): { remove(): void };
};

export type GameCenterFriend = { id: string; name: string; alias: string; score?: number; tower?: number };
export type FriendChallenge = { matchID: string; seed: number; score: number; from: string; reply?: number; replier?: string; race?: string; replyRace?: string };
export type ChallengeSendResult = { status: "sent" | "cancelled" | "error" | "not_signed_in" | "replaced"; matchID?: string; message?: string };

// Optional: null on Android/web or in a binary built before this module existed,
// so the game never crashes just because Game Center is missing.
const native = Platform.OS === "ios" ? requireOptionalNativeModule<Native>("ByzantionGameCenter") : null;

const NOT_SIGNED_IN: GameCenterPlayer = { authenticated: false, displayName: "", underage: false };

export const gameCenterAvailable = native != null;

/** Simülatör kurulumu mu (telefonda, TestFlight dahil, false). Yerel işlev yoksa deneme sayılır. */
export const denemeKurulumu: boolean = (() => { try { return native?.isTestBuild?.() ?? true; } catch { return true; } })();

export async function authenticate(): Promise<GameCenterPlayer> {
  if (!native) return NOT_SIGNED_IN;
  try {
    return await native.authenticate();
  } catch {
    return NOT_SIGNED_IN;
  }
}

/** Düğmeden giriş: en çok 8 sn beklenir (Apple giriş penceresi açılmazsa sonsuza dek bekleme olmasın). */
export function authenticateSureli(): Promise<GameCenterPlayer> {
  return Promise.race([authenticate(), new Promise<GameCenterPlayer>((res) => setTimeout(() => res(NOT_SIGNED_IN), 8000))]);
}

export async function submitScore(score: number, leaderboardId: string): Promise<boolean> {
  if (!native || score <= 0) return false;
  try {
    return await native.submitScore(Math.floor(score), leaderboardId);
  } catch {
    return false;
  }
}

/** Skoru birden çok tabloya (rekor + haftalık) gönderir; bağlam = koşunun son kulesi (arkadaş bayrağı).
 *  Eski derlemede işlev yoksa yalnız ilk tabloya eski yolla gönderir. */
export async function submitScoreTower(score: number, tower: number, leaderboardIds: string[]): Promise<boolean> {
  if (!native || score <= 0 || !leaderboardIds.length) return false;
  try {
    if (typeof native.submitScoreTower === "function") return await native.submitScoreTower(Math.floor(score), Math.max(0, Math.floor(tower)), leaderboardIds);
    return await native.submitScore(Math.floor(score), leaderboardIds[0]);
  } catch {
    return false;
  }
}

export async function showLeaderboard(leaderboardId: string): Promise<boolean> {
  if (!native) return false;
  try {
    return await native.showLeaderboard(leaderboardId);
  } catch {
    return false;
  }
}

/** Metni panoya kopyalar (iOS). Eski bir derlemede işlev yoksa false döner. */
export function copyText(text: string): boolean {
  if (!native || typeof native.copyText !== "function") return false;
  try {
    return native.copyText(text);
  } catch {
    return false;
  }
}

/** MEYDAN OKUMA · ARKADAŞ: Game Center arkadaş seçme ekranı (sıra tabanlı maç). */
export async function challengeFriend(seed: number, score: number, from: string): Promise<ChallengeSendResult> {
  if (!native || typeof native.challengeFriend !== "function") return { status: "error", message: "unavailable" };
  try { return await native.challengeFriend(seed, Math.floor(score), from); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}
export async function loadChallenges(): Promise<{ incoming: FriendChallenge[]; results: FriendChallenge[] }> {
  if (!native || typeof native.loadChallenges !== "function") return { incoming: [], results: [] };
  try { return await native.loadChallenges(); } catch { return { incoming: [], results: [] }; }
}
export async function finishChallenge(matchID: string, score: number, name: string) {
  if (!native || typeof native.finishChallenge !== "function") return { status: "error" };
  try { return await native.finishChallenge(matchID, Math.floor(score), name); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}
export async function removeChallenge(matchID: string) {
  if (!native || typeof native.removeChallenge !== "function") return false;
  try { return await native.removeChallenge(matchID); } catch { return false; }
}
export function onChallenge(event: "onChallenge" | "onChallengeResult", cb: (c: FriendChallenge) => void): () => void {
  if (!native || typeof native.addListener !== "function") return () => {};
  const sub = native.addListener(event, cb);
  return () => sub.remove();
}

/** Game Center arkadaş listesi (ilk seferde iOS izin sorar). */
export async function loadFriends(leaderboardId: string): Promise<{ status: string; message?: string; friends: GameCenterFriend[] }> {
  if (!native || typeof native.loadFriends !== "function") return { status: "unavailable", friends: [] };
  try { return await native.loadFriends(leaderboardId); } catch (e: any) { return { status: "error", message: String(e?.message ?? e), friends: [] }; }
}
/** Seçilen arkadaşa doğrudan meydan okuma gönderir (Apple ekranı açılmaz). */
export async function challengePlayer(playerID: string, seed: number, score: number, from: string, race = ""): Promise<ChallengeSendResult> {
  if (!native || typeof native.challengePlayer !== "function") return { status: "error", message: "unavailable" };
  try { return await native.challengePlayer(playerID, seed, Math.floor(score), from, race); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}
/** HAYALET YARIŞ: yarışın sonucunu ve kaydını maça yazıp bitirir (outcome: 1 kazandım, -1 kaybettim, 0 berabere). */
export async function finishChallengeRace(matchID: string, score: number, name: string, race: string, outcome: number) {
  if (!native || typeof native.finishChallengeRace !== "function") return { status: "error" };
  try { return await native.finishChallengeRace(matchID, Math.floor(score), name, race, outcome); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}

/** Pil: level 0..1 (-1 bilinmiyor), charging = takılı/dolu. Modül yoksa null. */
export async function battery(): Promise<{ level: number; charging: boolean } | null> {
  if (!native?.battery) return null;
  try {
    const b = await native.battery();
    return { level: b.level, charging: b.state === 2 || b.state === 3 };
  } catch {
    return null;
  }
}

export type AppleWeather = { ok: boolean; condition?: string; temp?: number; windKmh?: number; windDir?: number; legalUrl?: string; message?: string };
/** Apple WeatherKit ile İstanbul'un şu anki havası. Modül yoksa/eski ikilide null. */
export async function istanbulWeather(): Promise<AppleWeather | null> {
  if (!native?.istanbulWeather) return null;
  try {
    return await native.istanbulWeather();
  } catch (e: any) {
    return { ok: false, message: String(e?.message ?? e) };
  }
}

/** PAYLAŞIM KARTPOSTALI: ekrandaki dikdörtgeni (pencere koordinatı, nokta) görüntü olarak paylaşır. */
export async function shareSnapshot(x: number, y: number, w: number, h: number, message: string): Promise<"shared" | "cancelled" | "error" | "unavailable"> {
  if (!native?.shareSnapshot) return "unavailable";
  try { return (await native.shareSnapshot(x, y, w, h, message)) as any; } catch { return "error"; }
}

// ÇAY (2026-11-25): "Amcaya çay ısmarla" — StoreKit 2 (Apple'ın ödeme sayfası). Modül yoksa sessizce boş döner.
export type StoreProduct = { id: string; price: string; name: string };
export type StorePurchaseResult = { status: "purchased" | "cancelled" | "pending" | "error"; id?: string; message?: string };

/** Apple'ın puan penceresini ister. Apple yılda en çok 3 kez gösterir ve kararı kendisi verir; true = istendi. */
export async function requestReview(): Promise<boolean> {
  if (Platform.OS !== "ios" || !native?.requestReview) return false;
  try { return await native.requestReview(); } catch { return false; }
}

/** Bu cihazda satın alma açık mı (Ekran Süresi kısıtı). Modül eskiyse true varsayar. */
export function storeCanPay(): boolean {
  if (!native?.storeCanPay) return true;
  try { return native.storeCanPay(); } catch { return true; }
}
export async function storeProducts(ids: string[]): Promise<StoreProduct[]> {
  if (!native?.storeProducts) return [];
  try { return await native.storeProducts(ids); } catch { return []; }
}
export async function storePurchase(id: string): Promise<StorePurchaseResult> {
  if (!native?.storePurchase) return { status: "error", message: "unavailable" };
  try { return await native.storePurchase(id); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}
export async function storeOwned(): Promise<string[]> {
  if (!native?.storeOwned) return [];
  try { return await native.storeOwned(); } catch { return []; }
}
/** null = geri yükleme yapılamadı (ağ, giriş iptal); [] = hesapta satın alma yok. */
export async function storeRestore(): Promise<string[] | null> {
  if (!native?.storeRestore) return null;
  try { return await native.storeRestore(); } catch { return null; }
}
export function onStoreUpdate(cb: (e: { id: string; revoked: boolean }) => void): { remove(): void } | null {
  if (!native?.addListener) return null;
  return native.addListener("onStoreUpdate", cb);
}

// CANLI YARIŞ 2. aşama (2026-11-29): Game Center gerçek zamanlı maç (GKMatch).
export type RealMatchPlayer = { id: string; name: string };
export type RealMatchResult = { status: "found" | "cancelled" | "timeout" | "error"; players?: RealMatchPlayer[]; localId?: string; message?: string };
/** Modül bu derlemede GKMatch destekliyor mu (eski ikilide false). */
export const realMatchAvailable = typeof native?.findMatch === "function";
/** Ekran Süresi çok oyunculuyu kapattıysa true. */
export function multiplayerRestricted(): boolean {
  if (!native?.multiplayerRestricted) return false;
  try { return native.multiplayerRestricted(); } catch { return false; }
}
/** "invite": Apple'ın arkadaş davet ekranı. "auto": ekransız rastgele rakip; timeoutMs dolunca iptal. */
export async function findMatch(mode: "invite" | "auto", timeoutMs = 30_000): Promise<RealMatchResult> {
  if (!native?.findMatch) return { status: "error", message: "unavailable" };
  try { return await native.findMatch(mode, timeoutMs); } catch (e: any) { return { status: "error", message: String(e?.message ?? e) }; }
}
export async function cancelFind(): Promise<void> {
  if (!native?.cancelFind) return;
  try { await native.cancelFind(); } catch {}
}
/** base64 veriyi maçtaki diğer oyuncuya gönderir. */
export async function sendData(base64: string, reliable = true): Promise<boolean> {
  if (!native?.sendData) return false;
  try { return await native.sendData(base64, reliable); } catch { return false; }
}
export async function disconnect(): Promise<void> {
  if (!native?.disconnect) return;
  try { await native.disconnect(); } catch {}
}
export type MatchDataEvent = { from: string; data: string };
export type PlayerStateEvent = { id: string; state: "connected" | "disconnected" | "unknown" };
/** Maç olayları: veri, oyuncu bağlantı durumu, hata, davet kabulüyle kurulan maç. Aboneliği kaldıran işlev döner. */
export function onRealMatch(event: "onMatchData", cb: (e: MatchDataEvent) => void): () => void;
export function onRealMatch(event: "onPlayerState", cb: (e: PlayerStateEvent) => void): () => void;
export function onRealMatch(event: "onMatchError", cb: (e: { message: string }) => void): () => void;
export function onRealMatch(event: "onMatchFound", cb: (e: RealMatchResult) => void): () => void;
export function onRealMatch(event: string, cb: (e: any) => void): () => void {
  if (!native?.addListener) return () => {};
  const sub = native.addListener(event, cb);
  return () => sub.remove();
}
