import { scoreFragrances } from '../quiz/scorer';
import { emptyProfile, TagProfile } from '../db/types';
import { FragranceDTO } from '../db/repositories/FragranceRepository';

function makeFragrance(overrides: Partial<FragranceDTO> = {}): FragranceDTO {
  return {
    id: 1,
    name: 'test',
    brand: 'testbrand',
    country: 'France',
    year: 2020,
    gender_lean: 'unisex',
    season: 'all',
    occasion: 'all',
    longevity: 5,
    sillage_rating: 5,
    price_tier: 'mid',
    image_url: '',
    fragrantica_url: '',
    description: '',
    rating_value: 3.5,
    rating_count: 1000,
    accord1: 'woody',
    accord2: 'fresh',
    accord3: '',
    accord4: '',
    accord5: '',
    ...overrides,
  };
}

describe('scoreFragrances', () => {
  it('returns sorted results with matchPercent in [60, 100]', async () => {
    const profile: TagProfile = { ...emptyProfile(), fresh: 3, light: 2 };
    const frags = [
      makeFragrance({ id: 1, accord1: 'woody', accord2: 'oriental' }),
      makeFragrance({ id: 2, accord1: 'fresh', accord2: 'aquatic' }),
    ];
    const results = await scoreFragrances(frags, profile);
    expect(results.length).toBe(2);
    // Fresh fragrance should score higher for a fresh profile
    expect(results[0].id).toBe(2);
    results.forEach((r) => {
      expect(r.matchPercent).toBeGreaterThanOrEqual(60);
      expect(r.matchPercent).toBeLessThanOrEqual(100);
    });
  });

  it('handles an empty fragrance list', async () => {
    const profile = emptyProfile();
    const results = await scoreFragrances([], profile);
    expect(results).toEqual([]);
  });

  it('handles empty profile (all zeros) gracefully', async () => {
    const profile = emptyProfile();
    const frags = [makeFragrance({ id: 1 }), makeFragrance({ id: 2 })];
    const results = await scoreFragrances(frags, profile);
    expect(results.length).toBe(2);
    results.forEach((r) => {
      expect(r.matchPercent).toBeGreaterThanOrEqual(60);
    });
  });
});
