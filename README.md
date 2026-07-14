# Sleepi 🌙

**Sleep like it's a sport. Because now it is.**

Sleepi connects to your wearable — **Fitbit (Google), Apple Watch, WHOOP, or Samsung
Galaxy Watch** — scores every night of sleep, and turns rest into a game: streaks, XP,
levels, badges, and the weekly **Sleep Championships**, where the top three sleepers win
digital trophies (the Golden Pillow, Silver Duvet, and Bronze Blanket).

One codebase, every handheld: built with **Expo / React Native**, Sleepi runs on
**iPhone, iPad (full tablet layout support), and Android phones & tablets**.

## Design

- **Beli-inspired feel** — clean ranked lists with 0–10 rating chips, a bottom tab bar,
  and a navy‑blue & white color scheme.
- **Liquid Glass** — real blur (`expo-blur`) over moonlit gradient glows, frosted washes,
  hairline borders, and sheen highlights on every card and the tab bar.
- **Pillow buttons** — primary actions are SVG buttons literally shaped like pillows
  (bowed edges, puffed corners, a soft sheen) that *squish* with a haptic tap.
- Chart colors (sleep stages, weekly bars, rating chips) were validated for contrast and
  color-vision-deficiency separation against the navy surface; values are never encoded
  by color alone.

## Features

| Tab | What it does |
|---|---|
| **Tonight** | Last night's Sleepi score ring, quick stats, hypnogram-style stage timeline, stage breakdown, streak + XP level, full score breakdown |
| **Trends** | Weekly score chart, averages, your all-time **top nights ranked Beli-style**, full history with rating chips |
| **Champs** | Your league, live 8-player weekly leaderboard, countdown, prize preview, fair-play rules |
| **Awards** | Trophy cabinet (championship trophies), trophies in play this week, badge collection |
| **Profile** | Display name, switch/disconnect wearable, legal & policies, erase data |

Plus onboarding with wearable selection and explicit acceptance of the **Sleep
Disclaimer, Terms of Service, and Privacy Policy** (all readable in-app at any time).

## The sleep score (0–100)

| Component | Max | Rewards |
|---|---|---|
| Duration | 30 | 7–9 h asleep |
| Efficiency | 20 | ≥ 90 % of time in bed actually asleep |
| Deep sleep | 15 | 12–24 % of the night |
| REM sleep | 15 | 17–28 % of the night |
| Consistency | 10 | Bedtime near your recent median |
| Restfulness | 10 | Few wake-ups, quick sleep onset |

The 0–10 chip rating (the Beli-style number) is simply `score / 10`.
Championship points = your weekly average score + 0.5 per active streak night (cap 7).

## Getting started

```bash
npm install
npm start          # Expo dev server — press i (iOS), a (Android), w (web preview)
```

Requires Node 18+. For iOS/Android you can use the Expo Go app or a development build.
iPad is enabled via `supportsTablet`, and layouts cap content width so large screens get
a centered column instead of stretched cards.

## Wearable data: demo vs. production

**This build ships with deterministic simulated sleep data** (each provider has its own
"sleep personality"), so every feature is explorable without API credentials. The real
integration path for each provider is documented in
[`src/providers/providers.ts`](src/providers/providers.ts):

- **Fitbit / Pixel Watch** — OAuth 2.0 (PKCE), `GET /1.2/user/-/sleep/date/{date}.json`
- **Apple Watch** — HealthKit `HKCategoryTypeIdentifierSleepAnalysis` (needs a dev build;
  usage strings are already configured in `app.json`)
- **WHOOP** — OAuth 2.0, `GET /developer/v2/activity/sleep`
- **Samsung Galaxy Watch** — Health Connect `SleepSessionRecord` on Android
  (`react-native-health-connect`)

To go live, implement the `connectAndFetch` contract per provider and map each API's
stage data onto `SleepSession` in [`src/lib/types.ts`](src/lib/types.ts) — everything
downstream (scoring, championships, awards) already works off that shape.

## Project layout

```
app/                    # expo-router routes
  onboarding.tsx        # device connect + legal acceptance
  (tabs)/               # Tonight · Trends · Champs · Awards · Profile
  legal/                # disclaimer / terms / privacy (modals)
src/
  components/           # GlassCard, PillowButton, ScoreRing, charts, rows…
  lib/                  # types, mock data, sleep score, gamification, championships
  providers/            # wearable adapters (simulated) + real API notes
  state/                # persisted app state (AsyncStorage)
  legal/                # legal document content
  theme/                # navy/white palette, tiers, validated chart colors
```

## Legal

Sleepi is a wellness and entertainment product, **not a medical device** — see the in-app
Sleep Disclaimer. The bundled Terms of Service and Privacy Policy are demo placeholders;
have real counsel review them before an app-store release.
