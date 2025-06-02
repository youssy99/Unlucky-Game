import sqlite from "sqlite3";
const db = new sqlite.Database(
  "db.sqlite", // DB filename
  (err) => {
    if (err) {
      console.error("Error during DB connection: ", err.message);
      throw err;
    }
  }
);

// Insert a new game
export function addGame(game) {
  const query = `INSERT INTO Game (idUser, dateTime) VALUES (?, ?)`;
  db.run(query, [game.idUser, game.dateTime], function (err) {
    if (err) {
      return console.error("Error during insertion:", err.message);
    }
    console.log(`Game inserted correctly with ID: ${this.lastID}`);
  });
}

// Get all cards
export function allCards() {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM Card";
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}

// Get all games
export function allGames() {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM Game";
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}

// Get a game by ID
export function gameById(id) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM GameCard WHERE ID=?";
    db.all(sql, [id], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}



// Get 3 random cards
export function getRandomCards() {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM Card ORDER BY RANDOM() LIMIT 3";
    db.get(sql, [], (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });
}

