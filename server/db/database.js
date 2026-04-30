import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'knowyourvote.db');

let db = null;

export async function getDb() {
  if (db) return db;

  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT DEFAULT '',
      age INTEGER,
      state TEXT,
      registration_status TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS journey_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      step_id TEXT,
      completed INTEGER DEFAULT 0,
      completed_at DATETIME,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS simulation_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      completed INTEGER DEFAULT 0,
      party_voted TEXT,
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS polling_booths (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      booth_number TEXT,
      address TEXT,
      city TEXT,
      state TEXT,
      latitude REAL,
      longitude REAL,
      constituency TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS election_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      party_name TEXT,
      party_short TEXT,
      party_color TEXT,
      seats_won INTEGER,
      total_votes INTEGER,
      vote_share REAL,
      alliance TEXT,
      level TEXT DEFAULT 'national',
      state TEXT DEFAULT '',
      constituency TEXT DEFAULT ''
    )
  `);

  saveDb();
  return db;
}

export function saveDb() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}
