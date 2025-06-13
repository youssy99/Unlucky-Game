import React, { useEffect, useState } from 'react';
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
      setCard(new Card(card.idCard, card.text, card.imageUrl, "?"));
      setGuessCard(card);
    };
  useEffect(() => {
    loadCards();
  }, []);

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
    initializeGame();
  }, []);

  useEffect(() => {
    console.log("Cards:", cards);
    if (cards.length > 0 && gameId) {
      cards.forEach((card) =>
        API.addGameCard(gameId, user.idUser, card.id, round, 0)
      );
    }
  }, [cards, gameId]);

  const fetchNewGuessCard = async () => {
    const card = await API.getRandomCard(usedCards);
    setCard(new Card(card.idCard, card.text, card.imageUrl, "?"));
    setGuessCard(card);
  };


  const handleClick = (event) => {
    // Gestione del click sui bottoni per inserire la carta
    const index = parseInt(event.target.id);
    if(index ===-1){
      if(guessCard.miseryIndex < cards[0].miseryIndex){
        setCards((prevCards) => {
          const updated = [...prevCards, guessCard];
          const sorted = updated.sort((a, b) => a.miseryIndex - b.miseryIndex); // ordine crescente
          setRoundMessage(
            "You choose the right position for the card, keep going!"
          );
          setMessageVariant("success");
          return sorted;
        });
      }else{
        setUsedCards((prevUsed) => [...new Set([...prevUsed, guessCard.id])]);
        setRoundMessage(
          "You choose the wrong position for the card, try again!"
        );
        setMessageVariant("danger");
      }
    }else if(index > 0 && index < cards.length) {
      if (guessCard.miseryIndex < cards[index].miseryIndex && guessCard.miseryIndex > cards[index - 1].miseryIndex) {
        setCards((prevCards) => {
          const updated = [...prevCards, guessCard];
          const sorted = updated.sort((a, b) => a.miseryIndex - b.miseryIndex); // ordine crescente
          setRoundMessage(
            "You choose the right position for the card, keep going!"
          );
          setMessageVariant("success");
          return sorted;
        });
      }else{
        setUsedCards((prevUsed) => [...new Set([...prevUsed, guessCard.id])]);
        setRoundMessage(
          "You choose the wrong position for the card, try again!"
        );
        setMessageVariant("danger");
      }
    }else{
      if (guessCard.miseryIndex > cards[cards.length - 1].miseryIndex) {
        setCards((prevCards) => {
          const updated = [...prevCards, guessCard];
          const sorted = updated.sort((a, b) => a.miseryIndex - b.miseryIndex); // ordine crescente
          setRoundMessage(
            "You choose the right position for the card, keep going!"
          );
          setMessageVariant("success");
          return sorted;
        });
      }else{
        setUsedCards((prevUsed) => [...new Set([...prevUsed, guessCard.id])]);
        setRoundMessage(
          "You choose the wrong position for the card, try again!"
        );
        setMessageVariant("danger");
      }
    }
    setButtonDisabled(false);
    setNewRound(true);
}
const handleNewRound = () => {
  if(messageVariant === "danger") {
    fetchNewGuessCard();
  }else{
    loadCards();
  }
  setRound((prevRound) => prevRound + 1);
  if (round === 6) {
    setButtonDisabled(false);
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
  setWon(false);
  setRoundMessage("");
  fetchNewGuessCard();
  initializeGame();
  loadCards();
  setButtonDisabled(true);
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
          {won && <HeaderComponent round={round} won={won} />}
          {!won && round === 7 && <HeaderComponent round={round} won={won} />}
          {!newRound && buttonDisabled && <HeaderComponent round={round} won={won} />}
          {guessCard && (
            <Stack
              direction="horizontal"
              className="position-relative align-items-center justify-content-center mb-4 mt-2"
            >
              <div className="timer">
                <Timer
                  round={round}
                  fetchNewGuessCard={fetchNewGuessCard}
                  setRound={setRound}
                  setButtonDisabled={setButtonDisabled}
                  newRound={newRound}
                />
              </div>
              <StuffCard index={-1} card={card} />
              {roundMessage && newRound && (
                <div className="roundMessage">
                  <Alert variant={messageVariant} className="text-center">
                    {roundMessage}
                  </Alert>
                  <Button className='newGame' onClick={handleNewRound}>Start new round</Button>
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
              <Button
                className="addCard rounded-circle fw-bold p-3"
                id="-1"
                onClick={handleClick}
              >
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
                      className="addCard rounded-circle fw-bold p-3"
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
          <StuffCard
            index={-1}
            card={restrictedCard}
            className="justify-content-center"
          />
        </Stack>
      )}
      ;
      {won && <Button className='newGame' onClick={handleNewGame} round={round} won={won}>New game</Button>}
      {!won && round === 7 && <Button className='newGame' onClick={handleNewGame} round={round} won={won} >New game</Button>}
    </>
  );
};

export default GameContent;