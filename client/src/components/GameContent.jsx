import React, { use, useEffect, useState } from 'react';
import { Button, Stack, Alert } from 'react-bootstrap';
import StuffCard from './StuffCard';
import API from '../API.mjs';
import { Card } from './index.mjs';
import HeaderComponent from './HeaderComponent';
import Timer from './Timer';
import RestrictedIcon from "../assets/restricted.png";
import { useContext } from "react";
import { UserContext } from "./UserContext";

function GameContent (props){
  // All the user cards
  const [cards, setCards] = useState([]);
  // The current card to guess where the misery index will be added after the user clicks on a button
  const [card, setCard] = useState(null);
  // The card that the user has to guess without misery index
  const [guessCard, setGuessCard] = useState(null);
  // The cards that the user has already used
  const [usedCards, setUsedCards] = useState([]);
  // The button is enabled until the user clicks on a button
  const [buttonDisabled, setButtonDisabled] = useState(true);
  // The game is invalid if the user is not logged in and the round is 7 (protection against the user trying to play a full game without being logged in)
  const [invalidGame, setInvalidGame] = useState(false);
  // The user has won the game if the user has guessed all the cards
  const [won, setWon] = useState(false);
  // The current round of the game
  const [round, setRound] = useState(1);
  // the new round is true if we are waiting for the user to click on a button to start a new round
  const [newRound, setNewRound] = useState(false);
  // The game id is used to add the cards to the game
  const [gameId, setGameId] = useState(null);
  // The game has started if the user has clicked on the button to start the game
  const [gameStarted, setGameStarted] = useState(false);
  // The round message is used to show the user if he has guessed the card or not
  const [roundMessage, setRoundMessage] = useState("");
  // The message variant is used to show the user if he has guessed the card or not
  const [messageVariant, setMessageVariant] = useState("danger");
  // The nRound is used to set the number of rounds of the game, if not provided it defaults to 0
  const [nRound, setNRound] = useState(() =>
    props.nRound !== undefined ? props.nRound : 0
  );
  // The new game is used to set if the user wants to start a new game
  const [newGame, setNewGame] = useState(false);
  // The failedGame is used to set the number of failed attempts by the user
  const [failedGame, setFailedGame] = useState(0);
  // The successGame is used to set the number of successful attempts by the user
  const [successGame, setSuccessGame] = useState(0);
  // The user context is used to get the user information
  const user = useContext(UserContext);
  // If the user is not logged in, the game is invalid
  const restrictedCard = {
    text: "You are not allowed to play this game, return to the home page",
    imageUrl: RestrictedIcon,
    miseryIndex: "Home",
    URL: "/",
  };
  // function to load the cards from the API
  const loadCards = async () => {
    let cardList = cards;
    if (cards.length === 0) {
      cardList = await API.getRandomCards();
      const sortedCards = [...cardList].sort(
        (a, b) => a.miseryIndex - b.miseryIndex
      );
      setCards(sortedCards);
    }
    // waiting for the fetch of the first 3 card to be completed before proceeding to fetch the next card
    const usedIds = [...new Set([...usedCards, ...cardList.map((c) => c.id)])];
    setUsedCards(usedIds);
    const card = await API.getRandomCard(usedIds);
    setCard(new Card(card.id, card.text, card.imageUrl, card.miseryIndex));
    setGuessCard(card);
  };

  // function to fetch a new guess card from the API
  const fetchNewGuessCard = async () => {
    const card = await API.getRandomCard(usedCards);
    setCard(new Card(card.id, card.text, card.imageUrl, card.miseryIndex));
    setGuessCard(card);
  };
  // function to get the misery index of a card by its id
  const getMiseryIndexByCardId = async (cardId) => {
    try {
      const miseryIndex = await API.getMiseryIndexByCardId(cardId);
      return miseryIndex;
    } catch (error) {
      console.error("Error fetching misery index:", error);
      return null;
    }
  };
  // function to initialize the game by creating a new game in the API
  const initializeGame = async () => {
    let idGame = {};
    try {
      if (user === null && nRound === 7) {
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
  const addGameCard = async (card, round, won) => {
    API.addGameCard(gameId, user.idUser, card.id, round, won);
  };
  // useEffect to initialize the game when the component is mounted and there is change in the cards, gameId, or round
  useEffect(() => {
    if(failedGame >= 3 && gameId){
        setButtonDisabled(false);
        setNewRound(true);
    }
    if(successGame === 1 && nRound === 2 ){
      setWon(true);
      setButtonDisabled(false);
    }
    if (successGame === 3 && nRound === 7) {
      setWon(true);
      setButtonDisabled(false);
    }
    if (cards.length > 0 && cards.length<4 && gameId) {
      if(!card){
      cards.forEach((card) =>
        addGameCard(card, round, 0)
      );
    }else{
      if (cards.map((c) => c.id).includes(card.id)) {
        addGameCard(card, round-1, 1)
      } else {
        addGameCard(card, round-1, 0)
      }
    }
    }
    if (cards.length > 3 && gameId) {
      if (cards.map((c) => c.id).includes(card.id)) {
        addGameCard(card, round-1, 1)
      } else {
        addGameCard(card, round-1, 0)
      }
      
    }
  }, [cards, gameId,round]);


  // useEffect to check if the game is won
  useEffect(() => {
    if (cards.length === 6 && nRound === 7) {
      setNewRound(false);
      setWon(true);
      API.updateGame(gameId, user.idUser,1);
      setButtonDisabled(false);
    }
    if (cards.length === 4 && nRound === 2) {
      setWon(true);
      setButtonDisabled(false);
    }
  }, [cards]);

  // useEffect to initialize the game when there is a new game
  useEffect(() => {
    if (gameStarted && newGame) {
      if (nRound === 0) {
        setInvalidGame(true);
        return;
      }
      loadCards();
      setNewGame(false);
    }
    props.setNavbarStatus(false);
  }, [gameStarted, newGame]);

  // function to handle the correct guess of a card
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
    setUsedCards((prevUsed) => [...new Set([...prevUsed, card.id])]);
  };
  // function to handle the wrong guess of a card
  const handleWrongGuess = (card) => {
    setUsedCards((prevUsed) => [...new Set([...prevUsed, card.id])]);
    setRoundMessage("You choose the wrong position for the card, try again!");
    setMessageVariant("danger");
  };

  // function to handle the click on a button to guess a card
  const handleClick = (event) => {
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
        setGuessCard(cardWithMisery);
        setCard(cardWithMisery);
        handleCorrectGuess(cardWithMisery);
        setSuccessGame((prevSuccess) => prevSuccess + 1);
      } else {
        setFailedGame((prevFailed) => prevFailed + 1);
        setCard(guessCard)
        handleWrongGuess(cardWithMisery);
      }

      setButtonDisabled(false);
      setNewRound(true);
      setRound((prevRound) => prevRound + 1);
    });
  };
  // function to handle the new round
  const handleNewRound = () => {
    if (messageVariant === "danger") {
      fetchNewGuessCard();
    } else {
      loadCards();
    }
    setRoundMessage("");
    setButtonDisabled(true);
    setNewRound(false);
  };

  //function to handle the new game
  const handleNewGame = () => {
    if (nRound === 7 || failedGame === 3) {
      initializeGame();
    }
    if (round === nRound || round === 1 || won || failedGame >= 3) {
      setNewGame(true);
    }
    setCards([]);
    setGuessCard(null);
    setUsedCards([]);
    setRound(1);
    setNewRound(false);
    setWon(false);
    setRoundMessage("");
    setButtonDisabled(true);
    setGameStarted(true);
    setFailedGame(0);
    setSuccessGame(0);
  };

  return (
    <>
      {!invalidGame ? (
        <>
          {gameStarted ? (
            <>
              {won && (
                <HeaderComponent
                  round={round}
                  won={won}
                  nRound={nRound}
                  failedGame={failedGame}
                />
              )}
              {!won && round === nRound && (
                <HeaderComponent
                  round={round}
                  won={won}
                  nRound={nRound}
                  failedGame={failedGame}
                />
              )}
              {!newRound && buttonDisabled && nRound !== 2 && (
                <HeaderComponent
                  round={round}
                  won={won}
                  nRound={nRound}
                  failedGame={failedGame}
                />
              )}
              {!won && failedGame >= 3 && (
                <HeaderComponent
                  round={round}
                  won={won}
                  nRound={nRound}
                  failedGame={failedGame}
                />
              )}
              {guessCard && (
                <Stack
                  direction="horizontal"
                  className="position-relative align-items-center justify-content-center mb-4 mt-2"
                >
                  {round < nRound && !won && failedGame<3 && (
                    <div className="timer">
                      <Timer
                        round={round}
                        nRound={nRound}
                        fetchNewGuessCard={fetchNewGuessCard}
                        setRound={setRound}
                        setButtonDisabled={setButtonDisabled}
                        newRound={newRound}
                        failedGame={failedGame}
                        setFailedGame={setFailedGame}
                        setNewRound={setNewRound}
                        setRoundMessage={setRoundMessage}
                        setMessageVariant={setMessageVariant}
                      />
                    </div>
                  )}
                  {!won && <StuffCard index={-1} card={card} />}
                  {roundMessage &&
                    newRound &&
                    round < nRound &&
                    failedGame < 3 && (
                      <div className="roundMessage">
                        <Alert variant={messageVariant} className="text-center">
                          {roundMessage}
                        </Alert>
                        {round < nRound && failedGame < 3 && (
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
              <Button className="newGameBase" onClick={handleNewGame}>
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
        <Button className="newGameBase newGame3" onClick={handleNewGame}>
          Start a New Game
        </Button>
      )}
      {!won && round === nRound && (
        <Button className="newGameBase newGame2" onClick={handleNewGame}>
          Start a New Game
        </Button>
      )}
      {!won && failedGame >= 3 && (
        <Button className="newGameBase newGame2" onClick={handleNewGame}>
          Start a New Game
        </Button>
      )}
    </>
  );
};
export default GameContent;