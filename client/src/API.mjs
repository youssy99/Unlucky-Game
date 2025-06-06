import { Card, Game } from "./components/index.mjs";
const SERVER_URL = 'http://localhost:3001';

const getRandomCards = async () => {
  const response = await fetch(`${SERVER_URL}/api/cards/random3Cards`);
  if (response.ok) {
    const cardsJson = await response.json();
    return cardsJson.map(
      (card) =>
        new Card(
          card.idCard,
          card.text,
          SERVER_URL + card.imageUrl,
          card.miseryIndex
        )
    );
  }
  throw new Error("Internal server error");
};

const getRandomCard = async (excludedIds = []) => {
  const response = await fetch(`${SERVER_URL}/api/cards/random`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      exclude: excludedIds,
    }),
  });
  if (response.ok) {
    const cardJson = await response.json();
    return new Card(
      cardJson.idCard,
      cardJson.text,
      SERVER_URL + cardJson.imageUrl,
      cardJson.miseryIndex
    );
  }
  throw new Error("Internal server error");
};


const getGamesByUserId = async (userId) => {
    const response = await fetch(`${SERVER_URL}/api/games/user/${userId}`);
    if (response.ok) {
        const gameJson = await response.json();
        return gameJson.map(game => new Game(game.id, game.idUser, game.dateTime, game.cards));
    }
    throw new Error("Internal server error");
}

const API = {
    getRandomCards,
    getRandomCard,
    getGamesByUserId
};
export default API;