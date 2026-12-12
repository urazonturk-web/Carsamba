# ASO and App Store Product Page Practice for "Byzantion" (indie casual iPhone game, Turkey + global, 2025–2026)

Research date: 2026-12-12. Sources are mostly Apple's official pages (current at fetch time) plus ASO vendor blogs. Vendor numbers are marketing material and are flagged as such. Older data is marked with its year.

## 1. Title, subtitle, keyword field, Turkish keywords, multi-localization indexing

### Takeaway
The limits are app name 30, subtitle 30, keywords 100 characters, and promotional text 170 (not indexed). In Apple's official localization table, the Türkiye storefront's languages are **English (U.K.)** and **Turkish**. ASO vendors confirm that both are indexed in Turkey, so a Turkish localization plus a separate English (U.K.) localization gives roughly 2×(30+30+100) characters of searchable metadata in Turkey. The US storefront indexes English (US) plus nine more locales. Keywords do not combine across localizations.

### Cited Findings
- App name is up to 30 characters ("simple, memorable, easy to spell, distinctive"; avoid generic terms). Subtitle is up to 30 characters and can be changed with each new version. Avoid generic claims like "world's best". — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Keywords are up to 100 characters, comma-separated with no spaces. Apple's guidance: don't add plurals of words already in singular form, don't use the category name or the word "app", don't repeat words, and avoid trademarks, celebrity names and competitor names, which are a common rejection cause. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Promotional text is up to 170 characters and can be updated any time without a new version. It **does not affect search ranking**. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Apple's official localization table: **TUR / Türkiye: default language English (U.K.), additional: Turkish.** USA: English (US), plus Arabic, Chinese (Simplified), Chinese (Traditional), French, Korean, Portuguese (Brazil), Russian, Spanish (Mexico) and Vietnamese. The page says nothing explicit about search indexing. — [App Store Connect Help: App Store localizations](https://developer.apple.com/help/app-store-connect/reference/app-information/app-store-localizations/)
- AppTweak (March 2023): Turkey's primary language is Turkish, and English (UK) **and French** are indexed. US: English (US) plus Spanish (MX), Russian, Chinese (Simplified and Traditional), Arabic, French, Portuguese (BR), Vietnamese and Korean. "Keywords are not combined across localizations." — [AppTweak: cross-localization](https://www.apptweak.com/en/aso-blog/how-to-benefit-from-cross-localization-on-the-app-store)
- AppFollow and MobileAction list Turkey as Turkish plus English (UK) only, with no French. **This conflicts with AppTweak on French.** — [AppFollow](https://appfollow.io/app-store-keywords-localizations); [MobileAction](https://www.mobileaction.co/blog/app-store-cross-localization/)
- Apple indexes more than one localized keyword set per territory, for example 200 characters instead of 100 in the US. This is an **older source (2016)**, and the specific locale pairs in it are outdated. — [Sensor Tower](https://sensortower.com/blog/ios-keyword-localization-guide)
- Accents: AppTweak's research (**about 2019**) found that mobile users mostly type without accents and that "énigmes" and "enigmes" returned near-identical App Store results. Forum participants say Apple normalizes accents and most special characters, so the accented form alone is enough. The forum reply is community discussion, not an Apple answer. — [AppTweak: accents](https://www.apptweak.com/en/aso-blog/do-accents-on-mobile-search-matter-for-aso); [Apple Developer Forums thread 810030](https://developer.apple.com/forums/thread/810030) (thread content came via a search summary, because the direct fetch returned HTTP 429)
- Turkish is agglutinative, so vendor guides advise targeting both root words and compound or suffixed forms, and researching how Turks actually search rather than translating literally. This is directional vendor content. — [AppDrift Turkey ASO guide](https://appdrift.co/app-store-optimization/turkey)

### Inferences
- For Byzantion, the Turkish (tr) localization is the main search surface in Turkey. The **English (U.K.)** localization is also indexed in Turkey (and is Apple's listed default there), so it can hold additional Turkish or English keywords for the Turkish market. The English (U.K.) page is also what Turkish users with English device settings see, so its visible title and subtitle must still read naturally.
- If French is really indexed in Turkey (only AppTweak claims this), a French localization could be a third keyword bucket. This is unconfirmed, so test it before relying on it.
- The US gets English (US) keywords. Global English markets such as the UK, Australia and Canada use their own English localizations, which are separate fields.
- Because keywords don't combine across localizations, put phrases that must match together (for example "çatı" + "zıplama") in the **same** localization.
- Practical keyword hygiene: don't repeat words that are already in the title or subtitle, and don't add "oyun" or "game" (category words). Use root forms and add high-volume suffixed forms only if research shows volume.
- Diacritics: accent normalization probably covers ç, ö, ü and ş. Turkish ı/İ vs i and ğ vs g are separate letters, not accents, and it is **unverified** whether Apple folds them. Searching "cati" vs "çatı" on a device is a cheap test.
- "Byzantion" is not a word Turks would search. The title should be the brand plus a descriptive hook in the 30 characters (for example "Byzantion: Çatı Zıplama"; illustrative only).

### Gaps
- There is no official Apple statement of which localizations are *search-indexed* per storefront. The localization table only lists supported display languages. Vendor tables disagree on French in Turkey.
- I found no authoritative source on Turkish ı/i, ğ/g folding or suffix stemming in App Store search, and none on plural handling beyond Apple's "don't add plurals" advice.
- I found no recent (2024–2026) vendor data on Turkish keyword volumes for casual games.

## 2. Screenshots and app preview video

### Takeaway
Up to 10 screenshots and 3 previews of up to 30 seconds each. Previews autoplay muted, so the first seconds must work without sound. The first 1–3 images appear in search results and decide most of the conversion. Treat vendor lift figures as directional only.

### Cited Findings
- Up to 10 screenshots. The first 1–3 appear in search results when no preview exists, so they should "convey the essence" of the app. Each following screenshot should show one main benefit. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Up to 3 app previews, each up to 30 seconds, using footage captured on the device. They **autoplay with muted audio**, so the first seconds must be visually compelling. A poster frame shows where video doesn't autoplay. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Users rarely swipe past the first three screenshots. — [AppTweak: screenshot best practices](https://www.apptweak.com/en/aso-blog/how-to-optimize-your-app-screenshots)
- Vendor claims: the first three frames carry about 70% of conversion weight (review of 1,200 top-grossing listings), and about 90% of users don't scroll past the third. These are vendor or blog sources with unclear methodology. — [dev.to 2026 guide](https://dev.to/appscreenshotstudio/app-store-screenshots-that-convert-the-2026-design-guide-1d94); [ASOMobile 2025](https://asomobile.net/en/blog/screenshots-for-app-store-and-google-play-in-2025-a-complete-guide/)
- Median winning screenshot-test lift is 11.8% and the top decile is 32.4%. A vendor compilation, not independently audited. — [Digital Applied 2026 ASO statistics](https://www.digitalapplied.com/blog/app-store-optimization-aso-statistics-2026-data)
- NP Digital (April 2025, 13 apps) reports an 18.1% figure for video previews. It's unclear whether this is a lift or a rate. Another vendor claims 20–40% lift from good videos but says many show no meaningful lift. Appfigures: a good video can increase conversion and a poor one can hurt. — [Neil Patel](https://neilpatel.com/marketing-stats/app-video-previews-conversion-rates/); [Advids](https://advids.co/insights/app-store-preview-optimization-video-strategies-for-maximizing-conversion-rates); [Appfigures teardown](https://appfigures.com/resources/videos/screenshots-that-convert-live-product-page-teardown)

### Inferences
- For a one-tap absurd game, the preview (if made) should open on the funniest moment in the first 2–3 seconds: grandpa in pajamas mid-jump over Istanbul rooftops. No logo intro, readable without sound, and the poster frame chosen deliberately.
- First three screenshots, in portrait to match the game: (1) the core hook and humor, the character mid-jump with a short Turkish caption; (2) one-tap simplicity and the Istanbul setting; (3) the cosmetic characters (the paid product, for example the Dansçı). Keep captions to a few big words and localize them per language, since the English (U.K.) page in Turkey and the English (US) page serve different readers.
- Because a preview takes the first search-result slot, a weak video is worse than none (per Appfigures). Test it with PPO after launch rather than guessing.

### Gaps
- I found no rigorous, independently audited 2024–2026 benchmark specific to casual or hypercasual games for preview video or screenshot lift.
- Apple's own page doesn't state the 15-second minimum preview length. I didn't verify it against the App Preview specifications page.
- I found no Turkey-specific data on caption-language effects.

## 3. Product Page Optimization, Custom Product Pages, In-App Events, promotional text: tiny-team use at launch

### Takeaway
PPO is free A/B testing of icon, screenshots and previews (3 treatments, up to 90 days, one test at a time, 90% confidence target). With low traffic it takes a long time, so run one big-difference test. CPPs (up to 70) can now be tied to keywords and get unique URLs, useful for social or influencer links. In-App Events give extra search and editorial surfaces, but each needs real new content. Promotional text is a free, review-free announcement slot that doesn't affect ranking.

### Cited Findings
- PPO: up to 3 treatments vs the original. Runs up to 90 days, one test at a time, and can't be changed after starting. Tests icons, screenshots and previews (iOS 15+ users). Treatments need App Review approval, and alternate icons must be in the binary. Traffic % is split evenly among treatments. The duration estimator targets ≥90% confidence. More localizations means longer to reach results. Pre-order pages are supported. — [Apple: Product Page Optimization](https://developer.apple.com/app-store/product-page-optimization/)
- CPP: up to **70** additional pages. Screenshots, promotional text and previews can vary. Each page has a unique URL. You can **assign keywords** so the CPP appears in search for those keywords instead of the default page, with each keyword combination unique to one page. Deep links work on iOS 18+. Pages are reviewed independently of app updates. Apple cites an average +2.5 percentage point conversion (about 156% relative to a 1.6% default average). Apple's own figure; context not given. — [Apple: Custom Product Pages](https://developer.apple.com/app-store/custom-product-pages/)
- Vendor claim: CPPs tied to paid campaigns lift conversion 18–26% over the default page. — [Digital Applied 2026](https://www.digitalapplied.com/blog/app-store-optimization-aso-statistics-2026-data)
- In-App Events: badges are Challenge, Competition, Live Event, Major Update, New Season, Premiere and Special Event. Max 31 days. Can appear up to 14 days before start. 15 approved / 10 published at a time. Events show on the product page and in search results (users can search events directly), and in editorial and personalized recommendations. Name 30 / short description 50 / long description 120 characters. No prices in metadata. Must be a limited-time moment with new content, not a price promo or general awareness. Reviewed independently of app versions. — [Apple: In-App Events](https://developer.apple.com/app-store/in-app-events/)
- Promotional text: 170 characters, editable anytime without review of a new version, not indexed for search. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)

### Inferences
- Launch plan for a one-person studio:
  1. Launch with one strong default page in Turkish and English.
  2. After a few weeks of traffic, run a single PPO test with one or two very different screenshot sets or icons. Small differences won't reach 90% confidence at indie traffic, and testing only the Turkish localization keeps it faster.
  3. Create 1–3 CPPs, for example one for Turkish social/TikTok links that leads with humor, and one for the Dansçı character. Optionally attach distinct keywords.
  4. Use In-App Events only when there is genuinely new content, for example a new character as "Premiere" or "Major Update", or a seasonal Istanbul theme as "Special Event". New characters fit naturally.
  5. Rotate promotional text for news such as new characters (no price per IAE rules; the promo-text price rule is unverified).
- Since the game has no server, event content must ship in the binary or be date-gated locally. A Challenge or Competition badge would be hard to justify without a backend.

### Gaps
- I found no public data on minimum traffic for a PPO test to conclude, nor on In-App Event install lift for small apps.
- The date the CPP keyword feature was introduced isn't stated on Apple's page; I believe it was 2025, but that's unverified here.

## 4. Ratings/reviews prompts, pre-orders, getting featured, Apple Arcade

### Takeaway
Use the system review prompt (max three displays per user per 365 days, and the system may suppress it) after a positive moment, for example a new best score, never after a fail. Pre-orders are allowed for new apps 2–180 days ahead and auto-download on launch. Submit a Featuring Nomination in App Store Connect at least 2 weeks before launch, ideally up to 3 months ahead. Indies are explicitly eligible, and localization and cultural relevance are explicit criteria, which favors a Turkish-first Istanbul game. Apple Arcade is irrelevant: it's an invite/pitch-based subscription catalogue without IAP, and Byzantion's model is IAP. Not researched further.

### Cited Findings
- Ratings prompt via `SKStoreReviewController`: up to 3 times per 365-day period. — [Apple: Creating your product page](https://developer.apple.com/app-store/product-page/)
- Summary rating reset: optional per version, effective when the version is released. Irreversible, global (not per country). Written reviews remain. Admin or App Manager role needed. — [App Store Connect Help: reset summary rating](https://developer.apple.com/help/app-store-connect/monitor-ratings-and-reviews/reset-an-app-summary-rating) (via search summary)
- Pre-orders: brand-new apps can set release 2–180 days after the pre-order is published, configured under Pricing and Availability after App Review approval. The app auto-downloads on release with a notification. Analytics show pre-orders by date, region and source. CPP and PPO work on pre-order pages. `preorder_date` in AppTransaction lets you reward pre-orderers. The page doesn't claim pre-orders help ranking or featuring. — [Apple: Pre-orders](https://developer.apple.com/app-store/pre-orders/)
- Featuring: nominate via **Featuring Nominations** in App Store Connect (new app/game, app launch, significant update, In-App Events, stories). At least **2 weeks'** notice; up to **3 months** in advance for wider consideration. Criteria include UX, UI design, innovation, uniqueness, accessibility, **localization and culturally relevant content**, product page quality (screenshots, previews, ratings), and for games: gameplay, art and animation, controls, replayability, sound, performance and value. "Whether you're an indie developer or a household name, you have an opportunity to be featured." Featuring is curated per storefront. Apple may email Admin, App Manager or Marketing roles asking for promotional artwork. — [Apple: Getting featured](https://developer.apple.com/app-store/getting-featured/)

### Inferences
- Review prompt timing for Byzantion: after the 3rd–5th session, right after a new high score or unlocking or buying a character. Not on first launch, not on a game-over screen.
- Pre-order is optional for a solo dev. Its main value is a dated launch that featuring editors and press can plan around, plus a CPP/URL for social. Downside: the build must be approved early.
- Nominate the Turkey storefront launch with a cultural story (Istanbul rooftops, old man in pajamas, Turkish humor). That matches the "culturally relevant" criterion. Prepare promotional artwork beforehand.

### Gaps
- I couldn't fetch the full StoreKit "Requesting App Store reviews" and HIG "Ratings and reviews" pages (the body didn't load). Details on TestFlight behavior (the prompt never displays there) and the newer `AppStore.requestReview(in:)` / SwiftUI `requestReview` API are from general knowledge, not cited.
- I found no data on featuring odds for indie games in the Turkey storefront.
- Apple Arcade: I didn't fetch Apple's own page on Arcade eligibility; its irrelevance is an inference from the business model.

## 5. Age rating questionnaire (humor, mild cartoon violence) and reach

### Takeaway
Since July 2025 Apple uses 4+, 9+, 13+, 16+ and 18+ tiers (12+ and 17+ removed), rated per region, and new questions became mandatory by 31 January 2026. Comic falling or "infrequent" cartoon violence or crude humor puts the game at **9+**. "Frequent" puts it at **13+**. No such content means 4+. Ratings affect who can download under parental controls, so staying at 4+ or 9+ maximizes reach.

### Cited Findings
- New tiers 13+, 16+ and 18+ alongside 4+ and 9+. Ratings are per country or region. New required questions cover in-app controls, capabilities, medical/wellness and violent themes. Apps were auto-re-rated. Answers were required by **31 Jan 2026** to avoid blocks on update submissions. A developer can choose a higher rating than calculated. Posted 24 July 2025. — [Apple Developer News](https://developer.apple.com/news/?id=ks775ehf); [Apple upcoming requirement](https://developer.apple.com/support/upcoming-requirements/requirement-20260131a); [MacRumors](https://www.macrumors.com/2025/07/25/apple-overhauls-app-store-age-ratings/)
- Definitions: "Cartoon or Fantasy Violence" is exaggerated or fantastical harm, easily distinguished from real life. "Profanity or Crude Humor" covers swearing, insult-based humor and bodily-function jokes. Mapping: Cartoon/fantasy violence, Profanity/crude humor and Horror/fear are each 9+ if Infrequent and 13+ if Frequent. Mature/suggestive themes are 9+ if Infrequent and 16+ if Frequent. Loot boxes (randomized paid items) are 9+. Simulated gambling is 13+. In-App Controls don't raise the rating. — [App Store Connect Help: Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)

### Inferences
- Absurd, slapstick humor with no insults or bodily jokes is not "crude humor", and a cartoon fall off a roof is at most Infrequent cartoon violence. Byzantion should land at **4+ or 9+**. Answer honestly; if the character "dies" visibly by falling, Infrequent Cartoon Violence (9+) is the safe answer.
- Fixed-price permanent cosmetics with no random boxes avoid the loot-box (9+) and simulated gambling (13+) triggers. Keep the shop non-random.
- The game has no server, chat or UGC, which keeps the capabilities questions clean.

### Gaps
- I didn't confirm whether Türkiye has a region-specific rating override. The fetched portion covered only Australia, Brazil, Korea and Vietnam, and the final 18k characters weren't read.
- I found no quantitative data on download reach loss at 9+ vs 4+.
