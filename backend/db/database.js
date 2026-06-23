const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'dishes.db');

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS dishes (
    dishId   INTEGER PRIMARY KEY AUTOINCREMENT,
    dishName TEXT    NOT NULL,
    imageUrl TEXT    NOT NULL,
    isPublished INTEGER NOT NULL DEFAULT 1
  )
`);

module.exports = db;
