import { Stack } from "react-bootstrap";
import controllerIcon from "../assets/controller.png"; 
import tryIcon from "../assets/try.png"; 
import learnIcon from "../assets/learn.png";
import profileIcon from "../assets/profile.png";
import StuffCard from "./StuffCard";
import { useContext, useEffect } from "react";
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
  useEffect(() => {
    props.setNavbarStatus(true);
  }, [props.setNavbarStatus]);
  
  return (
    <Stack
      direction="horizontal"
      gap={5}
      className="align-items-center justify-content-center min-vh-100"
    >
      {cardsData.map((card, index) => {
        if (user && card.text === "Play a demo game") return null;
        if (!user && card.text === "Start a new game") return null;
        return <StuffCard key={index} card={card} />;
      })}

      {user && <StuffCard card={loggedCard} />}
    </Stack>
  );
};

export default MainContent;
