export const DB_VERSION = 1;

export const CREATE_TABLES_SQL: string[] = [
  `CREATE TABLE IF NOT EXISTS db_version (
    version INTEGER NOT NULL
  )`,

  `CREATE TABLE IF NOT EXISTS fragrances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT '',
    year INTEGER,
    gender_lean TEXT NOT NULL DEFAULT 'unisex',
    season TEXT NOT NULL DEFAULT 'all',
    occasion TEXT NOT NULL DEFAULT 'all',
    longevity REAL NOT NULL DEFAULT 5,
    sillage_rating REAL NOT NULL DEFAULT 5,
    price_tier TEXT NOT NULL DEFAULT 'mid',
    image_url TEXT NOT NULL DEFAULT '',
    fragrantica_url TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    rating_value REAL NOT NULL DEFAULT 0,
    rating_count INTEGER NOT NULL DEFAULT 0,
    accord1 TEXT NOT NULL DEFAULT '',
    accord2 TEXT NOT NULL DEFAULT '',
    accord3 TEXT NOT NULL DEFAULT '',
    accord4 TEXT NOT NULL DEFAULT '',
    accord5 TEXT NOT NULL DEFAULT ''
  )`,

  `CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL DEFAULT 'middle',
    family TEXT NOT NULL DEFAULT 'unknown'
  )`,

  `CREATE TABLE IF NOT EXISTS fragrance_notes (
    fragrance_id INTEGER NOT NULL,
    note_id INTEGER NOT NULL,
    layer TEXT NOT NULL DEFAULT 'middle',
    PRIMARY KEY (fragrance_id, note_id),
    FOREIGN KEY (fragrance_id) REFERENCES fragrances(id),
    FOREIGN KEY (note_id) REFERENCES notes(id)
  )`,

  `CREATE TABLE IF NOT EXISTS quiz_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    answers_json TEXT NOT NULL DEFAULT '{}',
    result_id INTEGER
  )`,

  `CREATE TABLE IF NOT EXISTS user_saves (
    fragrance_id INTEGER NOT NULL PRIMARY KEY,
    saved_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (fragrance_id) REFERENCES fragrances(id)
  )`,
];
