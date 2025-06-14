import {Table} from "react-bootstrap";
import React from "react";
import {useEffect, useState, useContext} from "react";
import API from "../API.mjs";
import {ArrowDownCircleFill, ArrowUpCircleFill} from "react-bootstrap-icons";
import {UserContext} from "./UserContext";
import HeaderComponent from "./HeaderComponent";

function GameTable(props) {
    const [games, setGames] = useState([]);
    const user = useContext(UserContext);
    const [openGames, setOpenGames] = useState({});
    const [normalTable, setNormalTable] = useState(true);
    const toggleGame = (idGame) => {
      setOpenGames((prev) => {
        const isOpen = !prev[idGame];
        if (isOpen) {
          setNormalTable(false);
        }
        return {
          ...prev,
          [idGame]: isOpen,
        };
      });
    };
    const getPreviousGame = async () => {
    if (props.loggedIn === false) {
        return;
    }
    // Fetch the previous game for the logged-in user
        const game= await API.getGamesByUserId(user.idUser);
        const groupedGames = game.reduce((acc, curr) => {
            const gameId = curr.idGame;
            if (!acc[gameId]) {
                acc[gameId] = [];
            }
            acc[gameId].push(curr);
            return acc;
        }, {});
        
        setGames(groupedGames);
    }
      

    useEffect(() => {
      getPreviousGame();
      document.body.style.overflow = "auto"; // abilita scroll pagina
    }, []);
  return (
    <div style={{ maxHeight: "100%", overflowY: "auto" }}>
        <HeaderComponent won={-1} round={-1}/>
      <Table striped  className="gameTable">
        {!normalTable && (
          <thead>
            <tr>
              <th>Game</th>
              <th>Round</th>
              <th>Card</th>
              <th>Won</th>
            </tr>
          </thead>
        )}
        <tbody>
          {Object.entries(games).map(([idGame, gameCards]) => (
            <React.Fragment key={idGame}>
              <tr
                style={{ cursor: "pointer", backgroundColor: "#eee" }}
                onClick={() => toggleGame(idGame)}
              >
                <td colSpan={4}>
                  Game {idGame}{" "}
                  {openGames[idGame] ? (
                    <ArrowUpCircleFill />
                  ) : (
                    <ArrowDownCircleFill />
                  )}
                </td>
              </tr>

              {/* Righe con le carte visibili solo se il game è aperto */}
              {openGames[idGame] &&
                gameCards.map((card, index) => (
                  <tr
                    key={`${idGame}-${index}`}
                    className={`card-row ${index % 2 === 0 ? "even" : "odd"}`}
                  >
                    <td>{idGame}</td>
                    <td>{card.round}</td>
                    <td>{card.text}</td>
                    <td>{card.won ? "Yes" : "No"}</td>
                  </tr>
                ))}
            </React.Fragment>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
export default GameTable;