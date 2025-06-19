import { useEffect, useState, useRef } from "react";

const FULL_DASH_ARRAY = 283;
const WARNING_THRESHOLD = 10;
const ALERT_THRESHOLD = 5;

const COLOR_CODES = {
  info: { color: "green" },
  warning: { color: "orange", threshold: WARNING_THRESHOLD },
  alert: { color: "red", threshold: ALERT_THRESHOLD },
};

const TIME_LIMIT = 30;

const Timer = (props) => {
  const [prevRound, setPrevRound] = useState(1);
  const round= props.round;
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [oneTime, setOneTime] = useState(true);
  const timerInterval = useRef(null);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerInterval.current); // pulizia
  }, []);

  useEffect(() => {
    if (props.newRound) {
      stopTimer();
    }else{
    if (timeLeft <= 0) {
        if(oneTime){
          props.setButtonDisabled(false);
          props.setNewRound(true);
          props.setFailedGame((prev) => prev + 1);
          props.setRound((prev) => prev + 1);
          props.setRoundMessage("Time's up! You lost this round.");
          props.setMessageVariant("danger");
          setPrevRound(round);
          clearInterval(timerInterval.current);
          setOneTime(false);
        }else{
          setOneTime(true);
        }
    }
    if(prevRound !== round && props.failedGame!==3) {
      stopTimer();
      setPrevRound(round);
      setTimeLeft(TIME_LIMIT);
      startTimer();
    }
  }
  }, [timeLeft, round, props.newRound]);


  function startTimer() {
    timerInterval.current = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
      timerInterval.current = null;
    }
  }

  function formatTime(time) {
    const minutes = Math.floor(time / 60);
    let seconds = time % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  function calculateTimeFraction() {
    const rawTimeFraction = timeLeft / TIME_LIMIT;
    return rawTimeFraction - (1 / TIME_LIMIT) * (1 - rawTimeFraction);
  }

  function setCircleDasharray() {
    const circleDasharray = `${(
      calculateTimeFraction() * FULL_DASH_ARRAY
    ).toFixed(0)} 283`;
    return circleDasharray;
  }

  function getPathColor() {
    if (timeLeft <= COLOR_CODES.alert.threshold) return COLOR_CODES.alert.color;
    if (timeLeft <= COLOR_CODES.warning.threshold)
      return COLOR_CODES.warning.color;
    return COLOR_CODES.info.color;
  }

  return (
    <div className="base-timer">
      <svg className="base-timer__svg" viewBox="0 0 100 100">
        <g className="base-timer__circle">
          <circle className="base-timer__path-elapsed" cx="50" cy="50" r="45" />
          <path
            strokeDasharray={setCircleDasharray()}
            className={`base-timer__path-remaining ${getPathColor()}`}
            d="
              M 50, 50
              m -45, 0
              a 45,45 0 1,0 90,0
              a 45,45 0 1,0 -90,0
            "
          />
        </g>
      </svg>
      <span id="base-timer-label" className="base-timer__label">
        {formatTime(Math.max(timeLeft, 0))}
      </span>
    </div>
  );
};

export default Timer;
