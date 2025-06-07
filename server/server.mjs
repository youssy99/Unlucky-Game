// import 
import express, {json} from 'express';
import { check, validationResult } from 'express-validator';
import morgan from 'morgan';
import cors from 'cors';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import session from 'express-session';
import { allCards, getRandomCards, getRandomCard, allGamesByUserId, gameById, addGame, getUserByUsername } from './db.mjs';

// init
const app = express();
const PORT = 3001;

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

// GET /api/cards/random
app.post("/api/cards/random", (req, res) => {
  // Leggi la query string 'exclude', che conterrà gli ID separati da virgola
  let excludeIds = req.body.exclude || [];
  getRandomCard(excludeIds)
    .then(card => res.json(card))
    .catch(() => res.status(500).end());
});

// GET /api/games/user/:idUser
app.get('/api/games/user/:idUser', (req, res) => {
    const userId = req.params.userId;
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
app.post('/api/games', [
    check('idUser').notEmpty(),
    check('dateTime').notEmpty()
  ], 
    async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({errors: errors.array()});
    }
  
    const newGame = req.body;
  
    try {
        const id = await addGame(newGame);
        res.status(201).location(id).json({id}).end();
    } catch(e) {
      console.error(`ERROR: ${e.message}`);
      res.status(503).json({error: 'Impossible to create a new game.'});
    }
});


app.post('/api/sessions', passport.authenticate('local'), function(req, res) {
    // Se l'autenticazione ha successo, restituisci le informazioni dell'utente
    return res.status(201).json(req.user);
}
);


// far partire il server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}
);