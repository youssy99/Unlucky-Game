import { Stack } from "react-bootstrap";

function HeaderComponent(props) {
  if (
    props.won === -1 &&
    props.round === -1
  ) {
    return (
      <Stack
        direction="vertical"
        className="align-items-center justify-content-center text-light mb-0"
      >
        <h1 className="fw-bold" style={{ color: "#ffcc00" }}>
          Your previous games
        </h1>
      </Stack>
    );
  }
  return (
    <Stack
      direction="vertical"
      className="align-items-center justify-content-center text-light mb-0"
    >
      {props.won && (
        <h2 className="fw-bold" style={{ color: "#7ddf64" }}>
          You have won!!! 🏆 Here's your guess and the original card
        </h2>
      )}
      {!props.won && (
        <>
          {props.round === props.nRound || props.failedGame >= 3 ? (
            <h2 className="fw-bold" style={{ color: "#d64550" }}>
              Game Over!!!😵 Here's your guess and the original card.
            </h2>
          ) : (
            <h1 className="fw-bold" style={{ color: "#ffcc00" }}>
              Round {props.round}
            </h1>
          )}
        </>
      )}
    </Stack>
  );
}
export default HeaderComponent;
