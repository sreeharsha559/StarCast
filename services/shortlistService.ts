import { getDb } from '../database/db';

export interface ShortlistRow {
  recruiter_id: string;
  talent_id: string;
}

export async function addToShortlist(
  recruiterId: string,
  talentId: string
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.runAsync(
      `INSERT OR IGNORE INTO shortlists (id, recruiter_id, talent_id, created_at)
       VALUES (?, ?, ?, ?)`,
      [`sl_${recruiterId}_${talentId}`, recruiterId, talentId, new Date().toISOString()]
    );
  } catch (error) {
    console.warn('Failed to add to shortlist:', error);
  }
}

export async function removeFromShortlist(
  recruiterId: string,
  talentId: string
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.runAsync(
      'DELETE FROM shortlists WHERE recruiter_id = ? AND talent_id = ?',
      [recruiterId, talentId]
    );
  } catch (error) {
    console.warn('Failed to remove from shortlist:', error);
  }
}

export async function listShortlists(): Promise<ShortlistRow[]> {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.getAllAsync<ShortlistRow>(
      'SELECT recruiter_id, talent_id FROM shortlists'
    );
  } catch (error) {
    console.warn('Failed to load shortlists:', error);
    return [];
  }
}
