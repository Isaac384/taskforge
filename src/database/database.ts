import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("taskforge.db");

export const initializeDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      created_at TEXT
    );
  `);
};