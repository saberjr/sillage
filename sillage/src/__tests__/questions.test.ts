import { QUESTIONS, FIRST_QUESTION_ID, TOTAL_STAGES } from '../quiz/questions';

describe('quiz question tree', () => {
  it('FIRST_QUESTION_ID exists in registry', () => {
    expect(QUESTIONS[FIRST_QUESTION_ID]).toBeDefined();
  });

  it('every nextId reference resolves to a known question or null', () => {
    const ids = Object.keys(QUESTIONS);
    for (const id of ids) {
      const q = QUESTIONS[id];
      for (const choice of q.choices) {
        if (choice.nextId !== null) {
          expect(QUESTIONS[choice.nextId]).toBeDefined();
        }
      }
    }
  });

  it('every question has at least 2 choices', () => {
    for (const id of Object.keys(QUESTIONS)) {
      expect(QUESTIONS[id].choices.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('at least one path terminates (nextId === null)', () => {
    const allChoices = Object.values(QUESTIONS).flatMap((q) => q.choices);
    const terminals = allChoices.filter((c) => c.nextId === null);
    expect(terminals.length).toBeGreaterThan(0);
  });

  it('all stages are 1-5', () => {
    for (const id of Object.keys(QUESTIONS)) {
      const stage = QUESTIONS[id].stage;
      expect(stage).toBeGreaterThanOrEqual(1);
      expect(stage).toBeLessThanOrEqual(TOTAL_STAGES);
    }
  });
});
