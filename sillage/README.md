# Sillage

A luxury fragrance recommender app built with React Native / Expo.

## Overview

Sillage guides users through a 15-stage quiz to build a personal scent profile, then matches them against a curated dataset of 150 top-rated fragrances using weighted accord scoring blended with community ratings and popularity.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK 54 |
| Navigation | Expo Router v6 |
| State | Zustand |
| Fonts | Cormorant Garamond + Inter |
| Animations | react-native-reanimated v4 |
| Styling | StyleSheet (NativeWind available) |
| Data | In-memory dataset (150 fragrances from fra_cleaned.csv) |

## Project Structure

```
sillage/
├── app/
│   ├── _layout.tsx          # Root layout, font loading
│   ├── index.tsx            # Splash screen
│   ├── quiz/index.tsx       # 15-stage quiz
│   └── results/index.tsx    # Results screen
├── src/
│   ├── components/
│   │   ├── ChoiceCard.tsx   # Animated quiz choice button
│   │   ├── NoteChip.tsx     # Accord tag chip
│   │   ├── ProgressBar.tsx  # Animated stage progress
│   │   └── PerfumeCard.tsx  # Result fragrance card
│   ├── data/
│   │   └── fragrances.ts    # 150-fragrance in-memory dataset
│   ├── hooks/
│   │   └── useQuiz.ts       # Quiz flow logic
│   ├── quiz/
│   │   ├── questions.ts     # 15 questions with accord weights
│   │   ├── scorer.ts        # Relevancy + popularity scoring
│   │   └── store.ts         # Zustand quiz state
│   └── theme/
│       └── tokens.ts        # Colors, typography, spacing
```

## Scoring Algorithm

Each fragrance is scored using a three-factor blend:

```
score = relevancy × 0.65 + quality × 0.20 + popularity × 0.15
```

- **Relevancy** — accumulated accord weights from quiz answers matched against each fragrance's 5 accords (position-weighted: 1.0 → 0.2)
- **Quality** — community star rating normalised to 0–1
- **Popularity** — log-normalised review count to prevent blockbusters from dominating

Final scores are mapped to a 65–100% match display range.

## Quiz Dimensions

The 15 questions cover:

1. Scent world (fresh / floral / warm / dark)
2. Gender energy
3. Occasion
4. Intensity
5. Character word
6. Season preference
7. Preferred base note dry-down
8. Opening character
9. Mood / setting
10. Projection distance
11. Note family
12. Time of day
13. Personal style
14. Scent memory
15. What makes a fragrance unforgettable

## Getting Started

```bash
# Install dependencies
cd sillage
npm install

# Start dev server
npx expo start

# Web
npx expo start --web

# iOS (requires Expo Go on device)
npx expo start --ios
```

## Building for Device

```bash
# Android APK (free, sideloadable)
npx eas-cli build --platform android --profile preview

# iOS simulator
npx eas-cli build --platform ios --profile preview-ios-simulator

# Production (requires paid Apple Developer + Google Play accounts)
npx eas-cli build --platform all --profile production
```

> EAS free tier: 30 builds/month. Create an account at [expo.dev](https://expo.dev).

## Tests

```bash
npm test
```

Covers `scorer.ts` and `questions.ts` — scoring logic and question/choice schema validation.

## Dataset

`src/data/fragrances.ts` contains 150 fragrances filtered from `fra_cleaned.csv`:
- Rating ≥ 3.8 stars
- Review count ≥ 1,200
- Sorted by rating descending
- Gender split: ~103 men · 32 unisex · 15 women
- Fields: name, brand, gender, rating, count, top/middle/base notes, 5 accords
