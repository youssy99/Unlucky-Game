// IMPORTO BOOTSTRAP CSS E JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import { LoginForm } from "./components/AuthComponent";
import { Routes, Route, Navigate } from "react-router";

import "./App.css";
import { useEffect, useState } from "react";
import API from "./API.mjs";
import GameContent from "./components/GameContent";
import GameTable from "./components/GameTable";
import GuideComponent from "./components/GuideComponent";
import { UserContext } from "./components/UserContext";
function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginPage, setLoginPage] = useState(false);
  const [navbarStatus, setNavbarStatus] = useState(true);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  // Check if the user is logged in when the app loads
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await API.getUserInfo();
        if (user) {
          setLoggedIn(true);
          setUser(user);
        }
      } catch (err) {
        setLoggedIn(false);
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = async (credentials) => {
    try {
      const user = await API.login(credentials);
      setLoggedIn(true);
      setMessage({ msg: `Welcome, ${user.username}!`, type: "success" });
      setUser(user);
    } catch (err) {
      setMessage({ msg: err, type: "danger" });
      setLoggedIn(false);
      setUser(null);
    }
  };

  const handleLogout = async () => {
    await API.logout();
    setLoggedIn(false);
    setUser(null);
    setMessage("");
  };
  return (
    <>
      <UserContext.Provider value={user}>
        <Navbar loginPage={loginPage} handleLogout={handleLogout} navbarStatus={navbarStatus}/>
        <Routes>
          <Route path="/" element={<MainContent setNavbarStatus={setNavbarStatus}/>} />
          <Route
            path="/login"
            element={
              loggedIn ? (
                <Navigate to="/" />
              ) : (
                <LoginForm
                  handleLogin={handleLogin}
                  message={message}
                  setMessage={setMessage}
                  loginPage={loginPage}
                  setLoginPage={setLoginPage}
                />
              )
            }
          />
          <Route path="/games" element={<GameContent nRound={7} setNavbarStatus={setNavbarStatus}/>}></Route>
          <Route path="games/demo" element={<GameContent nRound={2} setNavbarStatus={setNavbarStatus}/>} />
          <Route path="/profile" element={<GameTable loggedIn={loggedIn} />} />
          <Route path="/howToPlay" element={<GuideComponent />} />
          {/*
        <Route path="/games" element={<PictureTable />}>
          <Route path="/howToPlay" element={<PictureForm />} />
        </Route>
        
        */}
        </Routes>
      </UserContext.Provider>
    </>
  );
}

export default App;
