import * as SQLite from 'expo-sqlite';
import { mockTalents, mockRecruiters, mockCastingCalls } from '../data/mockData';
import type { Talent, Recruiter, CastingCall } from '../data';

const DEMO_TALENT_COUNT = 8;
const DEMO_RECRUITER_COUNT = 2;
const DEMO_CASTING_COUNT = 5;

function userParams(user: Talent | Recruiter) {
  const bio = user.role === 'talent' ? user.bio : user.companyDescription;
  const skills =
    user.role === 'talent'
      ? JSON.stringify(user.skills)
      : JSON.stringify([user.professionalRole]);
  return [
    user.id,
    user.name,
    user.email,
    user.role.toUpperCase(),
    user.location,
    bio,
    skills,
  ];
}

function castingParams(casting: CastingCall) {
  return [
    casting.id,
    casting.recruiterId,
    casting.projectName || casting.roleTitle,
    casting.requiredCategory,
    casting.location,
    casting.description,
    casting.createdAt,
    JSON.stringify(casting),
  ];
}

export async function seedIfEmpty(db: SQLite.SQLiteDatabase): Promise<void> {
  try {
    const usersRow = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM users'
    );
    if (!usersRow || usersRow.count === 0) {
      const users = [
        ...mockRecruiters.slice(0, DEMO_RECRUITER_COUNT),
        ...mockTalents.slice(0, DEMO_TALENT_COUNT),
      ];
      for (const user of users) {
        await db.runAsync(
          `INSERT OR IGNORE INTO users (id, name, email, role, location, bio, skills)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          userParams(user)
        );
      }
    }

    const castingRow = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM casting_calls'
    );
    if (!castingRow || castingRow.count === 0) {
      for (const casting of mockCastingCalls.slice(0, DEMO_CASTING_COUNT)) {
        await db.runAsync(
          `INSERT OR IGNORE INTO casting_calls
           (id, recruiter_id, title, category, location, description, created_at, payload)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          castingParams(casting)
        );
      }
    }
  } catch (error) {
    console.warn('SQLite seed failed:', error);
  }
}
