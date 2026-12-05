# Perfect hit, perfect landing and streak sounds in hyper-casual and arcade timing games

Scope note: about 20 search and fetch calls. Primary sources on the actual audio of Ketchapp games and of WeChat 跳一跳 are scarce. No developer postmortem on those games' sounds was found. The well-documented cases are Peggle, through a patent and its composers' write-ups, and general practitioner guidance. Anything marked "from memory, unverified" did not come from a fetched page.

## 1. What do comparable games actually play on a perfect hit or streak?

### Takeaway
The best-documented "escalating" sound in 跳一跳 (WeChat Jump Jump) plays while the player charges the jump, not on the centre landing. Sources describe a rising "do re mi" or "嘟嘟嘟" note series during the hold, which players use to judge distance. For the centre-hit combo, the only sourced escalation is the score (+2, 4, 6, 8, 10...). Stack (Ketchapp) is confirmed to play piano tones on perfect placements. The clearest documented escalating-pitch streak sound is Peggle's: each hit plays a note one step higher on a musical scale, and the run starts over every turn.

### Cited findings
- **跳一跳, charge sound:** a 2017-12-31 tips article says each charged jump plays a sound "类似音符do la mi fa sao……" (like a run of musical notes). Players use the first box as a reference and learn charge time and distance from the sound. — [新浪众测 2017-12-31](https://zhongce.sina.com.cn/iframe/article/view/6581/)
- **跳一跳, charge sound:** another article says players can turn the sound on and judge jump distance from the notes. Players still have to learn how note length maps to distance. — [界面新闻](https://m.jiemian.com/article/1851687.html)
- **跳一跳, charge sound:** a search snippet from a Sina guide describes the charge sound as a rising "嘟嘟嘟" series, up to 9 "嘟" for the farthest on-screen distance and 1 for the nearest. — [新浪新闻](https://k.sina.cn/article_1947335367_7411fac7020002qse.html). I did not fetch this page, so this is snippet-level only.
- **跳一跳, centre-hit scoring:** a centre landing doubles the points, and consecutive centre landings add up as 4, 6, 8, 10... — [界面新闻](https://m.jiemian.com/article/1851687.html). The Sina article gives the series as 2, 4, 6, 8, 10 — [新浪众测](https://zhongce.sina.com.cn/iframe/article/view/6581/). Neither article describes a separate centre-landing or combo sound.
- **跳一跳, scale and scoring:** English coverage says a middle landing is worth 2 points instead of 1, special boxes give 2–30 extra points, and the music box gives +30 after waiting for it to play. The game reached about 100M daily active users. — [SCMP](https://www.scmp.com/tech/china-tech/article/2128364/tencent-gets-china-hopping-wechats-jump-jump-game-goes-viral); the music box detail is from [新浪众测](https://zhongce.sina.com.cn/iframe/article/view/6581/)
- **Stack (Ketchapp):** an App Store review says "The piano tones that emit from the slabs after stacking them perfectly are relaxing." Another reviewer chases "how many perfects I can get stacked in a row." — [App Store: Stack](https://apps.apple.com/us/app/stack/id1080487957)
- **Stack, video:** a world-record run, 2389 points — [YouTube](https://www.youtube.com/watch?v=5ALTcvJJw0A). I found no timestamp. Perfects occur throughout the run.
- **Stick Hero:** the perfect target is a small red dot in the middle of the next platform. — [Instructables guide](https://www.instructables.com/How-To-Play-The-Game-Stick-Hero). No source describes its perfect sound.
- **Peggle (original):** the patent describes "playing a sound when the ball contacts each peg and increasing the pitch of the sound as the ball contacts more pegs". This tells the player how many pegs a shot has hit. — [US8128476B1](https://patents.google.com/patent/US8128476)
- **Peggle 2:** composer Guy Whitmore says peg hits are "part of the music". Each of the 7 music phrases has its own diatonic scale of 26 notes, about 3.5 octaves. A peg-hit counter runs from the start of each turn, and the scale changes to match the harmony when the music moves to the next phrase. — [Audiogang: Peggle 2 adaptive music](https://audiogang.org/?p=1922)
- **Peggle Blast:** Wwise MIDI and 5 WAV samples cover the whole set of peg-hit notes. Notes come from each scale's step pattern, for example major = 2 2 1 2 2 2 1. — [Audiokinetic blog](https://blog.audiokinetic.com/en/peggle-blast-peg-hits-and-the-music-system)
- **Indie analogues:** one itch.io game plays a note that gets higher on each successive landed jump. Another plays a sharp "ping" on a perfect hit and a dull sound on normal or bad hits. — [itch.io search results, Jump Jump query](https://itch.io/post/5556800). These are low-weight sources; I did not verify which post says which.

### Inferences
- 跳一跳's famous rising sound tells the player how long they have charged. It is a ruler for the charge, not a reward. Any "escalating centre-combo" memory of the game is probably this charge sound, or the music box, being remembered as the reward. This needs checking by ear in a gameplay video.
- Stack and Peggle point to a pattern: the perfect or streak sound is a pitched musical note (piano, or orchestral samples), not a "pop", "boing" or synth beep. The note sits in a scale that fits the music, so a run of hits sounds like a melody.
- From memory, unverified: Stack's perfect tones climb a scale with each consecutive perfect and start over after a non-perfect placement. No fetched source confirms this. Confirm by ear in the YouTube video above.

### Gaps
- I found no primary source (developer, decompile, or open-source asset list) for 跳一跳's centre-landing or combo sound. Searching for open-source three.js clones (shenmaxg/web-jump, fwjzzz/Jump, luosijie/threejs-examples) turned up no audio file names, and GitHub code search needs a login.
- No source covers the perfect or streak sounds of Stick Hero, Helix Jump, Color Switch, Crossy Road, Flappy Bird, Doodle Jump, Tower Bloxx, Geometry Dash, osu!, Beat Saber or Taiko. I ran out of search budget before getting to them.
- I found no YouTube gameplay of 跳一跳 or Stick Hero with confirmed audio and timestamps. The searches returned only news and game portals.

## 2. Material, pitch behaviour, length, volume and haptics

### Takeaway
Practitioner guidance agrees on these settings:
- **Pitch:** raise it one semitone per chained hit (a pitch multiplier of about 1.06^N).
- **Reset and cap:** reset on a break, and cap at about one octave.
- **Length:** keep reward sounds short, about 0.1–0.3 s.
- **Music level:** keep the music around 60% so the sound effects cut through.

I found no sourced guidance on pairing these sounds with haptics.

### Cited findings
- **Semitone steps:** "successively increase the pitch of the associated sound effect" for chained actions. This reinforces the length of the chain and increases satisfaction. A semitone is a natural-sounding step, and N semitones means a pitch multiplier of 1.06^N. — [George Prosser, Game Developer, 2017-01-02](https://gamedeveloper.com/audio/the-power-of-pitch-shifting)
- **Reset and cap:** in match games, each consecutive clear raises the pitch a little to give a "getting stronger" feeling, and the pitch resets on a break. The sample prompt suggests a half-step per combo, a reset on break, and a cap at one octave. — [TapTap 制造 论坛, 宜糖予我心](https://www.taptap.cn/moment/802204113591863089)
- **Length and levels:** the same TapTap guide gives about 0.1–0.3 s for UI, jump and pickup sounds and about 1.5 s for big explosions. It recommends BGM around 60% so it doesn't mask sound effects, each effect at about 0.5–0.8 to avoid clipping when several overlap, and OGG under 100 KB for short effects. — [TapTap](https://www.taptap.cn/moment/802204113591863089)
- **Practitioner spec:** a GitHub issue proposes +1 semitone per consecutive pickup, a reset on timeout, and a cap of 12 semitones. — [aura-runner issue #79](https://github.com/cybrid-systems/aura-runner/issues/79). This is one project's design note, not a shipped hit game.
- **Scale range:** Peggle 2's scale runs up to 26 diatonic notes, about 3.5 octaves, and starts again each turn. — [Audiogang](https://audiogang.org/?p=1922)
- **Fitting the music:** Peggle 2 changes the hit scale to match the current musical phrase's harmony. — [Audiogang](https://audiogang.org/?p=1922)

### Inferences
- **Semitone vs scale steps:** a semitone ladder is the generic choice. Diatonic steps, as in Peggle, sound more like music and less like a "ting ladder". Since the designer rejected a synth "ting" ladder, the problem may be the timbre and the chromatic "game-y" climb rather than escalation itself. A real acoustic instrument tuned to the game's music key, stepping through a scale or folk mode, is the closest documented precedent.
- **Cap and stall:** capping at one octave or one scale, then holding or adding a layer, keeps long streaks from turning shrill. Peggle avoids the problem because each turn is short.
- **Haptics:** for iPhone, one inference is a light or medium impact on a normal landing and a sharper "success" pattern on a perfect landing. No source in this research documents what Stack or Stick Hero do.

### Gaps
- No source gives measured loudness of a perfect sound relative to the music in any named hyper-casual game.
- No source covers haptic pairing in Ketchapp games or 跳一跳.

## 3. Designer commentary: GDC talks, postmortems, juice

### Takeaway
The main "juice" talks are well known, but my searches did not surface any text where they discuss perfect-hit sound specifically. The citable design rationale is Prosser's point that rising pitch "reinforces the length of the chain" and Whitmore's point that peg hits are part of the music.

### Cited findings
- **Art of Screenshake:** Jan Willem Nijman gave the talk at Control Conference, Amsterdam (INDIGO Classes). He starts from a bare shooter and adds feedback step by step, with "basic animation and sound" as an early step. — [Game Developer coverage](https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games); [Kenney must-see videos list](https://kenney.nl/learn/must-see-videos-for-indie-developers)
- **Peggle 2:** Whitmore argues that game scores must handle harmonic change, because avoiding it makes music monotonous. In Peggle 2, peg hits carry the harmony. — [Audiogang](https://audiogang.org/?p=1922)
- **Original Peggle:** the patent states the purpose of the rising pitch: it tells the player how many pegs the ball has hit. — [US8128476B1](https://patents.google.com/patent/US8128476)
- **Making of Peggle:** PC Gamer interviewed designer Sukhbir Sidhu. The snippet I saw covers Extreme Fever naming, not peg sounds. — [PC Gamer](https://pcgamer.com/the-making-of-peggle)
- From memory, unverified URLs:
  - "Juice it or lose it" (Martin Jonasson and Petri Purho, GDC Europe 2012): https://www.youtube.com/watch?v=Fy0aCDmgnxg
  - "The Art of Screenshake": https://www.youtube.com/watch?v=AJdEqssNZ-U

### Inferences
- Across the sources, perfect or streak sounds do two jobs. They report the streak count (Peggle patent), and they reward without becoming tiring because they are musical and fit the music (Stack reviewers call them "relaxing"; Peggle 2 ties them to the harmony). A new candidate should be judged on both: can you hear the streak count, and is it still pleasant on the 30th play?

### Gaps
- No GDC talk or postmortem specific to Ketchapp, Stick Hero or 跳一跳 audio was found.
- The juice talk transcripts were not checked for statements about perfect-hit sound.

## 4. Listenable links

### Takeaway
I verified only one gameplay link where the perfect sound should be audible: the Stack world-record video. Other links are reference talks or unverified.

### Cited findings
- **Stack, world record 2389:** https://www.youtube.com/watch?v=5ALTcvJJw0A — perfect-placement piano tones should be audible throughout. Found via [search](https://www.youtube.com/watch?v=5ALTcvJJw0A). No timestamp.
- **Peggle Blast:** the peg-hit system write-up is text only — [Audiokinetic](https://blog.audiokinetic.com/en/peggle-blast-peg-hits-and-the-music-system). It may embed audio examples; I did not check.

### Inferences
- To settle the 跳一跳 question by ear, search YouTube or Bilibili for "跳一跳 连续中心" or "跳一跳 音效". Listen for whether centre landings sound different from normal ones and whether they rise over a combo.

### Gaps
- No timestamped 跳一跳, Stick Hero, Helix Jump or rhythm-game ("Perfect" judgement) videos were collected.
