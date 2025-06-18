// import 
import express, {json} from 'express';
import { check, validationResult } from 'express-validator';
import morgan from 'morgan';
import cors from 'cors';
import passport from 'passport';
import dayjs from 'dayjs';
import LocalStrategy from 'passport-local';
import session from 'express-session';
import { allCards, getRandomCards, getRandomCard, allGamesByUserId, gameById, addGame, getUserByUsername, addGameCard, getMiseryIndexByCardId, updateGame } from './db.mjs';

// init
const app = express();
const PORT = 3001;
const gameStartTimes = new Map(); // Map to keep track of round start times

// middleware
app.use(json());
app.use(express.static('public'));
app.use(morgan('dev'));
// set up e abilitazione di CORS
const corsOptions = {
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200,
  credentials: true, // permette l'invio di cookie e credenziali
}
//un applicazione web di default accetta richieste e risposte solo dallo stesso dominio
//usiamo cors per abilitare le cross origin request e permettere la comunicazione tra localhost:3001 e localhost:5173
app.use(cors(corsOptions));

passport.use(new LocalStrategy(async function verify(username, password, cb){
  const user = await getUserByUsername(username, password);
  if (!user) {
    return cb(null, false, { message: 'Incorrect username or password.' });
  }
  return cb(null, user);
}));

passport.serializeUser(function(user, cb) {
  cb(null, user);
}
);

passport.deserializeUser(function(user, cb) {
  cb(null, user);
}
);

app.use(session({
  secret: "shh! it's a secret",
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.authenticate('session'));

const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({error: 'Unauthorized'});
}

/* ROUTE */

// GET /api/cards
app.get('/api/cards', (req, res) => {
    allCards().then(cards => res.json(cards)).catch(() => res.status(500).end());
}
);
// GET /api/cards/random3Cards
app.get('/api/cards/random3Cards', (req, res) => {
  getRandomCards()
    .then((cards) => res.json(cards))
    .catch(() => res.status(500).end());
}
);

app.get('/api/cards/:idCard', (req, res) => {
    const idCard = req.params.idCard;
    const startTime = gameStartTimes.get(Number(idCard));
    if (!startTime) {
        return res.status(400).json({ error: "No start time found for game" });
    }
    const now = dayjs();
    const elapsedTime = now.diff(startTime, 'second');
    if (elapsedTime > 30) {
        return res.status(400).json({ error: "Time expired" });
    }
    getMiseryIndexByCardId(idCard)
        .then(miseryIndex => {
            if (miseryIndex === null) {
                return res.status(404).json({error: 'Card not found'});
            }
            res.json({ miseryIndex: miseryIndex.miseryIndex });
        }
        )
        .catch(() => res.status(500).end());
}
);




// GET /api/cards/random
app.post("/api/cards/random", (req, res) => {
  // Leggi la query string 'exclude', che conterrà gli ID separati da virgola
  let excludeIds = req.body.exclude || [];
  getRandomCard(excludeIds)
    .then(card => {
      if(card){
        card.miseryIndex = "?"; // set default miseryIndex to "?"
        gameStartTimes.set(card.idCard, dayjs());
      }
      res.json(card);
    })
    .catch(() => res.status(500).end());
});

// GET /api/games/user/:idUser
app.get('/api/games/user/:idUser',isLoggedIn, (req, res) => {
    const userId = req.params.idUser;
    allGamesByUserId(userId)
        .then(games => res.json(games))
        .catch(() => res.status(500).end());
}
);

// GET /api/games/:idGame
app.get('/api/games/:idGame', (req, res) => {
    const idGame = req.params.idGame;
    gameById(idGame)
        .then(game => res.json(game))
        .catch(() => res.status(500).end());
}
);

// Add a game
app.post('/api/games',isLoggedIn, [
    check('idUser').notEmpty(),
    check('dateTime').notEmpty()
  ], 
    async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({errors: errors.array()});
    }
  
    const newGame = req.body;

    // Check if the user is trying to add a game for their own user
    if (req.user.idUser !== newGame.idUser) {
      return res.status(403).json({error: 'You can only add games for your own user.'});
    }
  
    try {
        const id = await addGame(newGame);
        res.status(201).location(id).json({id}).end();
    } catch(e) {
      res.status(503).json({error: 'Impossible to create a new game.'});
    }
});

app.patch('/api/games/:idGame', isLoggedIn, [
  check('won').notEmpty(),
], async (req, res) => {
    const idGame = req.params.idGame;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const gameUpdate = req.body;

    // Check if the user is trying to update a game for their own user
    if (req.user.idUser !== gameUpdate.idUser) {
      return res
        .status(403)
        .json({ error: "You can only update games for your own user." });
    }

    try {
      console.log(`Updating game ${idGame} with won status: ${gameUpdate.won}`);
      await updateGame(idGame,gameUpdate.won);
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
  async (req, res) => {
    const idGame = req.params.idGame;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const newCard = req.body;
    if (req.user.idUser !== newCard.idUser) {
      return res
        .status(403)
        .json({ error: "You can only add cards for your own user." });
    }

    try {
      const id = await addGameCard(idGame,newCard);
      res.status(201).location(id).json({ id }).end();
    } catch (e) {
      console.error(`ERROR: ${e.message}`);
      res
        .status(503)
        .json({ error: "Impossible to create a new card for the game." });
    }
  }
);


app.post('/api/sessions', passport.authenticate('local'), function(req, res) {
    // Se l'autenticazione ha successo, restituisci le informazioni dell'utente
    return res.status(201).json(req.user);
}
);

app.get('/api/sessions/current', (req, res) => {
    // Controlla se l'utente è autenticato
    if (req.isAuthenticated()) {
        // Se sì, restituisci le informazioni dell'utente
        return res.status(200).json(req.user);
    } else {
        // Altrimenti, restituisci un errore 401 Unauthorized
        return res.status(401).json({error: 'Unauthorized'});
    }
}
);


// DELETE /api/sessions/current
app.delete('/api/sessions/current', (req, res) => {
    // Close the session and log out the user
    req.logout(() => {
      res.end();
    });
}
);


// far partire il server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}
);