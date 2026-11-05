require('dotenv').config();
const { Pool } = require('pg');

// подключаемся к бд
const pool = new Pool();

module.exports = pool;
