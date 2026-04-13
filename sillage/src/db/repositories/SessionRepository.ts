import * as SQLite from 'expo-sqlite';

export interface SessionDTO {
  id: number;
  created_at: string;
  answers_json: string;
  result_id: number | null;
}

export class SessionRepository {
  constructor(private readonly db: SQLite.SQLiteDatabase) {}

  async create(answersJson: string, resultId: number | null): Promise<number> {
    const result = await this.db.runAsync(
      `INSERT INTO quiz_sessions (answers_json, result_id) VALUES (?, ?)`,
      [answersJson, resultId]
    );
    return result.lastInsertRowId;
  }

  async findById(id: number): Promise<SessionDTO | null> {
    const row = await this.db.getFirstAsync<SessionDTO>(
      'SELECT * FROM quiz_sessions WHERE id = ?',
      [id]
    );
    return row ?? null;
  }

  async findAll(): Promise<SessionDTO[]> {
    const rows = await this.db.getAllAsync<SessionDTO>(
      'SELECT * FROM quiz_sessions ORDER BY created_at DESC'
    );
    return rows;
  }
}
