// import 
import express, {json} from 'express';
import { check, validationResult } from 'express-validator';
import morgan from 'morgan';
import cors from 'cors';
import { allCards, getRandomCards, getRandomCard, allGamesByUserId, gameById, addGame } from './db.mjs';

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
  optionsSuccessStatus: 200
}
//un applicazione web di default accetta richieste e risposte solo dallo stesso dominio
//usiamo cors per abilitare le cross origin request e permettere la comunicazione tra localhost:3001 e localhost:5173
app.use(cors(corsOptions));


/* ROUTE */

// GET /api/cards
app.get('/api/cards', (req, res) => {
    allCards().then(cards => res.json(cards)).catch(() => res.status(500).end());
}
);


// GET /api/cards/random3Cards
app.get('/api/cards/random3Cards', (req, res) => {
    getRandomCards()
        .then(cards => res.json(cards))
        .catch(() => res.status(500).end());
}
);

// GET /api/cards/random
app.get("/api/cards/random", (req, res) => {
  // Leggi la query string 'exclude', che conterrà gli ID separati da virgola
  let excludeIds = [];
  if (req.query.exclude) {
    excludeIds = req.query.exclude
      .split(",")
      .map((id) => parseInt(id, 10))
      .filter((id) => !isNaN(id));
  }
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

// far partire il server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}
);