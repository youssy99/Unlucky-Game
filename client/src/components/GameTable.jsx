import {Table, Accordion, Badge} from "react-bootstrap";
import {useEffect, useState, useContext} from "react";
import API from "../API.mjs";
import HeaderComponent from "./HeaderComponent";
import { UserContext } from "./UserContext";

function GameTable(props) {
    const user = useContext(UserContext);
    const [games, setGames] = useState([]);
    const [numberOfGames, setNumberOfGames] = useState(0);
    const [numberOfWins, setNumberOfWins] = useState(0);
    const [numberofLosses, setNumberOfLosses] = useState(0);
    const getPreviousGame = async () => {
      let wins = 0;
      let gamesPlayed = 0;
    if (props.loggedIn === false) {
        return;
    }
    // Fetch the previous game for the logged-in user
        const game= await API.getGamesByUserId(user.idUser);
        const groupedGames = game.reduce((acc, curr) => {
          const gameId = curr.idGame;
          if (!acc[gameId]) {
            gamesPlayed++;
            if (curr.wonGame) {
              wins++;
            }
            acc[gameId] = {
              won: curr.wonGame,
              gameCards: [],
            };
          }

          acc[gameId].gameCards.push(curr);

          return acc;
        }, {});
        setNumberOfGames(gamesPlayed);
        setNumberOfWins(wins);
        setNumberOfLosses(gamesPlayed - wins);
        
        setGames(groupedGames);
    }
      

    useEffect(() => {
      getPreviousGame();
      document.body.style.overflow = "auto"; // abilita scroll pagina
    }, []);
  return (
    <div className="p-3">
      {numberOfGames >0 ? (
        <>
      <h2 className="text-center orangeText fw-bold">
        Matches Played: {numberOfGames}{" "}
      </h2>
      <h2
        className="text-center orangeText fw-bold"
        style={{ color: "#7ddf64" }}
      >
        Victories: {numberOfWins} 🏆
      </h2>
      <h2
        className="text-center orangeText fw-bold"
        style={{ color: "#d64550" }}
      >
        Defeats: {numberofLosses} ❌
      </h2>
      <HeaderComponent won={-1} round={-1} />
      </>
      ): (
        <h2 className="text-center orangeText fw-bold">
          No games played yet. Start playing to see your game history!
        </h2>
      ) }
      <Accordion defaultActiveKey="" className="gamesTable">
        {Object.entries(games).map(([idGame, gameData]) => {
          const { won, gameCards } = gameData;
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