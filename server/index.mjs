// import
import express, { json } from "express";
import { check, validationResult } from "express-validator";
import morgan from "morgan";
import cors from "cors";
import passport from "passport";
import dayjs from "dayjs";
import LocalStrategy from "passport-local";
import session from "express-session";
import {
  getRandomCards,
  getRandomCard,
  allGamesByUserId,
  getGameById,
  addGame,
  getUserByUsername,
  addGameCard,
  getMiseryIndexByCardId,
  updateGame,
} from "./db.mjs";

// init
const app = express();
const PORT = process.env.PORT || 3001;

// middleware
app.use(json());
app.use(express.static("public"));
app.use(morgan("dev"));
// set up CORS options
const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  optionsSuccessStatus: 200,
  credentials: true, // permette l'invio di cookie e credenziali
};
//un applicazione web di default accetta richieste e risposte solo dallo stesso dominio
//usiamo cors per abilitare le cross origin request e permettere la comunicazione tra localhost:3001 e localhost:5173
app.use(cors(corsOptions));

passport.use(
  new LocalStrategy(async function verify(username, password, cb) {
    const user = await getUserByUsername(username, password);
    if (!user) {
      return cb(null, false, { message: "Incorrect username or password." });
    }
    return cb(null, user);
  })
);

passport.serializeUser(function (user, cb) {
  cb(null, user);
});

passport.deserializeUser(function (user, cb) {
  cb(null, user);
});

app.use(
  session({
    secret: process.env.SESSION_SECRET || "shh! it's a secret",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.authenticate("session"));

const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: "Unauthorized" });
};

/* ROUTE */




// GET /api/cards/random3Cards
app.get("/api/cards/random3Cards", (req, res) => {
  getRandomCards()
    .then((cards) => res.json(cards))
    .catch(() => res.status(500).end());
});

// POST /api/cards/random
app.post("/api/cards/random", (req, res) => {
  let excludeIds = req.body.exclude || [];
  getRandomCard(excludeIds)
    .then((card) => {
      if (card) {
        card.miseryIndex = "?"; // set default miseryIndex to "?"
        if (!req.session.cardTimers) {
          req.session.cardTimers = {};
        }
        req.session.cardTimers[card.idCard] = dayjs().toISOString();
      }
      res.json(card);
    })
    .catch(() => res.status(500).end());
});


// GET /api/cards/:idCard
app.get("/api/cards/:idCard", (req, res) => {
  const idCard = Number(req.params.idCard);
  const startTimeIso = req.session.cardTimers?.[idCard];
  if (!startTimeIso) {
    return res.status(400).json({ error: "No start time found for game" });
  }
  const now = dayjs();
  const elapsedTime = now.diff(dayjs(startTimeIso), "second");
  if (elapsedTime > 30) {
    delete req.session.cardTimers[idCard];
    return res.status(400).json({ error: "Time expired" });
  }
  getMiseryIndexByCardId(idCard)
    .then((miseryIndex) => {
      if (miseryIndex === null) {
        return res.status(404).json({ error: "Card not found" });
      }
      delete req.session.cardTimers[idCard]; // remove the start time after fetching misery index
      res.json({ miseryIndex: miseryIndex.miseryIndex });
    })
    .catch(() => res.status(500).end());
});



// GET /api/games/user/:idUser
app.get("/api/games/user/:idUser", isLoggedIn, (req, res) => {
  const userId = Number(req.params.idUser);
  if (userId !== req.user.idUser) {
    return res
      .status(403)
      .json({ error: "You can only view your own games." });
  }
  allGamesByUserId(userId)
    .then((games) => res.json(games))
    .catch(() => res.status(500).end());
});


// Add a game
app.post(
  "/api/games",
  isLoggedIn,
  [check("idUser").notEmpty(), check("dateTime").notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const newGame = req.body;

    // Check if the user is trying to add a game for their own user
    if (req.user.idUser !== newGame.idUser) {
      return res
        .status(403)
        .json({ error: "You can only add games for your own user." });
    }

    try {
      const id = await addGame(newGame);
      res.status(201).location(id).json({ id }).end();
    } catch (e) {
      res.status(503).json({ error: "Impossible to create a new game." });
    }
  }
);

app.patch(
  "/api/games/:idGame",
  isLoggedIn,
  [check("won").isInt({ min: 0, max: 1 })],
  async (req, res) => {
    const idGame = Number(req.params.idGame);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const gameUpdate = req.body;

    try {
      const game = await getGameById(idGame);
      if (!game) {
        return res.status(404).json({ error: "Game not found." });
      }
      if (game.idUser !== req.user.idUser) {
        return res
          .status(403)
          .json({ error: "You can only update games for your own user." });
      }

      await updateGame(idGame, gameUpdate.won);
      res.status(204).end();
    } catch (e) {
      console.error(`ERROR: ${e.message}`);
      res.status(503).json({ error: "Impossible to update the game." });
    }
  }
);

app.post(
  "/api/games/:idGame/cards",
  isLoggedIn,
  [
    check("idCard").isInt({ min: 1 }),
    check("round").isInt({ min: 1 }),
    check("won").isInt({ min: 0, max: 1 }),
  ],
  async (req, res) => {
    const idGame = Number(req.params.idGame);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const newCard = req.body;
    try {
      const game = await getGameById(idGame);
      if (!game) {
        return res.status(404).json({ error: "Game not found." });
      }
      if (game.idUser !== req.user.idUser) {
        return res
          .status(403)
          .json({ error: "You can only add cards for your own user." });
      }

      const id = await addGameCard(idGame, newCard);
      res.status(201).location(String(id)).json({ id }).end();
    } catch (e) {
      console.error(`ERROR: ${e.message}`);
      res
        .status(503)
        .json({ error: "Impossible to create a new card for the game." });
    }
  }
);

app.post("/api/sessions", passport.authenticate("local"), function (req, res) {
  // Se l'autenticazione ha successo, restituisci le informazioni dell'utente
  return res.status(201).json(req.user);
});

app.get("/api/sessions/current", (req, res) => {
  // Controlla se l'utente è autenticato
  if (req.isAuthenticated()) {
    // Se sì, restituisci le informazioni dell'utente
    return res.status(200).json(req.user);
  } else {
    // Altrimenti, restituisci un errore 401 Unauthorized
    return res.status(401).json({ error: "Unauthorized" });
  }
});

// DELETE /api/sessions/current
app.delete("/api/sessions/current", (req, res) => {
  // Close the session and log out the user
  req.logout(() => {
    res.end();
  });
});

// far partire il server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
