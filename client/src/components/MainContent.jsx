import { Container, Row } from "react-bootstrap";
import controllerIcon from "./controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "./try.png"; // Assuming you have a local image for the try icon
import learnIcon from "./learn.png"; // Assuming you have a local image for the learn icon
import StuffCard from "./StuffCard";

const cardsData = [
  {
    text: "Start a new game",
    imageUrl: controllerIcon,
    miseryIndex: "Play",
  },
  {
    text: "Play a demo game",
    imageUrl: tryIcon,
    miseryIndex: "Play",
  },
  {
    text: "Learn how to play",
    imageUrl: learnIcon,
    miseryIndex: "Learn",
  },
];
const MainContent = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="g-5">
        {cardsData.map((card, index) => (
          <StuffCard key={index} card={card} />
        ))}
      </Row>
    </Container>
  );    
};

export default MainContent;
