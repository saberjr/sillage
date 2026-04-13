import { useCallback } from 'react';
import { useQuizStore } from '../quiz/store';
import { QUESTIONS, TOTAL_STAGES, QuizChoice } from '../quiz/questions';
import { FRAGRANCES } from '../data/fragrances';
import { scoreFragrances } from '../quiz/scorer';

export function useQuiz() {
  const store = useQuizStore();
  const { currentStage, results, isLoading } = store;

  const currentQuestion = currentStage < TOTAL_STAGES ? QUESTIONS[currentStage] : null;
  const isComplete = results.length > 0;
  const progress = Math.min(currentStage / TOTAL_STAGES, 1);

  const advance = useCallback(
    async (choice: QuizChoice) => {
      store.applyChoice(choice.accords, choice.genders);

      const { currentStage: nextStage, accordWeights, genderFilter } = useQuizStore.getState();

      if (nextStage >= TOTAL_STAGES) {
        store.setLoading(true);
        try {
          const scored = scoreFragrances(FRAGRANCES, accordWeights, genderFilter);
          store.setResults(scored.slice(0, 5));
        } catch (e) {
          console.warn('Scoring error', e);
          // Fallback: top-rated fragrances
          const fallback = FRAGRANCES.slice(0, 5).map((f) => ({
            ...f,
            score: f.rating,
            matchPercent: 72,
          }));
          store.setResults(fallback);
        } finally {
          store.setLoading(false);
        }
      }
    },
    [store]
  );

  const back = useCallback(() => {
    store.goBack();
  }, [store]);

  return {
    currentQuestion,
    progress,
    stage: currentStage + 1,
    isComplete,
    isLoading,
    results,
    advance,
    back,
    reset: store.reset,
    canGoBack: store.history.length > 0,
  };
}
