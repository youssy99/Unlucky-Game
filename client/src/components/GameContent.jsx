import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Stack } from 'react-bootstrap';
import StuffCard from './StuffCard';
import API from '../API.mjs';
function GameContent (props){
  const cards  = props.cards;
  const [guessCard, setGuessCard] = useState(null);
  const usedCards = cards.map(c => c.id);
  useEffect(() => {
    const getCard = async () => {
      let card;
      card = await API.getRandomCard(usedCards);
      setGuessCard(card);
    };
    getCard();
  }, [cards]);
  console.log("GuessCard:", guessCard);
  return (
    <>
      {guessCard && (
        <Stack direction='horizontal' className="align-items-center justify-content-center my-1">
          <StuffCard index={-1} card={guessCard} />
        </Stack>
      )}

      <Stack
        direction="horizontal"
        gap={3}
        className="align-items-center justify-content-center my-3 mt-5"
      >
        <Button className="addCard">Put here</Button>
        {cards && cards.map((card, index) => (
          <React.Fragment key={index}>
            <StuffCard index={index} card={card} />
            <Button className="addCard"> Put here </Button>
          </React.Fragment>
        ))}
      </Stack>
    </>
  );
};

export default GameContent;