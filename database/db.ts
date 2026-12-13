import * as SQLite from 'expo-sqlite';
import { SCHEMA_STATEMENTS } from './schema';
import { seedIfEmpty } from './seed';

let dbPromise: Promise<SQLite.SQLiteDatabase | null> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase | null> {
  if (!dbPromise) {
    dbPromise = (async () => {
      try {
        const db = await SQLite.openDatabaseAsync('starcast.db');
        for (const statement of SCHEMA_STATEMENTS) {
          await db.execAsync(statement);
        }
        const userColumns = await db.getAllAsync<{ name: string }>(
          'PRAGMA table_info(users)'
        );
        if (!userColumns.some(column => column.name === 'payload')) {
          await db.execAsync('ALTER TABLE users ADD COLUMN payload TEXT');
        }
        await seedIfEmpty(db);
        return db;
      } catch (error) {
        console.warn('SQLite unavailable, using local state only:', error);
        return null;
      }
    })();
  }
  return dbPromise;
}
