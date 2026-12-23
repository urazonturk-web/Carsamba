// Centralized game-facing copy/flavor text. Kept here (not inlined in JSX)
// so a future localization pass has one place to look, per the dialogue
// workshop's integration package (dialog-mizah/entegrasyon-teslimi-2026-09-18.md,
// Paket 2 / D6-2). No i18n system exists yet -- this is plain string exports,
// not a translation table.

// D6-2: the approved result-screen line.
export const GAME_OVER_LINE = "Havada emindin, yerde şaşkındın.";

// OYUNSONU-IGNE (2026-12-12, kullanıcı: "güzel olmuş ... çeşitlendirelim, sürekli aynıları dönmesin").
// Ton: sokak ağzı küçümseme; hakaret sözcüğü yok, imge/mahalle süsü yok, kısa ve düz.
// Düşüşte iğne, rekorda ya da arkadaş geçince övgü.
// 2026-12-13 kullanıcı: "Evet, aç" → normal sürümde açık; kapatmak için derlemede EXPO_PUBLIC_IGNE=0.
export const QUIP_ON = process.env.EXPO_PUBLIC_IGNE !== "0";

export const IGNE: readonly string[] = [
  "Bu skoru kimseye gösterme.",
  "Sil bu oyunu. Sana göre değil.",
  "Boşuna uğraşma kardeşim, sende yok.",
  "Kimse senden bişey beklemiyodu zaten.",
  "Bu oyun sana fazla gelir kanka.",
  "Bırak kanka, olmuyo.",
  "Yok yok, sende o iş yok.",
  "Bunu da mı beceremedin?",
  "Hiç zorlama kardeşim.",
  "Bu muydu yani?",
  "Sen başka bişeyle uğraş bence.",
  "Ciddi ciddi denedin mi bunu?",
  "Napıyosun kardeşim ya?",
  "Hadi kanka, sil şunu.",
  "Bu skorla bi daha gelme.",
  "Kimseye söylemem, merak etme.",
  "Telefonu ters mi tutuyosun?",
  "Bunu ilk kez oynayan da yapar.",
  "Emek vermişsin, belli. Olmamış ama.",
  "Ben olsam utanırdım.",
  "Kafana takma, herkes yapamaz.",
  "Bi dene daha, belki şans döner.",
];

export const REKOR: readonly string[] = [
  "Bak bu oldu işte.",
  "Rekor kırdın kanka. Gösterebilirsin artık.",
  "Sonunda be. Rekor.",
  "Tamam, kabul. İyiydi.",
  "Bunu herkese göster.",
  "Kimse beklemiyodu. Yaptın.",
];

/** Arkadaşı geçince; ad eksiz kullanılır (Türkçe ek sorunu olmasın). */
export const ARKADAS: readonly ((ad: string) => string)[] = [
  (ad) => `${ad} geride kaldı kanka.`,
  (ad) => `${ad} bunu görmesin, üzülür.`,
  (ad) => `Söyle ${ad} da görsün.`,
  (ad) => `${ad} şimdi düşünsün.`,
];

// Son kullanılanlar: havuzun yarısı dolmadan aynı cümle tekrar gelmez.
const son = new Map<string, number[]>();
function sec(havuz: string, liste: readonly unknown[], haric: readonly unknown[] = []): number {
  const n = liste.length;
  const gecmis = son.get(havuz) ?? [];
  const bos = Array.from({ length: n }, (_, i) => i).filter((i) => !gecmis.includes(i) && !haric.includes(liste[i]));
  const i = bos[Math.floor(Math.random() * bos.length)];
  son.set(havuz, [...gecmis, i].slice(-Math.floor(n / 2)));
  return i;
}

// Build 52: yeni oyuncuya "sil" denmesin; ilk rekora "sonunda" uymaz.
export const ACEMIYE_YOK: readonly string[] = ["Sil bu oyunu. Sana göre değil.", "Hadi kanka, sil şunu.", "Bunu ilk kez oynayan da yapar."];
export const ILK_REKORA_YOK: readonly string[] = ["Sonunda be. Rekor."];

/** Oyun sonu sözü: arkadaş geçildiyse o, rekorsa övgü, yoksa iğne. acemi: ilk birkaç oyun. */
export function oyunSonuSozu(score: number, prevBest: number, gecilenAd?: string, acemi = false): string {
  if (gecilenAd) return ARKADAS[sec("arkadas", ARKADAS)](gecilenAd);
  if (score > prevBest && score > 0) return REKOR[sec("rekor", REKOR, prevBest > 0 ? [] : ILK_REKORA_YOK)];
  return IGNE[sec("igne", IGNE, acemi ? ACEMIYE_YOK : [])];
}

// FAZ1: emoji under the "+N" of a multi-tower jump. 2026-11-11 user: the word
// shouts ("Oha!") read too crude -- use emoji instead of words.
export function multiJumpShout(towers: number): string {
  if (towers >= 5) return "🧿🚀";
  if (towers === 4) return "🚀";
  if (towers === 3) return "🔥";
  return "👏";
}
