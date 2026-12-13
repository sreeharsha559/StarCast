import { getDb } from '../database/db';
import type { CastingCall } from '../data';

export async function upsertCastingCall(casting: CastingCall): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.runAsync(
      `INSERT INTO casting_calls
       (id, recruiter_id, title, category, location, description, created_at, payload)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         recruiter_id = excluded.recruiter_id,
         title = excluded.title,
         category = excluded.category,
         location = excluded.location,
         description = excluded.description,
         created_at = excluded.created_at,
         payload = excluded.payload`,
      [
        casting.id,
        casting.recruiterId,
        casting.projectName || casting.roleTitle,
        casting.requiredCategory,
        casting.location,
        casting.description,
        casting.createdAt,
        JSON.stringify(casting),
      ]
    );
  } catch (error) {
    console.warn('Failed to save casting call:', error);
  }
}

export async function deleteCastingCall(id: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.runAsync('DELETE FROM casting_calls WHERE id = ?', [id]);
  } catch (error) {
    console.warn('Failed to delete casting call:', error);
  }
}

export async function listCastingCalls(): Promise<CastingCall[]> {
  const db = await getDb();
  if (!db) return [];
  try {
    const rows = await db.getAllAsync<{ payload: string }>(
      'SELECT payload FROM casting_calls ORDER BY created_at DESC'
    );
    return rows.map(row => JSON.parse(row.payload) as CastingCall);
  } catch (error) {
    console.warn('Failed to load casting calls:', error);
    return [];
  }
}
