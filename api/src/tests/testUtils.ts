import pool from '../db.js'

export async function setupTestDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      first_name VARCHAR(255),
      last_name VARCHAR(255),
      street VARCHAR(255),
      city VARCHAR(255),
      state VARCHAR(255),
      zip VARCHAR(20)
    )
  `)
}

export async function clearTestDB() {
  await pool.query('DELETE FROM contacts')
}

export async function closeTestDB() {
  await pool.end()
}