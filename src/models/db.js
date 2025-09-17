const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
});

async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

async function find(table, id, columns = ['*']) {
  const cols = Array.isArray(columns) ? columns.join(', ') : columns;
  const rows = await query(`SELECT ${cols} FROM \`${table}\` WHERE id = ?`, [id]);
  return rows[0] || null;
}

async function all(table, columns = ['*']) {
  const cols = Array.isArray(columns) ? columns.join(', ') : columns;
  return query(`SELECT ${cols} FROM \`${table}\``);
}

class Model {
  constructor(attributes = {}) {
    this.attributes = { ...attributes };
  }
  set(key, value) {
    this.attributes[key] = value;
  }
  get(key) {
    if (key in this.attributes) return this.attributes[key];
    throw new Error('Key no exists.');
  }
}

module.exports = { pool, query, find, all, Model };

