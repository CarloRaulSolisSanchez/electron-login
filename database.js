const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./users.db');

// Crear tabla
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      password TEXT
    )
  `);

  // Usuario de prueba
  db.run(`
    INSERT INTO users (username, password)
    VALUES ('carlo', '1234')
  `);

  db.run(`
    INSERT INTO users (username, password)
    VALUES ('carlos', '1234')
  `);

});

module.exports = db;
