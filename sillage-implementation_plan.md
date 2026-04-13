# Sillage AG — Flutter Perfume Recommender App

A production-grade Flutter mobile app featuring a branching quiz, personality scoring, note mapping, and a rule-based recommendation engine backed by a curated Fragrantica dataset.

---

## Overview

Users move through a **5-stage progressive quiz**. Each answer narrows the decision tree, accumulating a personality/scent profile. The engine then cross-references that profile against a curated perfume dataset to return **3–5 tailored recommendations**.

---

## Folder Structure

```
sillage_ag/
├── lib/
│   ├── main.dart
│   ├── app.dart                        # MaterialApp + theme + router
│   ├── core/
│   │   ├── constants/
│   │   │   ├── app_colors.dart
│   │   │   └── app_text_styles.dart
│   │   ├── theme/
│   │   │   └── app_theme.dart
│   │   └── utils/
│   │       └── extensions.dart
│   ├── data/
│   │   ├── models/
│   │   │   ├── perfume.dart            # Perfume model (name, brand, notes, accords, gender, rating)
│   │   │   ├── quiz_question.dart      # Question + choices + branching metadata
│   │   │   └── recommendation.dart    # Output: perfume + reason + occasion
│   │   ├── quiz_data.dart             # Full branching question tree (static)
│   │   └── perfume_dataset.dart       # Curated ~40 perfumes from fra_cleaned.csv
│   ├── engine/
│   │   ├── quiz_engine.dart           # Decision-tree navigator + answer accumulator
│   │   ├── scoring_engine.dart        # Maps answers → TraitScore + NoteWeights
│   │   └── recommendation_engine.dart # Scores perfumes; returns ranked top 3–5
│   └── features/
│       ├── splash/
│       │   └── splash_screen.dart
│       ├── quiz/
│       │   ├── quiz_screen.dart        # One-question-per-screen host
│       │   ├── widgets/
│       │   │   ├── choice_card.dart    # Large tappable option card
│       │   │   ├── progress_bar.dart   # Animated progress indicator
│       │   │   └── transition_wrapper.dart  # Page transition animation
│       │   └── quiz_controller.dart   # ChangeNotifier: current Q, history, profile
│       └── results/
│           ├── results_screen.dart
│           └── widgets/
│               ├── perfume_card.dart
│               └── note_chip.dart
├── assets/
│   └── fonts/
│       └── Cormorant/  (Google Fonts — elegant serif)
└── pubspec.yaml
```

---

## Proposed Changes

### Data Layer

#### [NEW] `lib/data/models/perfume.dart`
Immutable model with: `name`, `brand`, `gender`, `ratingValue`, `topNotes`, `middleNotes`, `baseNotes`, `mainAccords` (List<String>, up to 5).

#### [NEW] `lib/data/models/quiz_question.dart`
```dart
class QuizQuestion {
  final String id;
  final String stage;       // e.g. "mood", "intensity", "family", etc.
  final String prompt;
  final List<QuizChoice> choices;
}

class QuizChoice {
  final String label;
  final String emoji;
  final String? nextQuestionId;   // null = go to results
  final Map<String, double> traitWeights;   // e.g. {bold: 1.0, mysterious: 0.5}
  final Map<String, double> noteWeights;    // e.g. {oud: 1.0, smoke: 0.8}
  final List<String> accordTags;            // e.g. ["woody", "smoky"]
}
```

#### [NEW] `lib/data/models/recommendation.dart`
```dart
class Recommendation {
  final Perfume perfume;
  final double matchScore;       // 0–100
  final String reason;           // generated explanation
  final String occasion;         // e.g. "Evening out", "Office"
  final List<String> highlightedNotes;
}
```

#### [NEW] `lib/data/quiz_data.dart`
Complete branching tree with **~15 questions** across 5 stages:

| Stage | Question Theme | Branching Logic |
|-------|---------------|-----------------|
| 1 | **Mood / Vibe** | Bright → fresh/floral; Dark → woody/smoky; Bold → spicy/oriental |
| 2 | **Intensity** | Light → citrus/green; Moderate → floral/fruity; Intense → oud/leather |
| 3 | **Occasion** | Daily → clean/fresh; Evening → sensual/dark; Sport → aquatic/citrus |
| 4 | **Note family** | Depends on stages 1–3; presents only relevant note clusters |
| 5 | **Character** | Bold/Calm/Elegant/Mysterious/Energetic — final personality weighting |

#### [NEW] `lib/data/perfume_dataset.dart`
~40 hand-curated perfumes extracted from `fra_cleaned.csv`:

| Name | Brand | Accords | Key Notes |
|------|-------|---------|-----------|
| Bleu de Chanel | Chanel | woody, fresh, citrus | Citrus, Sandalwood, Cedar |
| Black Orchid | Tom Ford | dark, floral, oriental | Black Orchid, Patchouli, Ylang |
| Light Blue | Dolce & Gabbana | fresh, floral, citrus | Sicilian Lemon, Apple, Cedarwood |
| Sauvage | Dior | fresh, spicy, woody | Bergamot, Pepper, Ambroxan |
| La Vie est Belle | Lancôme | floral, sweet, oriental | Iris, Praline, Vanilla |
| … *(40 total)* | | | |

