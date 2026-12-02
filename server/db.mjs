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
    const query = `INSERT INTO Game (idUser, dateTime, wonGame) VALUES (?, ?, ?)`;
    db.run(query, [game.idUser, game.dateTime, game.won], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve(this.lastID); // returns the ID of the newly inserted game
      }
    });
  });
}


// Insert a new game card
export function addGameCard(idGame, gameCard) {
  return new Promise((resolve, reject) => {
    const query = `INSERT OR IGNORE INTO GameCard (idGame, idCard, round, won) VALUES (?, ?, ?, ?)`;
    db.run(
      query,
      [idGame, gameCard.idCard, gameCard.round, gameCard.won],
      function (err) {
        if (err) {
          console.error("Error during insertion:", err.message);
          reject(err);
        } else {
          resolve(this.lastID);
        }
      }
    );
  });
}

// Get game metadata by ID
export function getGameById(gameId) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM Game WHERE idGame = ?";
    db.get(sql, [gameId], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row || null);
      }
    });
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

// Get a random card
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


// Get all games by user ID
export function allGamesByUserId(userId) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT G.idGame, G.wonGame, GC.round, GC.won, C.text FROM Game G JOIN GameCard GC ON G.idGame = GC.idGame JOIN Card C ON GC.idCard = C.idCard WHERE G.idUser = ? ORDER BY G.dateTime, GC.round";
    db.all(sql, [userId], (err, rows) => {
      if (err) {
        console.error("Errore SQL:", err.message);
        reject(err);
      }
      resolve(rows);
    });
  });
}

export function updateGame(gameId, wonStatus) {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE Game SET wonGame = ? WHERE idGame = ?";
    db.run(sql, [wonStatus, gameId], function (err) {
      if (err) {
        console.error("Errore SQL:", err.message);
        reject(err);
      } else {
        resolve(this.changes); // return the number of rows changed
      }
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

// Get misery index by card ID
export function getMiseryIndexByCardId(cardId) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT miseryIndex FROM Card WHERE idCard=?";
    db.get(sql, [cardId], (err, row) => {
      if (err) {
        reject(err);
      } else if (row === undefined) {
        resolve(null); // Card not found
      } else {
        resolve(row);
      }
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



