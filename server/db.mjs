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

// Get 1 random card
export function getRandomCard(excludeIds = []) {
  return new Promise((resolve, reject) => {
    let sql;
    let params = [];
    if (excludeIds.length > 0) {
      const placeholders = excludeIds.map(() => "?").join(",");
      sql = `SELECT * FROM Card WHERE idCard NOT IN (${placeholders}) ORDER BY RANDOM() LIMIT 1`;
      params = excludeIds;
    } else {
      sql = `SELECT * FROM Card ORDER BY RANDOM() LIMIT 1`;
    }
    db.get(sql, params, (err, rows) => {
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
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
        return;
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

// Get all games by user ID
export function allGamesByUserId(userId) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM Game WHERE idUser=?";
    db.all(sql, [userId], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}

// Get a game by ID
export function gameById(gameId) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM GameCard WHERE idGame=?";
    db.all(sql, [gameId], (err, rows) => {
      if (err) {
        reject(err);
      }
      resolve(rows);
    });
  });
}


