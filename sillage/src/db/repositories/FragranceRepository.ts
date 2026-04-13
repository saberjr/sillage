import * as SQLite from 'expo-sqlite';
import { TagProfile } from '../types';

export interface FragranceDTO {
  id: number;
  name: string;
  brand: string;
  country: string;
  year: number | null;
  gender_lean: 'masculine' | 'feminine' | 'unisex';
  season: string;
  occasion: string;
  longevity: number;
  sillage_rating: number;
  price_tier: 'budget' | 'mid' | 'premium' | 'niche';
  image_url: string;
  fragrantica_url: string;
  description: string;
  rating_value: number;
  rating_count: number;
  accord1: string;
  accord2: string;
  accord3: string;
  accord4: string;
  accord5: string;
}

export class FragranceRepository {
  constructor(private readonly db: SQLite.SQLiteDatabase) {}

  async findAll(limit = 100): Promise<FragranceDTO[]> {
    const rows = await this.db.getAllAsync<FragranceDTO>(
      'SELECT * FROM fragrances ORDER BY rating_value DESC LIMIT ?',
      [limit]
    );
    return rows;
  }

  async findById(id: number): Promise<FragranceDTO | null> {
    const row = await this.db.getFirstAsync<FragranceDTO>(
      'SELECT * FROM fragrances WHERE id = ?',
      [id]
    );
    return row ?? null;
  }

  async findByProfile(profile: TagProfile, limit = 20): Promise<FragranceDTO[]> {
    // Determine gender filter from profile
    const genderTags: string[] = [];
    if (profile.masculine > profile.feminine && profile.masculine > profile.unisex) {
      genderTags.push('masculine', 'unisex');
    } else if (profile.feminine > profile.masculine && profile.feminine > profile.unisex) {
      genderTags.push('feminine', 'unisex');
    } else {
      genderTags.push('masculine', 'feminine', 'unisex');
    }

    const placeholders = genderTags.map(() => '?').join(', ');
    const rows = await this.db.getAllAsync<FragranceDTO>(
      `SELECT * FROM fragrances WHERE gender_lean IN (${placeholders}) ORDER BY rating_value DESC LIMIT ?`,
      [...genderTags, limit]
    );
    return rows;
  }

  async findTopRated(limit = 20): Promise<FragranceDTO[]> {
    const rows = await this.db.getAllAsync<FragranceDTO>(
      'SELECT * FROM fragrances ORDER BY rating_value DESC, rating_count DESC LIMIT ?',
      [limit]
    );
    return rows;
  }

  async findByGenderAndAccord(gender: string, accord: string, limit = 20): Promise<FragranceDTO[]> {
    const accordLike = `%${accord}%`;
    const rows = await this.db.getAllAsync<FragranceDTO>(
      `SELECT * FROM fragrances
       WHERE gender_lean = ?
         AND (accord1 LIKE ? OR accord2 LIKE ? OR accord3 LIKE ? OR accord4 LIKE ? OR accord5 LIKE ?)
       ORDER BY rating_value DESC
       LIMIT ?`,
      [gender, accordLike, accordLike, accordLike, accordLike, accordLike, limit]
    );
    return rows;
  }

  async save(fragrance: Omit<FragranceDTO, 'id'>): Promise<number> {
    const result = await this.db.runAsync(
      `INSERT INTO fragrances
        (name, brand, country, year, gender_lean, season, occasion, longevity,
         sillage_rating, price_tier, image_url, fragrantica_url, description,
         rating_value, rating_count, accord1, accord2, accord3, accord4, accord5)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fragrance.name, fragrance.brand, fragrance.country, fragrance.year,
        fragrance.gender_lean, fragrance.season, fragrance.occasion,
        fragrance.longevity, fragrance.sillage_rating, fragrance.price_tier,
        fragrance.image_url, fragrance.fragrantica_url, fragrance.description,
        fragrance.rating_value, fragrance.rating_count,
        fragrance.accord1, fragrance.accord2, fragrance.accord3,
        fragrance.accord4, fragrance.accord5,
      ]
    );
    return result.lastInsertRowId;
  }

  async upsert(fragrance: Omit<FragranceDTO, 'id'>): Promise<void> {
    await this.db.runAsync(
      `INSERT OR REPLACE INTO fragrances
        (name, brand, country, year, gender_lean, season, occasion, longevity,
         sillage_rating, price_tier, image_url, fragrantica_url, description,
         rating_value, rating_count, accord1, accord2, accord3, accord4, accord5)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fragrance.name, fragrance.brand, fragrance.country, fragrance.year,
        fragrance.gender_lean, fragrance.season, fragrance.occasion,
        fragrance.longevity, fragrance.sillage_rating, fragrance.price_tier,
        fragrance.image_url, fragrance.fragrantica_url, fragrance.description,
        fragrance.rating_value, fragrance.rating_count,
        fragrance.accord1, fragrance.accord2, fragrance.accord3,
        fragrance.accord4, fragrance.accord5,
      ]
    );
  }

  async count(): Promise<number> {
    const row = await this.db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) as total FROM fragrances'
    );
    return row?.total ?? 0;
  }
}
