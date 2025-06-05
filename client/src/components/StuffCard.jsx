import { Button, Image, Col, Card, Container } from "react-bootstrap";
import {Link} from "react-router";
import { useState, useEffect } from "react";
import controllerIcon from "../assets/controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "../assets/try.png"; // Assuming you have a local image for the try icon
import learnIcon from "../assets/learn.png"; // Assuming you have a local image for the learn icon
const StuffCard = (props) => {
  const [status,setStatus] = useState(true);
  const card = props.card;
  useEffect(() => {
    if (
      card.imageUrl === controllerIcon ||
      card.imageUrl === tryIcon ||
      card.imageUrl === learnIcon
    ) {
      setStatus(false);
    } else {
      setStatus(true);
    }
  }, [card]);
  const index = props.index;
  console.log("Carta:", card);
  return (
        <Card className="my-card p-0 border-0">
          <Card.Body className="text-cente">
            <Card.Title className="title">{card.text}</Card.Title>
            <Image
              src={card.imageUrl}
              width={90}
              height={60}
              className="icon mt-5 mx-auto"
            />

            {status && (
              <>
                <Card.Body className="meter ">
                  <Card.Text className="meter-label">SHIT-O-METRO</Card.Text>
                  <Card.Text className="meter-value">
                    {card.miseryIndex}
                  </Card.Text>
                </Card.Body>
              </>
            )}
            {!status && (
              <>
                <Card.Body className="meter d-flex justify-content-center align-items-center">
                  <Link className="no-underline text-dark" to={"/games"}>
                    <Card.Text className="meter-value">
                      {card.miseryIndex}
                    </Card.Text>
                  </Link>
                </Card.Body>
              </>
            )}
          </Card.Body>
        </Card>
  );
};

export default StuffCard;
