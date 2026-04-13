import * as SQLite from 'expo-sqlite';
import { CREATE_TABLES_SQL, DB_VERSION } from './schema';

let _db: SQLite.SQLiteDatabase | null = null;

export async function getDB(): Promise<SQLite.SQLiteDatabase> {
  if (_db) return _db;
  _db = await SQLite.openDatabaseAsync('sillage.db');
  await initDB(_db);
  return _db;
}

async function initDB(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');

  for (const sql of CREATE_TABLES_SQL) {
    await db.execAsync(sql);
  }

  const row = await db.getFirstAsync<{ version: number }>(
    'SELECT version FROM db_version LIMIT 1'
  );
  if (!row) {
    await db.runAsync('INSERT INTO db_version (version) VALUES (?)', [DB_VERSION]);
  }
}

export async function closeDB(): Promise<void> {
  if (_db) {
    await _db.closeAsync();
    _db = null;
  }
}

export async function resetDB(): Promise<void> {
  await closeDB();
  _db = await SQLite.openDatabaseAsync('sillage.db');
  await _db.execAsync('DROP TABLE IF EXISTS fragrance_notes');
  await _db.execAsync('DROP TABLE IF EXISTS notes');
  await _db.execAsync('DROP TABLE IF EXISTS user_saves');
  await _db.execAsync('DROP TABLE IF EXISTS quiz_sessions');
  await _db.execAsync('DROP TABLE IF EXISTS fragrances');
  await _db.execAsync('DROP TABLE IF EXISTS db_version');
  await initDB(_db);
}
