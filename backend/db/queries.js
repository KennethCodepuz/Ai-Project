const pool = require('./pool.js')

const createUser = async (username, password) => {
  const result = await pool.query('INSERT INTO users(username, password) VALUES($1, $2) RETURNING *', [username, password]);
  return result.rows;
}

const findUserByUsername = async (username) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE username ILIKE $1', [username]);
  return rows;
}

module.exports = {
  createUser,
  findUserByUsername
}