import { getDb } from '../database/db';
import type { Application } from '../data';

export async function insertApplication(application: Application): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.runAsync(
      `INSERT OR IGNORE INTO applications
       (id, casting_id, talent_id, status, applied_at, payload)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        application.id,
        application.castingCallId,
        application.talentId,
        application.status,
        application.appliedAt,
        JSON.stringify(application),
      ]
    );
  } catch (error) {
    console.warn('Failed to save application:', error);
  }
}

export async function updateApplicationStatus(
  id: string,
  status: Application['status']
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    const row = await db.getFirstAsync<{ payload: string }>(
      'SELECT payload FROM applications WHERE id = ?',
      [id]
    );
    if (!row) return;
    const application = JSON.parse(row.payload) as Application;
    application.status = status;
    application.updatedAt = new Date().toISOString();
    await db.runAsync(
      'UPDATE applications SET status = ?, payload = ? WHERE id = ?',
      [status, JSON.stringify(application), id]
    );
  } catch (error) {
    console.warn('Failed to update application:', error);
  }
}

export async function listApplications(): Promise<Application[]> {
  const db = await getDb();
  if (!db) return [];
  try {
    const rows = await db.getAllAsync<{ payload: string }>(
      'SELECT payload FROM applications ORDER BY applied_at DESC'
    );
    return rows.map(row => JSON.parse(row.payload) as Application);
  } catch (error) {
    console.warn('Failed to load applications:', error);
    return [];
  }
}
