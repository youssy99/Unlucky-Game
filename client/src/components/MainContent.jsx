import { Stack } from "react-bootstrap";
import controllerIcon from "../assets/controller.png"; // Assuming you have a local image for the controller icon
import tryIcon from "../assets/try.png"; // Assuming you have a local image for the try icon
import learnIcon from "../assets/learn.png"; // Assuming you have a local image for the learn icon
import profileIcon from "../assets/profile.png"; // Assuming you have a local image for the history icon
import StuffCard from "./StuffCard";
import { useContext } from "react";
import { UserContext } from "./UserContext";


const cardsData = [
  {
    text: "Start a new game",
    imageUrl: controllerIcon,
    miseryIndex: "Play",
    URL: "/games",
  },
  {
    text: "Play a demo game",
    imageUrl: tryIcon,
    miseryIndex: "Play",
    URL: "/games/demo",
  },
  {
    text: "Learn how to play",
    imageUrl: learnIcon,
    miseryIndex: "Learn",
    URL: "/howToPlay",
  },
];
const loggedCard= {
  text: "Go to your profile",
  imageUrl: profileIcon,
  miseryIndex: "Profile",
  URL: "/profile",
}
const MainContent = (props) => {
  const user = useContext(UserContext);
  props.setNavbarStatus(true);
  return (
    <Stack
      direction="horizontal"
      gap={5}
      className="align-items-center justify-content-center min-vh-100"
    >
      {cardsData.map((card, index) => {
        // Nascondi la demo se l'utente è loggato
        if (user && card.text === "Play a demo game") return null;

        // Nascondi "Start a new game" se l'utente NON è loggato
        if (!user && card.text === "Start a new game") return null;

        // Altrimenti mostra la card
        return <StuffCard key={index} card={card} />;
      })}

      {user && <StuffCard card={loggedCard} />}
    </Stack>
  );    
};

export default MainContent;
