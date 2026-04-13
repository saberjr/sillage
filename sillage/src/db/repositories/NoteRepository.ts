import * as SQLite from 'expo-sqlite';

export interface NoteDTO {
  id: number;
  name: string;
  category: 'top' | 'middle' | 'base';
  family: string;
}

export class NoteRepository {
  constructor(private readonly db: SQLite.SQLiteDatabase) {}

  async findByFragrance(
    fragranceId: number
  ): Promise<{ top: string[]; middle: string[]; base: string[] }> {
    const rows = await this.db.getAllAsync<{ name: string; layer: string }>(
      `SELECT n.name, fn.layer
       FROM notes n
       JOIN fragrance_notes fn ON fn.note_id = n.id
       WHERE fn.fragrance_id = ?
       ORDER BY fn.layer, n.name`,
      [fragranceId]
    );

    const result: { top: string[]; middle: string[]; base: string[] } = {
      top: [],
      middle: [],
      base: [],
    };

    for (const row of rows) {
      if (row.layer === 'top') result.top.push(row.name);
      else if (row.layer === 'middle') result.middle.push(row.name);
      else if (row.layer === 'base') result.base.push(row.name);
    }

    return result;
  }

  async upsertNote(name: string, category: string, family: string): Promise<number> {
    const existing = await this.db.getFirstAsync<{ id: number }>(
      'SELECT id FROM notes WHERE name = ?',
      [name]
    );

    if (existing) {
      return existing.id;
    }

    const result = await this.db.runAsync(
      'INSERT INTO notes (name, category, family) VALUES (?, ?, ?)',
      [name, category, family]
    );
    return result.lastInsertRowId;
  }

  async linkNoteToFragrance(
    fragranceId: number,
    noteId: number,
    layer: string
  ): Promise<void> {
    await this.db.runAsync(
      `INSERT OR IGNORE INTO fragrance_notes (fragrance_id, note_id, layer) VALUES (?, ?, ?)`,
      [fragranceId, noteId, layer]
    );
  }
}
