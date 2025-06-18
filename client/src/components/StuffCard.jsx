import { Image, Card } from "react-bootstrap";
import {Link} from "react-router";
import { useState, useEffect } from "react";
import controllerIcon from "../assets/controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "../assets/try.png"; // Assuming you have a local image for the try icon
import learnIcon from "../assets/learn.png"; // Assuming you have a local image for the learn icon
import profileIcon from "../assets/profile.png"; // Assuming you have a local image for the history icon
import restrictedIcon from "../assets/restricted.png"; // Assuming you have a local image for the restricted icon
const StuffCard = (props) => {
  const [status,setStatus] = useState(true);
  const card = props.card;
  useEffect(() => {
    if (
      card.imageUrl === controllerIcon ||
      card.imageUrl === tryIcon ||
      card.imageUrl === learnIcon ||
      card.imageUrl === restrictedIcon ||
      card.imageUrl === profileIcon
    ) {
      setStatus(false);
    } else {
      setStatus(true);
    }
  }, [card]);
  return (
    <Card className="my-card p-0 border-0">
      <Card.Body className="text-cente">
        {card.imageUrl === restrictedIcon ? (
          <Card.Text className="title text-danger">
            <span className="fw-bold">{card.text}</span>
          </Card.Text>
        ) : (
          <Card.Title className="title">{card.text}</Card.Title>
        )}
        <Image
          src={card.imageUrl}
          width={90}
          height={60}
          className="icon mt-5 mx-auto"
        />

        {status && (
          <>
            <Card.Body className="meter ">
              <Card.Text className="meter-label">Misery index</Card.Text>
              <Card.Text className="meter-value">{card.miseryIndex}</Card.Text>
            </Card.Body>
          </>
        )}
        {!status && (
          <>
            {card.imageUrl === restrictedIcon ? (
              <Card.Body className="meter-red d-flex justify-content-center align-items-center">
                <Link className="no-underline text-dark" to={card.URL}>
                  <Card.Text className="meter-value">
                    {card.miseryIndex}
                  </Card.Text>
                </Link>
              </Card.Body>
            ) : (
              <Card.Body className="meter d-flex justify-content-center align-items-center">
                <Link className="no-underline text-dark" to={card.URL}>
                  <Card.Text className="meter-value">
                    {card.miseryIndex}
                  </Card.Text>
                </Link>
              </Card.Body>
            )}
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default StuffCard;
