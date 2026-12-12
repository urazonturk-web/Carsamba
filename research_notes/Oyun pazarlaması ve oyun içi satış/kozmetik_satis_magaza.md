# In-game cosmetic sales design for casual mobile games (store, pricing, offers, hybrid IAP + rewarded ads), 2024–2026

Context: Byzantion. A one-tap iPhone game sold through permanent character purchases at about 79,99 TL each. It has no server, no ads, no currency, and its players are Turkish-first.
Research date: 2026-12-12. About 20 tool calls. Several primary reports (GameAnalytics 2025 benchmarks, Appodeal eCPM PDF, Apple TRY tier chart) could not be read in full, so their figures are listed under Gaps.

## 1. Store presentation: try-before-buy, showing characters in action, when to surface the store, rotation

### Takeaway
No public source measures the conversion lift from previewing or test-running a cosmetic skin in a casual mobile game. The closest evidence is try-before-buy (TBYB) in other contexts, and it points the same way: a trial that ends on a complete, satisfying loop converts well. Best practice is to show the cosmetic in action where players see it, and to use rotation or scarcity to create urgency.

### Cited Findings
- **Data:** Pistol Whip (Meta Quest) offered a free 20-minute trial in a soft launch (Jul 20 – Aug 19, 2022) and reported a 7.5% trial-to-purchase conversion. The developers tied the trial length to a full play loop so each scene ended with "a sense of accomplishment". — [Meta Developers](https://developers.meta.com/horizon/blog/pistol-whip-75-conversion-rate-try-before-you-buy-tbyb-insights-best-practices/)
- **Guidance:** Meta recommends ending a trial at a cliffhanger or a rewarding stopping point. It also recommends comparing conversion with and without TBYB, since TBYB can lower conversion for some loops or genres, and running the test about 30 days for significance. — [Meta: Buyer confidence with TBYB](https://developers.meta.com/horizon/blog/buyer-confidence-try-before-you-buy/)
- **Data (loose analogue):** Panzerdog's Google Play Instant demo found that users who played the instant version had a 3x higher install conversion than store-page visitors. That is try-before-install, not a cosmetic preview. — [Android Developers: Panzerdog](https://developer.android.com/stories/games/panzerdog)
- **Practice (Naavik, 2022):** Show cosmetics where they are seen: lobbies, result screens, replays from cinematic angles and slow motion.
  - A rotating item shop creates urgency because an item "might never be in the Shop ever again" (Rocket League example).
  - Time-limited (rental) cosmetics let players try looks more cheaply. Some players dislike losing items.
  — [Naavik: Selling Cosmetics Part 2](https://naavik.co/f2p-mobile/selling-cosmetics-part-2/)
- **Data (Naavik, 2022):** Players are about 3x more likely to consider spending on cosmetics than on power. Decorative skins appear in roughly half of the top 20% highest-grossing US mobile games. — [Naavik](https://naavik.co/f2p-mobile/selling-cosmetics-part-2/)
- **Practice:** Stumble Guys runs a shop that rotates monthly (skins, animations, emotes) and sells bundles in small, medium and large sizes. — [Stumble Guys help center](https://stumbleguys.helpshift.com/hc/en/4-stumble-guys/faq/107-what-are-the-stumble-currencies/)
- **Practice:** Stumble Guys sells creator-linked bundles for only a few weeks. — [Stumble Guys news](https://www.stumbleguys.com/news/jonbtc)
- **Data (timing):** On iOS the first purchase typically happens about two days after install. Among the fewer than 5% of users who pay, purchases happen daily over the first 10 days. — [AppsFlyer State of Gaming App Marketing 2024](https://www.appsflyer.com/resources/reports/gaming-app-marketing-2024-report/)

### Inferences
- **Free trial run (opinion):** For Byzantion, a "try this character for 1 run" mode is the natural TBYB unit, because one run is a complete loop. The character's unique fall scene is the emotional payoff, so the trial should end on that fall scene, followed by a buy prompt.
- **When to surface the store (opinion, extrapolated from the timing data):** Since purchases cluster in the first days, show the store early, for example after the 2nd or 3rd fall or after a first personal record. Showing it at the very first fall is probably too early.
- **Rotation (opinion):** A "this week's featured character" slot with a "new" badge is a serverless rotation. It can be driven by the device date. Real scarcity would require removing items, which conflicts with a small catalogue.

### Gaps
- No public A/B data on skin preview or test runs in casual mobile games.
- No data on "new" badge lift.
- No data comparing store placement (after a fall vs. after a record vs. the main menu).

## 2. Pricing: price points, Apple Türkiye tiers, anchoring, bundles, what a single cosmetic should cost in Turkey

### Takeaway
Apple now sets local prices in TRY. Türkiye can be chosen as a base storefront, so a TL price stays fixed while other storefronts adjust. However, the current TRY price-point list was not retrieved. No source gives the "right" TL price for a cosmetic. Turkish market data shows low revenue per download, which argues for keeping single cosmetics cheap and using a bundle as the anchor.

### Cited Findings
- **Data:** If Türkiye (or Egypt, Nigeria, Tanzania) is the base storefront for an app or in-app purchase (excluding auto-renewable subscriptions), Apple will not change the price on that storefront during tax or FX updates. — [Apple Developer News](https://developer.apple.com/news/?id=9o2nwe38)
- **History:** Apple raised Türkiye prices for apps and in-app purchases (not auto-renewable subscriptions) in December 2021 because of the lira's depreciation. Tier 1 went from 10.99 TL to 16.99 TL. — [Apple Developer News, Dec 2021](https://developer.apple.com/news/?id=4li349ao); [MacRumors](https://www.macrumors.com/2021/12/08/app-store-pricing-increase-turkey/)
- **Market size, Türkiye 2025:**
  - Domestic mobile game revenue was $347M (+6% YoY, a record) on 1.8B downloads (−4% YoY, the third straight year of decline). Data is current to April 1, 2026. — [Mobidictum on AppMagic 2026 report](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/)
  - Adjust gives a conflicting figure of $427.5M. — [search summary of GameDev.net / Adjust coverage](https://gamedev.net/news/turkiyes-domestic-mobile-revenue-grew-6-to-347m-in-2025-r3836/)
  - The top domestic grossers are PUBG Mobile ($17.3M), eFootball ($10.4M) and Whiteout Survival ($10M). — [Mobidictum](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/)
- **Data:** Adjust says Turkish gamers are "much less sticky" than the global audience. — [Adjust: Turkey app trends](https://www.adjust.com/blog/turkey-app-trends-2025/)
- **Benchmark:** The most expensive IAP in Crossy Road was a one-time $3.99 coin doubler plus character. Characters could also be earned with in-game coins. — [Pocket Gamer](https://www.pocketgamer.com/crossy-road/crossy-road-uses-a-free-to-play-model-to-make-over-1m-without-going-the-dungeon/)
- **Practice (Naavik):** Modular cosmetics create more price points. Collecting a full set can be rewarded (PUBG Mobile has tested this). — [Naavik](https://naavik.co/f2p-mobile/selling-cosmetics-part-2/)

### Inferences
- **Revenue per download (rough):** $347M ÷ 1.8B gives about $0.19 per download for Türkiye. The two figures may not share the same scope, so this is only a rough signal of very low per-user spend.
- **Price structure (opinion):** Keep single characters at a low psychological TL point ending in ,99. Add an "all characters" bundle priced at roughly 2–2.5x one character, so the single price serves as the anchor. Optionally add a one-time first-purchase discount on one character. These are standard patterns, but I found no Turkey-specific evidence for exact numbers.
- **79,99 TL:** Whether this is right cannot be judged from the sources found. Converting it to USD requires a current exchange rate, which I did not retrieve.

### Gaps
- The current Apple TRY price-point list (the tier chart in App Store Connect) was not retrieved. Check it in App Store Connect under Pricing.
- No Turkey-specific data on payer conversion, ARPPU or price elasticity.
- No public data on psychological price points for TL.

## 3. Offers: starter packs, earn-by-play vs pay, gifting

### Takeaway
First-purchase or starter offers are an established pattern with modest public evidence: one Kongregate case plus practitioner advice. Crossy Road is the canonical example of mixing earnable characters (coins and ad-funded spins) with optional paid characters. Earnable characters did not prevent strong revenue, because ad revenue carried the game.

### Cited Findings
- **Data (single game):** Kongregate added a new-buyer pack, which noticeably and sustainably lifted conversion. 74% of new-buyer-pack buyers later made another purchase. — [Kongregate dev blog](https://blog.kongregate.com/new-buyer-packs)
- **Advice:** Deploy the starter pack within the first 24 hours. This is practitioner advice, not measured data. — [PocketGamer.biz: starter bundles best practices](https://www.pocketgamer.biz/best-practices-starter-bundles/)
- **Data:** More than 70% of payers buy again. — [AppsFlyer 2024](https://www.appsflyer.com/resources/reports/gaming-app-marketing-2024-report/)
- **Data (2015):** In Crossy Road, each rewarded video earned coins or lottery spins for characters, and paying for characters was optional. Reported ad revenue was about $1M within roughly two months on iOS, later $3M via Unity Ads. — [Pocket Gamer](https://www.pocketgamer.biz/crossy-road-3-million-unity-ads/); [Unity blog](https://blog.unity.com/community/crossy-road-and-unity-ads); [TouchArcade](https://toucharcade.com/2015/01/14/crossy-road-earns-a-million-with-ads/)
- **Practice:** Stumble Guys mixes earned currency, random skin boxes and direct shop purchases. — [Stumble Guys help center](https://stumbleguys.helpshift.com/hc/en/4-stumble-guys/faq/107-what-are-the-stumble-currencies/)

### Inferences
- **Earnable character (opinion):** Making one character unlockable by score gives non-payers a goal and shows them the value of characters. That supports conversion on the others, which is the Crossy Road logic. Making every character earnable would likely cut IAP if there are no ads to compensate.
- **Gifting:** Gifting needs either a server or Apple's own gifting, which does not exist for in-app purchases. It is not practical for this game.

### Gaps
- No controlled data on unlock-by-score vs. pay-only conversion in casual games.
- No data on gifting for casual cosmetics.

## 4. Hybrid monetization: rewarded ads, interstitial risk, Turkey vs US eCPM, SDKs for Expo/React Native without a server, ATT

### Takeaway
Rewarded ads tied to the gameplay loop are associated with higher, not lower, IAP. However, all sources come from ad-tech vendors and show correlation only. US iOS rewarded eCPM is roughly $17–24 (2024). No Türkiye figure was found; Middle East iOS rewarded is about $8 and Android far lower. AdMob has an official React Native package with an Expo config plugin. AppLovin MAX has an official React Native module but only community Expo plugins. Neither needs your own server; reward verification on the server is optional.

### Cited Findings
- **Vendor study, correlational (Tapjoy):** Users who engaged with rewarded ads were 4.5x more likely to make an IAP. IAP spend rose an average of 326% after ad engagement, across 8 apps. — [Marketing Dive](https://www.marketingdive.com/news/study-rewarded-ads-45x-more-likely-to-lead-to-in-app-purchases/448301/)
- **Case (Google/AdMob):** Avid.ly feared cannibalization, tested rewarded ads at the "out of lives" moment in 3 games, and saw ARPU rise 40%. — [Google AdMob blog](https://blog.google/products/admob/avidly-grew-total-revenue-by-40-wi-wtnz/)
- **Vendor-framed (Unity):** Unity's analysis of rewarded ads' impact on IAP, retention and engagement. — [Unity blog](https://unity.com/fr/blog/understanding-the-impact-of-rewarded-ads-on-iap-retention-and-engagement)
- **Trend:** Hybrid model adoption among hypercasual games rose from 19% to 26% in nine months. — [AppsFlyer hybrid monetization report](https://www.appsflyer.com/open-report/)
- **Data: US eCPM (2024):**
  - Tenjin × CAS, Q2 2024: rewarded $24.39 on iOS and $30.25 on Android; interstitial $23.17 on iOS.
  - Appodeal, Q4 2024 (read from charts): US rewarded about $17.3 on iOS.
  — [Playio eCPM benchmarks 2026 (aggregating Tenjin/CAS and Appodeal)](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- **Data: Middle East regional average (Appodeal, Q4 2024, approximate):**

  | Format | iOS | Android |
  |---|---|---|
  | Rewarded | about $8.4 | about $2.4 |
  | Interstitial | about $3.3 | about $1.6 |

  Europe rewarded iOS is about $8.9. — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- **Data:** US iOS eCPM was $19.63 in Appodeal Q4 2024. Appodeal tracks Turkey, but the Turkey figures are gated. — [Appodeal Q4 2024 report](https://appodeal.com/the-mobile-ecpm-report-updated-q4-2024-view)
- **SDK: AdMob.** Google officially documents setup for React Native (`react-native-google-mobile-ads`) and has a rewarded ads guide. The package ships an Expo config plugin (app IDs in app.json) and supports an ATT `user_tracking_usage_description`. — [Google AdMob RN quick start](https://developers.google.com/admob/react-native/quick-start); [AdMob RN rewarded](https://developers.google.com/admob/react-native/rewarded); [package docs](https://docs.page/invertase/react-native-google-mobile-ads)
- **Known issue:** The config plugin failed to load with v16 on Expo SDK 54 in one GitHub report. — [GitHub issue #835](https://github.com/invertase/react-native-google-mobile-ads/issues/835)
- **SDK: AppLovin MAX.**
  - Official module: `react-native-applovin-max`, with new-architecture support in v9. — [AppLovin docs](https://developers.applovin.com/en/react-native/overview/integration); [npm](https://www.npmjs.com/package/react-native-applovin-max)
  - Expo setup goes through community config plugins, e.g. `@fumitakayamada/expo-applovin-max`, tested on SDK 55. — [pkgstats](https://www.pkgstats.com/pkg:@fumitakayamada/expo-applovin-max)
  - A custom dev client is required, not Expo Go. — [Medium, 2022](https://medium.com/@campione.dev/how-to-install-applovin-max-in-a-react-native-expo-app-without-ejecting-c6ce7e600e07)
  - AdMob can also mediate AppLovin. — [AdMob mediation: AppLovin](https://developers.google.com/admob/react-native/mediation/applovin)
- **Data: ATT (Adjust):**
  - Games opt-in was 37.9% in Q1 2025.
  - By genre: arcade 59.3% (highest), sports 54.1%, action 45.9%.
  — [Adjust: ATT opt-in rates 2025](https://www.adjust.com/blog/att-opt-in-rates-2025)
  - About 39% of users shown the prompt opted in, Q1 2026. — [ppc.land on Adjust 2026 report](https://ppc.land/adjusts-2026-mobile-app-report-finance-sessions-up-21-gaming-cpi-jumps-30/)

### Inferences
- **Rewarded placements (opinion):** For Byzantion the natural slots are "watch ad → play one run as character X" (which doubles as TBYB) and "watch ad → continue after fall" (the classic out-of-lives slot that Avid.ly used). Both are opt-in and do not harm the experience.
- **Interstitials (opinion):** Interstitials in a one-tap game with very short runs risk hurting retention. Turkish players are already less sticky per Adjust. Turkey's likely eCPM is low (by inference from the Middle East and Europe figures), so interstitials carry a poor risk/reward ratio. I found no direct study quantifying interstitial churn for 2024–2026.
- **ATT (inference):** About 40% of game users opt in. Ads will still serve without ATT consent, but at lower (non-personalized) eCPM.
- **Server requirement (inference):** Rewarded ads work without your own server. Reward callbacks are client-side by default, and server-side verification is optional.
- **Adding ads is a real build change.** It needs native modules, so a custom dev build is required, and an App Privacy label update. Ads would also add a consent and UMP flow for EU users.

### Gaps
- Türkiye-specific rewarded and interstitial eCPM: Appodeal's country tables are gated, and the PDF could not be parsed.
- Türkiye ATT opt-in rate.
- No independent (non-vendor) causal study on rewarded-ad cannibalization.

## 5. Benchmarks: payer conversion, ARPDAU, cosmetics share of revenue

### Takeaway
Typically fewer than 5% of mobile game users ever pay, and casual sits near or below that. Exact 2024–2025 casual ARPDAU and conversion medians from GameAnalytics were not retrievable here. No reliable public figure was found for "share of casual revenue from cosmetics".

### Cited Findings
- **Data:**
  - Typically fewer than 5% of users spend in a mobile game.
  - More than 70% of payers buy again.
  - The first iOS purchase typically comes about 2 days after install.
  — [AppsFlyer 2024](https://www.appsflyer.com/resources/reports/gaming-app-marketing-2024-report/)
- **Data (2019):** GameAnalytics benchmarks cover conversion, ARPPU and ARPDAU across 16 genres. Median ARPPU for mid-core is about 3–5x that of casual. — [AppDeveloperMagazine on GameAnalytics](https://appdevelopermagazine.com/mobile-gaming-industry-benchmarks-offer-fresh-look-on-industry/amp/)
- **Data:** The GameAnalytics 2025 benchmarks (2024 data) cover 11,600 games, 9 regions and 16 genres. The full PDF exists, but its monetization tables could not be extracted (file too large). — [GameAnalytics 2025 Benchmarks PDF](https://investgame.net/wp-content/uploads/2025/02/2025-GameAnalytics-Mobile-Gaming-Benchmarks.pdf)
- **Data:** Casual games have the highest retention among genres (31.79% D1 in Europe for top-25% games, Q1 2024). — [GameAnalytics Q1 2024 via InvestGame](https://investgame.net/news/pdf/mobile-gaming-benchmarks-for-q1-2024/)
- **Data:** Decorative skins appear in about half of the top 20% grossing US mobile games. — [Naavik](https://naavik.co/f2p-mobile/selling-cosmetics-part-2/)
- **Opinion (Naavik):** Cosmetics-only revenue is "lumpy" because it depends on subjective taste. Small studios may struggle with the content cadence. — [Naavik](https://naavik.co/f2p-mobile/selling-cosmetics-part-2/)

### Inferences
- **Payer conversion (opinion):** For a cosmetic-only, ad-free casual game with low Turkish spend per user, plan around roughly 1–3% payer conversion. This is extrapolated from "<5% overall" and casual's lower ARPPU, not measured.
- **Why add ads (opinion):** Ads monetize the 97%+ who never pay. That is the main argument for adding rewarded ads.

### Gaps
- Exact casual and arcade payer conversion and ARPDAU medians for 2024–2025: the GameAnalytics tables were not extracted, and GameIntel is paywalled.
- Share of casual revenue from cosmetics: no reliable source found.
- Turkey ARPDAU and ARPPU.
