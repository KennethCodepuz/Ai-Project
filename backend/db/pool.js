const { Pool } = require('pg');

module.exports = new Pool({
  user: 'postgres',
  password: 'luck',
  database: 'users',
  host: 'localhost',
  port: 5433,
})
