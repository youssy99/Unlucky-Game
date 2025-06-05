// IMPORTO BOOTSTRAP CSS E JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import LoginForm from "./components/LoginForm";
import { Routes, Route } from "react-router";
import "./App.css";
import { useEffect, useState } from "react";
import API from "./API.mjs";
import GameContent from "./components/GameContent";
import {Alert} from "react-bootstrap";

function App() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const getCards = async () => {
      const cards= await API.getRandomCards();
      setCards(cards);
    }
    getCards();
    setLoading(true);
  }, []);
  return (
    <>
      {!loading && <Alert variant="secondary">Loading cards...</Alert>}
      <Navbar />
      <Routes>
        <Route path="/" element={<><MainContent/></>} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/games" element={<GameContent cards={cards}/>}></Route>
        {/* <Route path="/login" element={<LoginForm />} /> 
        <Route path="/games" element={<PictureTable />}>
          <Route path="/demo" element={<PictureForm />} />
          <Route path="/howToPlay" element={<PictureForm />} />
        </Route>
        <Route path="/profile" element={<CaptionTable />}/>
        */}
      </Routes>
    </>
  );
}

export default App;
