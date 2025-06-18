import {Table, Accordion, Badge} from "react-bootstrap";
import React from "react";
import {useEffect, useState, useContext} from "react";
import API from "../API.mjs";
import {UserContext} from "./UserContext";
import HeaderComponent from "./HeaderComponent";
  

function GameTable(props) {
    const [games, setGames] = useState([]);
    const user = useContext(UserContext);
    const getPreviousGame = async () => {
    if (props.loggedIn === false) {
        return;
    }
    // Fetch the previous game for the logged-in user
        const game= await API.getGamesByUserId(user.idUser);
        const groupedGames = game.reduce((acc, curr) => {
          const gameId = curr.idGame;
          if (!acc[gameId]) {
            acc[gameId] = {
              won: curr.wonGame,
              gameCards: [],
            };
          }

          acc[gameId].gameCards.push(curr);

          return acc;
        }, {});
        
        setGames(groupedGames);
    }
      

    useEffect(() => {
      getPreviousGame();
      document.body.style.overflow = "auto"; // abilita scroll pagina
    }, []);
  return (
    <div className="p-3">
      <h2 className="text-center orangeText">Your username: {user.username}</h2>
      <HeaderComponent won={-1} round={-1} />
      <Accordion defaultActiveKey="" className="gamesTable">
        {Object.entries(games).map(([idGame,gameData]) => {
          const {won, gameCards} = gameData;
          return (
            <Accordion.Item eventKey={idGame} key={idGame}>
              <Accordion.Header>
                <span className="centeredText">Game {idGame}</span>
                {won ? (
                  <Badge pill bg="success">
                    Won
                  </Badge>
                ) : (
                  <Badge pill bg="danger">
                    Lost
                  </Badge>
                )}
              </Accordion.Header>
              <Accordion.Body>
                <Table striped bordered responsive>
                  <thead>
                    <tr>
                      <th>Game</th>
                      <th>Round</th>
                      <th>Card</th>
                      <th>Won</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gameCards.map((card, index) => (
                      <tr key={`${idGame}-${index}`}>
                        <td>{idGame}</td>
                        <td>{index < 3 ? "-" : card.round}</td>
                        <td>{card.text}</td>
                        <td>{card.won ? "Yes" : "No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Accordion.Body>
            </Accordion.Item>
          );
})}
      </Accordion>
    </div>
  );
}
export default GameTable;