---

### Engine Layer

#### [NEW] `lib/engine/quiz_engine.dart`
- Maintains a navigation stack of `QuizQuestion` IDs
- `advance(QuizChoice choice)`: pushes next question or triggers results
- `back()`: pops the stack (supports back navigation)
- `reset()`: clears all state
- Tracks list of all submitted `QuizChoice` objects

#### [NEW] `lib/engine/scoring_engine.dart`
```dart
class ScentProfile {
  Map<String, double> traitScores;   // bold, calm, mysterious, energetic, elegant
  Map<String, double> noteWeights;   // bergamot, oud, vanilla, rose, etc.
  List<String> accordPreferences;    // deduped, sorted by frequency
}
```
- Iterates all selected choices, accumulates weights
- Normalises trait scores to 0–1 range
- Returns a `ScentProfile`

#### [NEW] `lib/engine/recommendation_engine.dart`
Scoring algorithm:
1. **Accord Match** (40%): Count how many of perfume's 5 accords appear in user's `accordPreferences`
2. **Note Match** (35%): Cross-reference top/mid/base notes vs `noteWeights`
3. **Trait Match** (25%): Map dominant trait → accord family expectations

Returns top 3–5 perfumes with auto-generated reason + occasion strings.

**Conflict handling**: If user selected contradictory traits (e.g., calm + bold), the algorithm normalises and returns balanced perfumes (e.g., fresh-woody or floral-spicy).

**Skip handling**: Missing weights default to 0; quiz engine has fallback questions ensuring all branches terminate.

---

### State Management

#### [NEW] `lib/features/quiz/quiz_controller.dart`
`ChangeNotifier` orchestrating:
- `currentQuestion` → drives `quiz_screen.dart`
- `progress` (0.0–1.0) → drives animated progress bar
- `isComplete` → triggers navigation to results
- `recommendations` (lazy-computed on first access)

---

### UI Layer

#### [NEW] `lib/features/quiz/quiz_screen.dart`
- `PageView` with custom `SlideTransition` (left-to-right)
- Re-renders on `QuizController` notify
- Back button pops quiz history (no data loss)

#### [NEW] `lib/features/quiz/widgets/choice_card.dart`
- Large minimum-44px-height cards
- Emoji icon + label text
- Selected state with brand-color highlight + micro pulse animation
- `InkWell` with ripple

#### [NEW] `lib/features/quiz/widgets/progress_bar.dart`
- Animated `LinearProgressIndicator` with custom gradient
- Shows "Question X of Y" label

#### [NEW] `lib/features/results/results_screen.dart`
- Staggered card entry animation
- Each card: perfume name, brand, match %, reason, occasion badge, note chips
- "Restart" button at bottom

---

### Core / Theme

#### [NEW] `lib/core/theme/app_theme.dart`
- Dark theme base
- Primary: warm gold `#C9A96E`
- Background: deep charcoal `#0E0E0F`
- Surface: `#1A1A1E`
- Accent: rose-taupe `#9B6B5A`
- Font: Cormorant Garamond (headings) + Inter (body) via Google Fonts

---

## pubspec.yaml dependencies

```yaml
dependencies:
  flutter:
    sdk: flutter
  provider: ^6.1.2
  go_router: ^14.0.0
  google_fonts: ^6.2.1
  flutter_animate: ^4.5.0   # micro-animations
  percent_indicator: ^4.2.3  # circular/linear progress

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0
```

---

## Quiz Branch Map (Simplified)

```
Q1: Vibe ──────────────── Bright ──────► Q2a: Fresh Intensity
              │                            Soft ──────► floral path
              │                            Dark ──────► Q2b: Dark Intensity
              │                            Bold ──────► Q2b: Spicy Intensity
              │
Q2a → Q3a: Fresh Occasion (daily / sport / evening)
Q2b → Q3b: Dark Occasion (evening / date / power)

Q3* → Q4: Note Cluster (tailored to stage 1+2)

Q4 → Q5: Personality Trait (bold / calm / elegant / mysterious / energetic)

Q5 → RESULTS
```

---

## Test Cases Coverage

| Scenario | Handled By |
|----------|-----------|
| Only fresh selections | All accord tags = citrus/fresh/green → fresh-citrus perfumes |
| Only dark selections | All accord tags = woody/smoky/leather → oud/oriental perfumes |
| Mixed/opposite traits | Normalisation + balanced scoring returns versatile perfumes |
| Skipped questions | Default weights (0.0); still produces valid recommendations |
| All paths end | Every branch in quiz_data.dart terminates at results |

---

## Verification Plan

### Automated
- `flutter analyze` — zero issues
- `flutter test` — unit tests for `scoring_engine` and `recommendation_engine`

### Manual / Browser
- Run `flutter run` on simulator
- Walk through all 4 test scenarios above
- Verify smooth page transitions, back navigation, and results rendering
