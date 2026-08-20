import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const dataDir = path.join(__dirname, 'data')
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const dbPath = path.join(dataDir, 'ustms.db')
const db = new DatabaseSync(dbPath)

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)

export const findUserByEmail = (email) => {
  const stmt = db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)')
  return stmt.get(email.trim())
}

export const findUserById = (id) => {
  const stmt = db.prepare('SELECT id, full_name, email, role, created_at FROM users WHERE id = ?')
  return stmt.get(id)
}

export const createUser = ({ fullName, email, role, passwordHash, salt }) => {
  const stmt = db.prepare(`
    INSERT INTO users (full_name, email, role, password_hash, salt)
    VALUES (?, ?, ?, ?, ?)
  `)
  const result = stmt.run(fullName.trim(), email.trim().toLowerCase(), role, passwordHash, salt)
  return findUserById(Number(result.lastInsertRowid))
}

export const updateUserPassword = (email, passwordHash, salt) => {
  const stmt = db.prepare(`
    UPDATE users
    SET password_hash = ?, salt = ?
    WHERE LOWER(email) = LOWER(?)
  `)
  const result = stmt.run(passwordHash, salt, email.trim())
  return result.changes > 0
}

export const getAllUsers = () => {
  const stmt = db.prepare('SELECT id, full_name, email, role, created_at FROM users ORDER BY id DESC')
  return stmt.all()
}

export default db
