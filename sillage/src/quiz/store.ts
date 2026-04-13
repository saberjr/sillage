import { create } from 'zustand';
import { AccordWeight } from './questions';
import { ScoredFragrance } from './scorer';

interface HistoryEntry {
  accordSnapshot: AccordWeight;
  genderFilter: string[];
}

interface QuizState {
  accordWeights: AccordWeight;
  genderFilter: string[];
  currentStage: number;
  history: HistoryEntry[];
  results: ScoredFragrance[];
  isLoading: boolean;

  applyChoice: (accords: AccordWeight, genders?: string[]) => void;
  goBack: () => void;
  setResults: (results: ScoredFragrance[]) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  accordWeights: {},
  genderFilter: [],
  currentStage: 0,
  history: [],
  results: [],
  isLoading: false,

  applyChoice: (accords: AccordWeight, genders?: string[]) => {
    set((state) => {
      const snapshot: HistoryEntry = {
        accordSnapshot: { ...state.accordWeights },
        genderFilter: [...state.genderFilter],
      };

      const newWeights = { ...state.accordWeights };
      for (const [key, val] of Object.entries(accords)) {
        newWeights[key] = (newWeights[key] ?? 0) + val;
      }

      return {
        history: [...state.history, snapshot],
        accordWeights: newWeights,
        genderFilter: genders !== undefined ? genders : state.genderFilter,
        currentStage: state.currentStage + 1,
      };
    });
  },

  goBack: () => {
    set((state) => {
      const prev = state.history[state.history.length - 1];
      if (!prev) return state;
      return {
        accordWeights: prev.accordSnapshot,
        genderFilter: prev.genderFilter,
        history: state.history.slice(0, -1),
        currentStage: state.currentStage - 1,
        results: [],
      };
    });
  },

  setResults: (results) => set({ results }),
  setLoading: (isLoading) => set({ isLoading }),

  reset: () =>
    set({
      accordWeights: {},
      genderFilter: [],
      currentStage: 0,
      history: [],
      results: [],
      isLoading: false,
    }),
}));
