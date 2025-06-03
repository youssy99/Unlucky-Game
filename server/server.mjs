// import 
import express, {json} from 'express';
import { check, validationResult } from 'express-validator';
import morgan from 'morgan';
import { allCards, getRandomCards, allGamesByUserId, gameById, addGame } from './db.mjs';

// init
const app = express();
const PORT = 3001;

// middleware
app.use(json());
app.use(morgan('dev'));

/* ROUTE */

// GET /api/cards
app.get('/api/cards', (req, res) => {
    allCards().then(cards => res.json(cards)).catch(() => res.status(500).end());
}
);


// GET /api/cards/random
app.get('/api/cards/random', (req, res) => {
    getRandomCards()
        .then(cards => res.json(cards))
        .catch(() => res.status(500).end());
}
);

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