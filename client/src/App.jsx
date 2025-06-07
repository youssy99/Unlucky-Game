// IMPORTO BOOTSTRAP CSS E JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import {LoginForm} from "./components/AuthComponent";
import { Routes, Route } from "react-router";
import "./App.css";
import { useState } from "react";
import API from "./API.mjs";
import GameContent from "./components/GameContent";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginPage, setLoginPage] = useState(false);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const handleLogin= async (credentials) => {
    try {
      const user = await API.login(credentials);
      setLoggedIn(true);
      setMessage({ msg: `Welcome, ${user.username}!`, type: "success" });
      setUser(user);
    }
    catch (err) {
      setMessage({ msg: err, type: "danger" });
      setLoggedIn(false);
      setUser(null);
    }
  }
  return (
    <>
      <Navbar user={user} loginPage={loginPage}/>
      <Routes>
        <Route path="/" element={<><MainContent/></>} />
        <Route path="/login" element={<LoginForm handleLogin={handleLogin} message={message} setMessage={setMessage} loginPage={loginPage} setLoginPage={setLoginPage}/>} />
        <Route path="/games" element={<GameContent/>}></Route>
        {/*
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
