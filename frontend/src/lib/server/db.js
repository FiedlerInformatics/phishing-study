import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import schema from './schema.sql?raw';   // Vite lädt die Datei als String

mkdirSync('data', { recursive: true });
export const db = new Database('data/study.db');
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(schema);

// Bestehende DBs (vor dem Counterbalancing) bekommen die Spalte taskOrder nachträglich.
// Alte Teilnehmer behalten NULL: bei ihnen kam stressless immer zuerst.
const hasTaskOrder = db.prepare('PRAGMA table_info(PARTICIPANT)').all().some((c) => c.name === 'taskOrder');
if (!hasTaskOrder) {
  db.exec(`ALTER TABLE PARTICIPANT ADD COLUMN taskOrder TEXT
           CHECK (taskOrder IN ('stressless-first', 'stress-first'))`);
}
