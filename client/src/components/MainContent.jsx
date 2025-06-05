import { Stack } from "react-bootstrap";
import controllerIcon from "../assets/controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "../assets/try.png"; // Assuming you have a local image for the try icon
import learnIcon from "../assets/learn.png"; // Assuming you have a local image for the learn icon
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
    <Stack
    direction="horizontal"
    gap={5}
    className="align-items-center justify-content-center min-vh-100"
  >
    {cardsData.map((card, index) => (
        <StuffCard index={index} card={card} />
    ))}
  </Stack>
  );    
};

export default MainContent;
