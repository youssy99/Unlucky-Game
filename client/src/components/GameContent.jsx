import React, { useEffect, useState } from 'react';
import { Container, Row } from 'react-bootstrap';
import StuffCard from './StuffCard';
import API from '../API.mjs';
function GameContent (){
  const [cards, setCards] = useState([]);
  useEffect(() => {
    const getCards = async () => {
      const cards= await API.getRandomCards();
      console.log(cards);
      setCards(cards);
    }
    getCards();
  }, []);
  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="g-5">
        {cards.map((card, index) => (
          <StuffCard key={index} card={card} />
        ))}
      </Row>
    </Container>
  );
};

export default GameContent;