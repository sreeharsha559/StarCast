export const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK(role IN ('TALENT', 'RECRUITER')),
    location TEXT,
    bio TEXT,
    skills TEXT,
    payload TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS casting_calls (
    id TEXT PRIMARY KEY,
    recruiter_id TEXT NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT,
    description TEXT,
    created_at TEXT NOT NULL,
    payload TEXT NOT NULL,
    FOREIGN KEY (recruiter_id) REFERENCES users(id)
  )`,
  `CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    casting_id TEXT NOT NULL,
    talent_id TEXT NOT NULL,
    status TEXT NOT NULL,
    applied_at TEXT NOT NULL,
    payload TEXT NOT NULL,
    FOREIGN KEY (casting_id) REFERENCES casting_calls(id),
    FOREIGN KEY (talent_id) REFERENCES users(id),
    UNIQUE(casting_id, talent_id)
  )`,
  `CREATE TABLE IF NOT EXISTS shortlists (
    id TEXT PRIMARY KEY,
    recruiter_id TEXT NOT NULL,
    talent_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(recruiter_id, talent_id),
    FOREIGN KEY (recruiter_id) REFERENCES users(id),
    FOREIGN KEY (talent_id) REFERENCES users(id)
  )`,
];
