import sqlite from "sqlite3";
import crypto from "crypto";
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
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO Game (idUser, dateTime) VALUES (?, ?)`;
    db.run(query, [game.idUser, game.dateTime], function (err) {
      if (err) {
        console.error("Error during insertion:");
        console.error("Error during insertion:", err.message);
        reject(err);
      } else {
        console.log("Game inserted with ID:");
        resolve(this.lastID); // restituisce l'id appena creato
      }
    });
  });
}


// Insert a new game card
export function addGameCard(idGame,gameCard) {
  console.log("Adding game card:", gameCard);
  const query = `INSERT INTO GameCard (idGame, idCard, round, won) VALUES (?, ?, ?, ?)`;  
  db.run(query, [idGame, gameCard.idCard, gameCard.round, gameCard.won], function (err) {
    if (err) {
      return console.error("Error during insertion:", err.message);
    }
  }
  );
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
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      }
      resolve(row);
    });
  });
}

// Get 3 random cards
export function getRandomCards() {
  return new Promise((resolve, reject) => {
    let sql;
      sql = `SELECT * FROM Card ORDER BY RANDOM() LIMIT 3`;
    db.all(sql, [], (err, row) => {
      if (err) {
        reject(err);
      }
      resolve(row);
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

// Get user by username and password
export function getUserByUsername(username, password) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM User WHERE username=?";
    db.get(sql, [username], (err, row) => {
      if (err) {
        reject(err);
      }
      else if (row === undefined) {
        resolve(false); // User not found
      }
      else {
        const user = {
          idUser: row.idUser,
          username: row.username
        };
        // Hash the password
        crypto.scrypt(password, row.salt, 32, function(err, hashedPassword) {
          if (err) {
            reject(err);
          } else {
            if (!crypto.timingSafeEqual(Buffer.from(row.hash, 'hex'), hashedPassword)) {
              resolve(false); // Password does not match
            }
            else {
              resolve(user); // User found and password matches
            }
          }
        }
        );
      }
    });
  });
}



