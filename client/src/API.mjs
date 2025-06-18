import { Card } from "./components/index.mjs";
import dayjs from "dayjs";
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
    const response = await fetch(`${SERVER_URL}/api/games/user/${userId}`, {
        method: "GET",
        credentials: 'include',
    });
    if (response.ok) {
        const gameJson = await response.json();
        return gameJson;
    }
    throw new Error("Internal server error");
}

const updateGame = async (gameId,userId, wonStatus) => {
  const response = await fetch(`${SERVER_URL}/api/games/${gameId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({idUser: userId ,won: wonStatus }),
    credentials: 'include',
  });
  if (response.ok) {
    return true;
  } else if (response.status === 422) {
    return response.message;
  } else {
    const err = await response.json();
    throw new Error(err.message || "Unknown error");
  }
}

const createGame = async (userId) => {
  const now = dayjs().format("YYYY-MM-DDTHH:mm:ss");
  try {
    const response = await fetch(`${SERVER_URL}/api/games`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ idUser: userId, dateTime: now , won: 0}),
        credentials: 'include',
    });
    if (response.ok) {
      const game = await response.json();
      return game.id;
    } else if (response.status === 422) {
      return response.message;
    } else {
      const err = await response.json();
      throw new Error(err.message || "Unknown error");
    }
  } catch (error) {
    throw new Error("Failed to create game");
  }
}

const addGameCard = async (gameId, userId, cardId, roundCard, wonStatus) => {
    const response = await fetch(`${SERVER_URL}/api/games/${gameId}/cards`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ idCard: cardId, idUser: userId, round: roundCard, won: wonStatus }),
        credentials: 'include',
    });
    if (response.ok) {
      return true;
    } else if (response.status === 422) {
      return response.message;
    } else {
      const err = await response.json();
      throw new Error(err.message || "Unknown error");
    }
}

const getMiseryIndexByCardId = async (cardId) => {
    const response = await fetch(`${SERVER_URL}/api/cards/${cardId}`);
    if (response.ok) {
      const miseryIndex = await response.json();
      return miseryIndex;
    }
    throw new Error("Internal server error");
}


const login = async (credentials) => {
    const response = await fetch(`${SERVER_URL}/api/sessions`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(credentials),
    });

    if (response.ok) {
      const user = await response.json();
      return user;
    }else{
      const errorDetails = await response.text();
      throw errorDetails;
    }
}

const getUserInfo = async () => {
  try {
    const response = await fetch(`${SERVER_URL}/api/sessions/current`, {
      credentials: "include",
    });

    if (response.ok) {
      const user = await response.json();
      return user;
    } else if (response.status === 401) {
      return response.message;
    } else {
      const err = await response.json();
      throw new Error(err.message || "Unknown error");
    }
  } catch (error) {
    throw new Error("Failed to parse user information");
  }
};

const logout = async () => {
    const response = await fetch(`${SERVER_URL}/api/sessions/current`, {
        method: "DELETE",
        credentials: 'include',
    });
    if (response.ok) {
      return null;
    }
}

const API = {
    getRandomCards,
    getRandomCard,
    getMiseryIndexByCardId,
    getGamesByUserId,
    updateGame,
    login,
    getUserInfo,
    logout,
    createGame,
    addGameCard
};
export default API;