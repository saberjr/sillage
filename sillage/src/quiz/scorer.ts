import { Fragrance } from '../data/fragrances';
import { AccordWeight } from './questions';

export interface ScoredFragrance extends Fragrance {
  score: number;
  matchPercent: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

const ACCORD_WEIGHTS_BY_POSITION = [1.0, 0.8, 0.6, 0.4, 0.2];

// Tuning: how much each factor influences the final rank
const WEIGHT_RELEVANCY = 0.65;  // quiz accord match
const WEIGHT_QUALITY   = 0.20;  // community rating (0–5 star)
const WEIGHT_POPULARITY = 0.15; // number of reviews (log-scaled)

export function scoreFragrances(
  fragrances: Fragrance[],
  accordWeights: AccordWeight,
  genderFilter: string[]
): ScoredFragrance[] {
  // Apply gender filter if meaningful (not all 3 genders selected)
  const candidates =
    genderFilter.length > 0 && genderFilter.length < 3
      ? fragrances.filter((f) => genderFilter.includes(f.gender))
      : fragrances;

  if (candidates.length === 0) return [];

  // Pre-compute log-normalised popularity across the candidate set
  const counts = candidates.map((f) => f.count);
  const maxLog = Math.log1p(Math.max(...counts));

  const rawScores = candidates.map((f) => {
    // 1. Relevancy — weighted accord match
    let relevancy = 0;
    [f.accord1, f.accord2, f.accord3, f.accord4, f.accord5].forEach((accord, i) => {
      if (accord && accordWeights[accord] != null) {
        relevancy += accordWeights[accord] * ACCORD_WEIGHTS_BY_POSITION[i];
      }
    });

    // 2. Quality — normalised star rating (0–1)
    const quality = f.rating / 5;

    // 3. Popularity — log-normalised review count (0–1)
    const popularity = maxLog > 0 ? Math.log1p(f.count) / maxLog : 0;

    return relevancy * WEIGHT_RELEVANCY + quality * WEIGHT_QUALITY + popularity * WEIGHT_POPULARITY;
  });

  // Normalise final scores to [0, 1] then map to 65–100% match display
  const maxScore = Math.max(...rawScores, 0.01);
  const minScore = Math.min(...rawScores, 0);
  const range = maxScore - minScore || 1;

  const scored: ScoredFragrance[] = candidates.map((f, i) => {
    const normalised = (rawScores[i] - minScore) / range;
    const matchPercent = clamp(Math.round(65 + normalised * 35), 65, 100);
    return { ...f, score: rawScores[i], matchPercent };
  });

  return scored.sort((a, b) => b.score - a.score);
}
