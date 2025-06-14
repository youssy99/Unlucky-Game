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
          You previous game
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
        <h1 className="fw-bold" style={{ color: "#ffcc00" }}>
          You have won!!!
        </h1>
      )}
      {!props.won && (
        <>
          {props.round === 7 ? (
            <h1 className="fw-bold" style={{ color: "#ffcc00" }}>
              You lost! Here's the card you guessed, along with the initial one.
            </h1>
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
