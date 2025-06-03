import { Button, Image, Container, Row, Col, Card } from "react-bootstrap";
import controllerIcon from "./controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "./try.png"; // Assuming you have a local image for the try icon
import learnIcon from "./learn.png"; // Assuming you have a local image for the learn icon

const cardsData = [
  {
    title: "Start a new game",
    icon: controllerIcon,
    meter: 84.5,
  },
  {
    title: "Play a demo game",
    icon: tryIcon,
    meter: 72.1,
  },
  {
    title: "Learn to play",
    icon: learnIcon,
    meter: 91.2,
  },
];
const MainContent = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="g-5">
        {cardsData.map((card, index) => (
          <Col key={index} xs={12} md={4}>
            <Button variant="dark" className=" p-0 border-0 shadow">
              <Card className="card">
                <Card.Body className="text-cente">
                  <Card.Title className="title">{card.title}</Card.Title>
                  <Image
                    src={card.icon}
                    width={90}
                    height={60}
                    className="icon mt-5 mx-auto"
                  />
                  <Card.Body className="meter">
                    <Card.Text className="meter-label">SHIT-O-METRO</Card.Text>
                    <Card.Text className="meter-value">{card.meter}</Card.Text>
                  </Card.Body>
                </Card.Body>
              </Card>
            </Button>
          </Col>
        ))}
      </Row>
    </Container>
  );    
};

export default MainContent;
