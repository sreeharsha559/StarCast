import { getDb } from '../database/db';
import type { Talent, Recruiter } from '../data';

export interface UserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  location: string | null;
  bio: string | null;
  skills: string | null;
  payload: string | null;
}

function profileFields(user: Talent | Recruiter) {
  const bio = user.role === 'talent' ? user.bio : user.companyDescription;
  const skills =
    user.role === 'talent'
      ? JSON.stringify(user.skills)
      : JSON.stringify([user.professionalRole]);
  return { bio, skills };
}

export async function upsertUser(user: Talent | Recruiter): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    const { bio, skills } = profileFields(user);
    await db.runAsync(
      `INSERT INTO users (id, name, email, role, location, bio, skills, payload)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         email = excluded.email,
         role = excluded.role,
         location = excluded.location,
         bio = excluded.bio,
         skills = excluded.skills,
         payload = excluded.payload`,
      [
        user.id,
        user.name,
        user.email,
        user.role.toUpperCase(),
        user.location,
        bio,
        skills,
        JSON.stringify(user),
      ]
    );
  } catch (error) {
    console.warn('Failed to save user:', error);
  }
}

export async function listUsers(): Promise<UserRow[]> {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.getAllAsync<UserRow>(
      'SELECT id, name, email, role, location, bio, skills, payload FROM users'
    );
  } catch (error) {
    console.warn('Failed to load users:', error);
    return [];
  }
}
