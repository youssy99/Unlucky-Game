import React, { use, useEffect, useState } from 'react';
import { Button, Stack, Alert } from 'react-bootstrap';
import StuffCard from './StuffCard';
import API from '../API.mjs';
import { Card } from './index.mjs'; // Assuming Card is exported from index.mjs
import HeaderComponent from './HeaderComponent';
import Timer from './Timer';
import RestrictedIcon from "../assets/restricted.png"; // Assuming you have a local image for the learn icon
// GameContent.jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

function GameContent (props){
  const [cards, setCards] = useState([]);
  const [card, setCard] = useState(null);
  const [guessCard, setGuessCard] = useState(null);
  const [usedCards, setUsedCards]= useState([]);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [invalidGame, setInvalidGame] = useState(false);
  const [won, setWon] = useState(false);
  const [round, setRound] = useState(1);
  const [newRound, setNewRound] = useState(false);
  const [gameId, setGameId] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [firstGame, setFirstGame] = useState(false);
  const [roundMessage, setRoundMessage] = useState("");
  const [messageVariant, setMessageVariant] = useState("danger");
  const user = useContext(UserContext);
  const restrictedCard =
    {
      text: "You are not allowed to play this game, return to the home page",
      imageUrl: RestrictedIcon,
      miseryIndex: "Home",
      URL: "/",
    };
    const loadCards = async () => {
      let cardList = cards;
      if (cards.length === 0) {
        cardList = await API.getRandomCards();
        const sortedCards = [...cardList].sort(
          (a, b) => a.miseryIndex - b.miseryIndex
        );
        setCards(sortedCards);
      }
      //attendo che venga terminata la prima fetch per eseguire la seconda in modo da escludeere le carte generate
      // dalla scelta della carta random
      setUsedCards((prevUsed) => [
        ...new Set([...prevUsed, ...cardList.map((c) => c.id)]),
      ]);
      const card = await API.getRandomCard(usedCards);
      setCard(new Card(card.idCard, card.text, card.imageUrl, card.miseryIndex));
      setGuessCard(card);
    };

    const fetchNewGuessCard = async (usedCards) => {
      const card = await API.getRandomCard(usedCards);
      setCard(new Card(card.idCard, card.text, card.imageUrl, card.miseryIndex));
      setGuessCard(card);
    };

    const getMiseryIndexByCardId = async (cardId) => {
      try {
        const miseryIndex = await API.getMiseryIndexByCardId(cardId);
        return miseryIndex;
      } catch (error) {
        console.error("Error fetching misery index:", error);
        return null;
      }
    };


  const initializeGame = async () => {
    let idGame = {};
    try {
      if (user === null) {
        setInvalidGame(true);
        return;
      } else {
        idGame = await API.createGame(user.idUser);
      }
    } catch (error) {
      console.error("Error creating game:", error);
      return;
    }
    setGameId(idGame);
  };


  useEffect(() => {
    if (cards.length > 0 && gameId) {
      cards.forEach((card) =>
        API.addGameCard(gameId, user.idUser, card.id, round, 0)
      );
    }
  }, [cards, gameId]);


  useEffect(() => {
    if (gameStarted) {
      loadCards();
    }
  }, [gameStarted,firstGame]);


  const handleCorrectGuess = (card) => {
    setCards((prevCards) => {
      const updated = [...prevCards, card];
      const sorted = updated.sort((a, b) => a.miseryIndex - b.miseryIndex);
      setRoundMessage(
        "You choose the right position for the card, keep going!"
      );
      setMessageVariant("success");
      return sorted;
    });
  };

  const handleWrongGuess = (card) => {
    setUsedCards((prevUsed) => [...new Set([...prevUsed, card.id])]);
    setRoundMessage("You choose the wrong position for the card, try again!");
    setMessageVariant("danger");
  };

  const handleClick = (event) => {
    if (round === 6) {
      setGameStarted(false);
    } else if (round === 1) {
      setGameStarted(true);
    }

    const index = parseInt(event.target.id);

    getMiseryIndexByCardId(guessCard.id).then((misery) => {
      if (misery === null) {
        setInvalidGame(true);
        return;
      }

      const cardWithMisery = new Card(
        guessCard.id,
        guessCard.text,
        guessCard.imageUrl,
        misery.miseryIndex
      );

      setGuessCard(cardWithMisery);
      setCard(cardWithMisery);

      const guessValue = cardWithMisery.miseryIndex;

      const first = cards[0]?.miseryIndex;
      const last = cards[cards.length - 1]?.miseryIndex;

      const isCorrect =
        (index === -1 && guessValue < first) ||
        (index > 0 &&
          index < cards.length &&
          guessValue < cards[index].miseryIndex &&
          guessValue > cards[index - 1].miseryIndex) ||
        (index >= cards.length && guessValue > last);

      if (isCorrect) {
        handleCorrectGuess(cardWithMisery);
      } else {
        handleWrongGuess(cardWithMisery);
      }

      setButtonDisabled(false);
      setNewRound(true);
      setRound((prevRound) => prevRound + 1);
    });
  };
  
const handleNewRound = () => {
  if(messageVariant === "danger") {
    fetchNewGuessCard();
  }else{
    loadCards();
  }
  setRoundMessage("");
  setButtonDisabled(true);
  setNewRound(false);
}
const handleNewGame = () => {
  setCards([]);
  setGuessCard(null);
  setUsedCards([]);
  setRound(1);
  setNewRound(false);
  setWon(false);
  setRoundMessage("");
  initializeGame();
  setButtonDisabled(true);
  setFirstGame(true);
  setGameStarted(true);
};
useEffect(() => {
  if (cards.length === 6) {
    setWon(true);
    setButtonDisabled(false);
  }
}, [cards]);
  return (
    <>
      {!invalidGame ? (
        <>
          {firstGame ? (
            <>
              {won && <HeaderComponent round={round} won={won} />}
              {!won && round===7 && (
                <HeaderComponent round={round} won={won} />
              )}
              {!newRound && buttonDisabled && (
                <HeaderComponent round={round} won={won} />
              )}
              {guessCard && (
                <Stack
                  direction="horizontal"
                  className="position-relative align-items-center justify-content-center mb-4 mt-2"
                >
                  {round < 7 && !won && (
                  <div className="timer">
                    <Timer
                      round={round}
                      fetchNewGuessCard={fetchNewGuessCard}
                      setRound={setRound}
                      setButtonDisabled={setButtonDisabled}
                      newRound={newRound}
                    />
                  </div>
                  )}
                  {round <7 && !won && (
                  <StuffCard index={-1} card={card} />
                  )}
                  {roundMessage && newRound && round < 7 && (
                    <div className="roundMessage">
                      <Alert variant={messageVariant} className="text-center">
                        {roundMessage}
                      </Alert>
                      {round < 7 && (
                      <Button className="newRound" onClick={handleNewRound}>
                        Start a new round
                      </Button>
                      )}
                    </div>
                  )}
                </Stack>
              )}
              <Stack
                direction="horizontal"
                gap={3}
                className="align-items-center justify-content-center my-3 mt-4"
              >
                {buttonDisabled && (
                  <Button className="addCard" id="-1" onClick={handleClick}>
                    Put here
                  </Button>
                )}
                ;
                {cards &&
                  cards.map((card, index) => (
                    <React.Fragment key={index}>
                      <StuffCard index={index} card={card} />
                      {buttonDisabled && (
                        <Button
                          className="addCard"
                          id={index + 1}
                          onClick={handleClick}
                        >
                          {" "}
                          Put here{" "}
                        </Button>
                      )}
                      ;
                    </React.Fragment>
                  ))}
              </Stack>
            </>
          ) : (
            <Stack
              direction="vertical"
              className="align-items-center justify-content-center text-light mb-0"
              style={{ height: "100vh" }}
            >
              <Button className="newGame" onClick={handleNewGame}>
                Start a New Game
              </Button>
            </Stack>
          )}
        </>
      ) : (
        <Stack
          direction="vertical"
          className="align-items-center justify-content-center text-light mb-0"
          style={{ height: "100vh" }}
        >
          <StuffCard
            index={-1}
            card={restrictedCard}
            className="justify-content-center"
          />
        </Stack>
      )}
      ;
      {won && (
        <Button className="newGame2" onClick={handleNewGame}>
          Start a New Game
        </Button>
      )}
      {!won && round==7 && (
        <Button className="newGame2" onClick={handleNewGame}>
          Start a New Game
        </Button>
      )}
    </>
  );
};

export default GameContent;