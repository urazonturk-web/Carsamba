# Paid user acquisition (UA) and the Turkish mobile games market for a tiny-budget indie iPhone game (Byzantion), 2024–2026

Notes compiled 2026-12-12. Every number has a source and year. Where sources disagree, both are given. Numbers labelled "Inference" are my own arithmetic, not sourced figures.

## 1. Apple Ads (formerly Apple Search Ads): Basic vs Advanced, CPT/CPI, budgets, keywords

### Takeaway
Apple Ads is the only paid channel with clean iOS attribution and no SDK required. Basic is pay-per-install with no keyword control and a cap of $10,000 per app per month. Advanced is pay-per-tap with keyword control and no minimum spend. Across all categories in Türkiye, the median CPI is about $1.02 (2025). In the US, the median Games CPI is $4.63, and generic keywords cost about $7.84 per install.

### Cited Findings
- Basic: you pay per install at a max CPI you set. Budget is "up to $10,000 (U.S.) per app, per month". No keywords or audience settings. Placement is App Store search results only. Basic supports the AdServices Attribution API only. Advanced: you pay per tap. Daily campaign budgets have no maximum. Advanced offers keyword control and four placements: Today tab, Search tab, search results and product pages. — [Apple Ads: Compare solutions (current help page, accessed 2026)](https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions)
- No minimum spend is stated for Basic or Advanced. — [Apple Ads compare page](https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions); [Apple Ads Basic: promote an app](https://ads.apple.com/app-store/help/apple-ads-basic/0039-promote-an-app-with-basic)
- In Basic, Apple suggests a max CPI "based on your app and what other developers pay" and recommends using that suggestion. Budget increases apply immediately; decreases wait until the next calendar month. — [Apple Ads Basic help](https://ads.apple.com/app-store/help/apple-ads-basic/0039-promote-an-app-with-basic); [search summary of Apple help 0068](https://ads.apple.com/app-store/help/apple-ads-basic/0068-make-changes-to-basic-app-promotions)
- Apple's January 2025 developer note says Apple Search Ads is now available in Türkiye, as part of an expansion to 91 markets. — [Apple Developer, Jan 2025](https://developer.apple.com/hello/january25) (seen in a search snippet; I did not open the page)
- **Türkiye, all categories, search results ads, 2025:** median CPI $1.02, conversion rate (CR) 48%, tap-through rate (TTR) 9.20%. CPM: search results $40.78, Search tab $6.69, Today tab $1.67, product pages $5.70. I found no Türkiye CPT figure and no Türkiye games-only figure. — [AppTweak Apple Ads benchmarks 2026 (2025 data: ~3,500 apps, 38 countries, $1B spend)](https://www.apptweak.com/en/aso-blog/apple-ads-benchmarks)
- **Global, all categories, search results, 2025:** median CPT about $0.92, median CPI about $1.80, CR 56%, TTR 7.4%. — [AppTweak 2026](https://www.apptweak.com/en/aso-blog/apple-ads-benchmarks)
- **US Games, Jan–Dec 2025 (~2,800 advertisers):** median CPT $2.03, CPI $4.63, CR 61.8%, TTR 9.3%. By campaign type, CPI was: Brand $3.73, Generic $7.84, Competitor $8.69, Discovery $1.34. CPT was: Brand $2.14, Generic $2.81, Competitor $3.34, Discovery $0.64. — [AppTweak 2026](https://www.apptweak.com/en/aso-blog/apple-ads-benchmarks)
- Other countries' all-category CPI in 2025: Germany $2.14, UK $2.60, France $1.78, Spain $1.43. — [AppTweak 2026](https://www.apptweak.com/en/aso-blog/apple-ads-benchmarks)
- Mobile Action reports that Games had the highest category conversion rate for search results ads in 2025, at 72.51%. This differs from AppTweak's 61.8%, which is US-only and uses a different sample. — [Mobile Action Apple Ads 2026 benchmark report](https://www.mobileaction.co/report/apple-ads-2026-benchmark-report/executive-summary/) (search snippet)
- 23.2% of US game campaigns used a custom product page (CPP) in 2025. Games with CPPs converted 56.8% of taps, against 54.0% on the default page. — [AppTweak 2026](https://www.apptweak.com/en/aso-blog/apple-ads-benchmarks)

### Inferences
- A brand-new app has no brand searches, so most spend would go to Generic or Discovery. In the US, Discovery has by far the lowest CPI ($1.34 against $7.84 for Generic). For a new app the cheap route is Advanced with: a Discovery (Search Match) campaign; a small exact-match Generic campaign on Turkish terms (e.g. "istanbul oyunu", "tek tuş oyun", "çatı", "absürt oyun"); and a Brand campaign once people start searching "Byzantion". The Discovery campaign's search-term reports then feed new exact keywords. Basic gives no search-term data, so it teaches you nothing about keywords.
- Türkiye's all-category CPI ($1.02) is about 4.5x lower than the US Games CPI ($4.63). A Türkiye-only Apple Ads test is therefore the cheapest clean-attribution test available.

### Gaps
- No Türkiye-specific Games CPT or CPI found for 2024–2026.
- I did not confirm whether Apple Ads Basic (as opposed to Advanced) is offered in Türkiye. Check the Apple Ads "Countries and Regions" page.

## 2. Meta and TikTok: iOS CPI, minimum budgets, SKAN/ATT and running without a server or MMP

### Takeaway
Casual iOS CPIs are roughly $1.2–$4 (2025), and vendor reports disagree widely. I found no Türkiye-specific Meta or TikTok game CPI. TikTok install campaigns realistically need at least $20 per ad group per day, and TikTok recommends about 20x your target CPA as a budget. On iOS, Meta measures through SKAdNetwork (SKAN) and its own Aggregated Event Measurement (AEM). An app with no server cannot use most measurement beyond SKAN, so optimisation at a tiny budget would be close to blind.

### Cited Findings
- Median casual-game CPI: iOS $1.41, Android $0.14 (Feb 2024–Feb 2025). — [Statista summary of Liftoff Casual Gaming Apps Report 2025](https://www.statista.com/statistics/1241651/global-cpi-casual-gaming-apps-genre-platform). The same Liftoff/Singular report covers 2.4B installs and $11.9B of spend, says iOS CPI can exceed Android CPI by more than 4x in some genres, and says D30 ROAS is significantly higher on iOS. — [GameDevReports summary](https://gamedevreports.substack.com/p/liftoff-and-singular-casual-games)
- Singular Q1 2025 iOS CPI: hyper-casual $1.18, casual $4.09. — [Singular Q1 2025 report](https://singular.net/quarterly-report-2025-q1) (search snippet). This conflicts with Liftoff's $1.41 for casual iOS; the two use different methods and samples.
- Third-party ranges (lower quality): Meta iOS gaming CPI $3.50–5.00; TikTok iOS $2.00–3.50; hyper-casual iOS $0.50–1.50. One summary reports Meta and TikTok CPIs rising 15–20% year on year. — vendor blogs from the same search, e.g. [Game Growth Advisor 2026](https://gamegrowthadvisor.com/blog/2026-03-17-user-acquisition-cpi-benchmarks-2026/), [Segwise](https://segwise.ai/blog/cpi-ipm-roas-benchmarks-optimizing-ad-spend/). Treat these as indicative only.
- A Singular-based summary gives iOS CPI by tier: US $6.13, Japan $3.99, "Tier 1 West" $3.23, "Tier 1 East" $0.66. Genre and channel are not specified. — search snippet citing [Singular quarterly reports](https://www.singular.net/quarterly-report-2025-q4/)
- TikTok minimums: the campaign budget must be more than $50 and the ad group daily budget more than $20. For install campaigns TikTok suggests a minimum budget of "20 x current CPA", with a $200 floor (a recommendation, not a hard rule). — [TikTok Ads budget help](https://ads.tiktok.com/help/article/budget?lang=en); [TikTok budget best practices](https://ads.tiktok.com/resources/help/article/budget-best-practices?lang=en)
- Meta iOS app campaigns use either AEM (Meta's own protocol) or SKADNETWORK as the attribution setting. Once a SKAN campaign is live, its promoted object and SKAN flag cannot be edited. AEM allows up to 8 configured conversion events. — [Meta for Developers: AEM and SKAdNetwork limitations](https://developers.facebook.com/docs/app-ads/SKAdNetwork-aem-and-limitations/)
- AEM runs alongside SKAN and gives faster, campaign-level attribution. — [Branch docs](https://help.branch.io/marketer-hub/docs/meta-aggregated-event-measurement); [AppsFlyer blog](https://www.appsflyer.com/blog/measurement-analytics/measuring-app-campaigns-meta)
- Google says SKAN install measurement can be set up through a measurement SDK or manually. — [Google Ads iOS best practices](https://support.google.com/google-ads/answer/10384955?hl=en)
- AppsFlyer: new accounts get a "Welcome" package of 12,000 free conversions or 1 year, whichever ends first. After that the account falls back to "Zero", which measures clicks and impressions only, has no attribution, and is "not suitable for apps with paid activities". The pay-as-you-go Growth plan costs $0.07 per conversion. — [AppsFlyer pricing](https://www.appsflyer.com/pricing/); [AppsFlyer support: plans](https://support.appsflyer.com/hc/en-us/articles/115000136303)

### Inferences
- Byzantion has no backend. That rules out server-to-server postbacks, but it does not rule out client SDKs. With the Meta SDK alone (no MMP) the game could send SKAN/AEM install and purchase events. That adds a third-party SDK, which brings App Privacy disclosure and possibly an ATT prompt. Apple Ads needs only the AdServices framework and no third-party SDK.
- At $20/day minimums and a casual iOS CPI of roughly $1.4–4, one TikTok ad group buys about 5–15 installs per day. That is too few to exit the learning phase. Optimising on purchase events would need even more, because few users pay.
- A free MMP is practical only for a one-off test: the AppsFlyer Welcome package covers 12,000 conversions. SKAN alone (through the ad networks' own dashboards) is enough to read CPI. It is not enough to read day-level ROAS reliably.

### Gaps
- No Türkiye-specific Meta or TikTok iOS game CPI found for 2024–2026.
- Meta's minimum daily budget for app install campaigns was not confirmed from Meta docs.
- Not verified whether Meta's iOS app campaigns can run with the Meta SDK alone and no MMP in 2025–2026. The Meta page lists AEM/SKAN options but I did not confirm SDK-only setup steps.

## 3. When is paid UA rational? LTV vs CPI for a cosmetic-IAP-only game

### Takeaway
At typical payer rates (about 1% or less) and a single 79,99 TL purchase, revenue per install is about 0.5–1 TL. Even Türkiye's cheapest benchmark CPI (Apple Ads, about $1.02, all categories) is roughly 40–80x that. Paid UA does not break even for this model. It only makes sense as a small, capped learning spend, for example to measure store conversion or to seed early ratings.

### Cited Findings
- GameAnalytics H1 2019: the top 15% of games had conversion rates of 0.8–1.2% and ARPPU of about $20. "Even top projects across the majority of genres rarely convert more than 1% of players." The top 25% of most genres had ARPPU of $12 and up. Mid-core ARPPU is about 3–5x casual. These figures are old (2019). — [PocketGamer.biz, GameAnalytics H1 2019](https://www.pocketgamer.biz/five-key-takeaways-gameanalytics-h1-2019-mobile-benchmark-report/); [GameWorldObserver 2019](https://gameworldobserver.com/2019/07/01/gameanalytics-benchmark-stats)
- GameAnalytics 2025 benchmarks (2024 data; 11,600 apps; 1.48B MAU): D1 retention is 26.5–27.7% for the top 25% and 10–11.5% for the bottom 25%. D7 is 7–8% for the top 25% and 3.4–3.9% at the median. 75% of projects have D28 below 3%. Puzzle, board, card and casino retain best; arcade has high D1 but weak long-term retention. — [GameDevReports summary of GameAnalytics 2025](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks)
- I found no current (2024–2026) public payer-conversion or ARPPU figures for casual games. The 2025 GameAnalytics PDF covers them, but I could not extract its tables. — [GameAnalytics 2025 PDF (investgame copy)](https://investgame.net/wp-content/uploads/2025/02/2025-GameAnalytics-Mobile-Gaming-Benchmarks.pdf)

### Inferences (my arithmetic, assumptions stated)
- **Net proceeds per 79,99 TL sale.** Türkiye prices include 20% VAT, and Apple calculates proceeds on the tax-exclusive price (Section 4). That gives 79,99 / 1.20 ≈ 66,66 TL. Apple then takes 15% under the Small Business Program, leaving ≈ **56,7 TL**. DST may lower this slightly further: 5% in 2026, falling to 2.5% in 2027 (Section 4); I could not confirm how it is applied.
- **Revenue per install** = payer % × net per payer. With 1% paying once: ≈ 0,57 TL. With 2% paying once: ≈ 1,13 TL. With 2% buying 1.5 characters on average: ≈ 1,70 TL.
- **Break-even.** I have no sourced FX rate, so a reasonable assumption is about 40+ TL per USD in 2025–26. On that assumption a $1.02 CPI is about 40+ TL. Break-even then needs a payer rate of roughly 70%+ at one purchase each, which is impossible. Even a $0.20 CPI would need about 15% payers.
- **Decision rules:**
  1. Do not run continuous paid UA for a cosmetic-only, no-ads game.
  2. Optional learning budget: 1–2 weeks of Apple Ads Advanced in Türkiye only, with a Discovery campaign and a small exact-match campaign at a few dollars per day. Cap total spend (for example around $50–100; this is my suggestion, not a sourced benchmark). The goal is to learn tap-to-install conversion and real Turkish search terms, not to make a profit.
  3. Reconsider paid UA only if measured revenue per install is at least about 1.5x CPI after 30 days. Reaching that would realistically require another revenue source, such as rewarded ads or a higher-priced bundle.
- Retention matters for word of mouth and store ranking more than for IAP. A one-tap arcade game will likely have high D1 and weak D7+, in line with the arcade profile above.

### Gaps
- No 2024–2026 public casual payer-conversion or ARPPU benchmark, and none specific to Türkiye.
- No sourced USD/TRY rate was gathered. Recheck FX before using the dollar conversions above.

## 4. Turkish market: iOS share, spending, App Store pricing and taxes, purchase behaviour

### Takeaway
iOS is about a quarter of Turkish mobile devices. The domestic mobile game market is small: $347M in 2025 (AppMagic), or $427.5M as projected by Adjust. Downloads are falling. Revenue is dominated by puzzle games and big titles. Türkiye App Store prices include 20% VAT, and proceeds are calculated on the tax-exclusive price. The Turkish DST fell from 7.5% to 5% in 2026 and falls to 2.5% in 2027. Apple re-adjusts Turkish prices often for FX; the latest adjustment started 3 Dec 2026.

### Cited Findings
- **iOS share in Türkiye (StatCounter, 2026 snapshots).** Mobile: iOS 25.81% and Android 74.18% (July 2026); iOS 23.22% and Android 76.78% (Oct 2026). Mobile plus tablet: iOS 24.26–25.9%. The range across snapshots is iOS ~23–26%. — [StatCounter Türkiye mobile OS](https://gs.statcounter.com/os-market-share/mobile/turkey) (values from search snippets; the live page changes over time)
- **Domestic mobile game revenue.** $347M in 2025, up 6% year on year and the highest on record (AppMagic, data as of 1 Apr 2026). Downloads were 1.8B in 2025, down 4%, the third straight year of decline. The top domestic grossers in 2025 were PUBG Mobile ($17.3M), eFootball ($10.4M) and Whiteout Survival ($10M). — [Mobidictum: AppMagic Türkiye Mobile Gaming Landscape 2026 (June 2026)](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/); [AppMagic PDF](https://appmagic.rocks/files/view/upload/Reports/Turkiye_Mobile_Gaming_Landscape_2026.pdf)
- Adjust's figure differs: Turkish mobile game revenue is projected at $427.5M in 2025, almost half of total video game revenue. The two figures are not directly comparable. — [Mobidictum TR / Adjust](https://mobidictum.com/tr/turkiye-oyun-oturumlari-2025te-zirveye-ulasti/); [Adjust Türkiye app trends](https://www.adjust.com/blog/turkey-app-trends/)
- **Engagement (Adjust).** Game installs in Türkiye rose 12% in 2024 and sessions rose 8%. Average game session length was 32.8 minutes in H1 2025, against 31.14 in 2024. Türkiye ranked 8th globally in 2024 for total downloads (3.66B, all apps) and time spent (101.5B hours). — [Mobidictum TR, Adjust data](https://mobidictum.com/tr/turkiye-oyun-oturumlari-2025te-zirveye-ulasti/)
- **Turkish developers globally.** Global IAP revenue of Turkish developers was about $2.76B in 2025, up from $504M in 2020; their share of global IAP revenue rose from 1% to 5%. Dream Games earned $1.7B and Peak $619.7M. Puzzle is about 97% of Turkish developers' revenue. Hybrid-casual monthly revenue grew from about $15M (2022) to over $90M (late 2025). — [Mobidictum/AppMagic 2026](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/); [PocketGamer.biz](https://www.pocketgamer.biz/dream-games-and-peak-games-responsible-for-over-80-of-trkiyes-games-revenue/)
- **VAT.** Apple lists Türkiye's VAT rising from 18% to 20%. Proceeds are "calculated based on the tax-exclusive price". — [Apple Developer news (tax/price update)](https://developer.apple.com/news/?id=9o2nwe38) (search snippet); proceeds wording also in [Apple Developer news, Dec 2021](https://developer.apple.com/news/?id=4li349ao)
- **DST.** Introduced in 2020 at 7.5% on top of the then-18% VAT, which Apple passed through as higher prices. — [MacRumors, Sep 2020](https://www.macrumors.com/2020/09/01/apple-raising-app-store-prices-tax-changes). Cut to 5% from 1 Jan 2026 and to 2.5% from 1 Jan 2027 by a December 2025 presidential decision. — [EY Global Tax News, Jan 2026](https://globaltaxnews.ey.com/news/2026-0117). Apple reflected the cut on 29 Jan 2026 ("Türkiye: Digital sales tax (DST) rate decrease from 7.5% to 5%"). — [9to5Mac, 29 Jan 2026](https://9to5mac.com/2026/01/29/apple-revises-app-store-pricing-and-payouts-in-select-countries-following-new-tax-rules/)
- **FX-driven price changes.** Apple announced automatic price changes for apps and IAPs in Türkiye (and other countries) starting 3 Dec 2026. These do not apply to manually priced storefronts or auto-renewable subscriptions. No percentages were published in the coverage. — [9to5Mac, 17 Nov 2026](https://9to5mac.com/2026/11/17/apple-announces-app-store-price-changes-in-multiple-countries-new-california-tax-rules/). An earlier Türkiye-only increase was announced 8 Dec 2021. — [Apple Developer news](https://developer.apple.com/news/?id=4li349ao)
- **Purchase behaviour.** I found no public Türkiye-specific payer-rate or ARPPU data. The AppMagic report's purchase-distribution data covers US users only. — [Mobidictum/AppMagic 2026](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/)

### Inferences
- Total iOS game IAP spend in Türkiye is roughly $347M × an iOS revenue share that is unknown; iOS spending is usually higher than iOS device share, but this is unsourced. Either way it is a small market, and the top titles hold most of it. A Turkish-first cosmetic game should plan for hundreds to low thousands of payers, not more.
- If 79,99 TL was fixed manually, the 3 Dec 2026 automatic adjustment will not touch it. If it follows Apple's automatic pricing from a base storefront, the Turkish price may drift. Check this in App Store Connect.
- The DST cut (5% in 2026, 2.5% in 2027) slightly improves net proceeds on the same customer price, if Apple passes it through.

### Gaps
- No iOS vs Android split of Turkish game revenue.
- No exact effective date for the 18% to 20% VAT change from Apple. It is commonly dated to July 2023, but that was not confirmed in this research.
- I did not confirm exactly how DST is deducted in Apple's Türkiye proceeds calculation.
- No Türkiye payer-rate or ARPPU data.
- Turkish industry reports (Gaming in Turkey, Deloitte, Game Factory) were not opened. The [Türkiye Game Market Report 2025 PDF](https://investgame.net/wp-content/uploads/2026/02/2026-02-17-trkiye_game_market_report_2025-compressed_wp.pdf) exists but was not read.

## 5. Small Business Program (15% commission)

### Takeaway
Developers with up to $1M in post-commission proceeds in the previous calendar year qualify for a 15% commission. A new developer qualifies but must enrol; the rate is not automatic.

### Cited Findings
- The program launched 1 Jan 2021. It applies a 15% commission to developers who earned up to $1M in proceeds (defined as post-commission earnings) in the previous calendar year. If you pass $1M during the year, the standard rate applies for the rest of that year. You can requalify the year after dropping back below $1M. — [Apple Newsroom, Nov 2020](https://www.apple.com/newsroom/2020/11/apple-announces-app-store-small-business-program/)

### Inferences
- Byzantion qualifies easily. Enrol before launch so that early sales get the 15% rate.

### Gaps
- Current terms were not re-verified on Apple's live Small Business Program page (developer.apple.com/app-store/small-business-program/). The sources are the 2020 launch materials.
